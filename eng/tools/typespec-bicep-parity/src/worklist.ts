/**
 * Turns comparison findings into a human work list: which findings need a TypeSpec change
 * (and what change), which are out of TypeSpec-fix scope, and which are Bicep generator
 * mapping/filtering rules. Joins each issue to provider-or-resource-operation lint findings
 * by exact (project, verb, path) operation identity.
 */
import { existsSync, readdirSync, readFileSync, realpathSync, statSync } from "node:fs";
import { createRequire } from "node:module";
import { join, relative } from "node:path";
import type { BicepResource } from "./bicep.ts";
import type { InventoryFolder } from "./cli.ts";
import { isInstancePath, opKey, pathToType, type Finding, type Findings, type OpRef } from "./compare.ts";
import type { Diagnosis } from "./diagnose.ts";
import { scopeNames } from "./scopes.ts";

/**
 * Who has to act:
 * - typespec: an existing TypeSpec spec must change (API-neutral encoding changes unless noted).
 * - library: typespec-azure-resource-manager (resolveArmResources) must change; no spec change.
 * - emitter: the Bicep emitter/generator needs a mapping or filter rule; the metadata is sufficient.
 * - missing: the API (folder, api-version or resource) is not described in TypeSpec at all; not covered.
 * - no-bicep-impact: resolver findings with no Bicep counterpart (informational).
 */
export type Bucket = "typespec" | "library" | "emitter" | "missing" | "no-bicep-impact";
export const buckets: Bucket[] = ["typespec", "library", "emitter", "missing", "no-bicep-impact"];

/**
 * simple: mechanical, API-neutral (register/rename a resource, attach an operation, set a decorator).
 * moderate: needs judgment about the right model/version shape, still within one spec.
 * complex: needs a design decision or new library support before specs can change.
 */
export type Complexity = "simple" | "moderate" | "complex" | "none";

export interface FixType {
  id: string;
  bucket: Bucket;
  title: string;
  complexity: Complexity;
  /** Blocker: cannot be fixed spec-by-spec without a design/library decision. */
  blocker?: boolean;
}

const ft = (id: string, bucket: Bucket, title: string, complexity: Complexity, blocker?: boolean): FixType => ({ id, bucket, title, complexity, blocker });
export const fixTypes: Record<string, FixType> = {
  "register-resource": ft("register-resource", "typespec", "Register an unregistered resource", "simple"),
  "fixed-by-registration": ft("fixed-by-registration", "typespec", "Resource action fixed by registering its resource (no extra work)", "none"),
  "list-function": ft("list-function", "typespec", "list* function not a resource action", "simple"),
  "resource-name": ft("resource-name", "typespec", "Resource name constraint differs", "simple"),
  "scope": ft("scope", "typespec", "Deployment scopes differ", "simple"),
  "wrong-resource-type": ft("wrong-resource-type", "typespec", "Operations registered under a different resource type", "moderate"),
  "wrong-model": ft("wrong-model", "typespec", "Operation attached to the wrong resource model", "simple"),
  "versioning": ft("versioning", "typespec", "Resource missing from some TypeSpec versions", "simple"),
  "function-versioning": ft("function-versioning", "typespec", "Resource action missing from some TypeSpec versions", "simple"),
  "properties": ft("properties", "typespec", "Resource body properties differ", "moderate"),
  "parameterized-type": ft("parameterized-type", "library", "Resource type segment is an enum-valued path parameter (needs library/emitter design)", "complex"),
  "investigate": ft("investigate", "typespec", "Needs investigation (TypeSpec swagger has the resource; source not found)", "moderate"),
  "library-namespace-drop": ft("library-namespace-drop", "typespec", "Resource model declared in a library namespace (dropped by versioned resolveArmResources)", "simple"),
  "library-phantom-resource": ft("library-phantom-resource", "library", "Operation-less resource entry emitted by resolveArmResources", "none"),
  "generator-multi-schema": ft("generator-multi-schema", "emitter", "Mapping: one resource type, different schemas per scope", "none"),
  "swagger-fallback": ft("swagger-fallback", "missing", "TypeSpec registers no resources: Bicep generates from swagger", "none"),
  "generator-patch-scope": ft("generator-patch-scope", "emitter", "Mapping: PATCH-only resources are writable", "none"),
  "generator-filter": ft("generator-filter", "emitter", "TypeSpec-only resources removed by a clear filter rule", "none"),
  "generator-filter-unclear": ft("generator-filter-unclear", "emitter", "TypeSpec-only resources with no clear filter rule", "none"),
  "generator-stricter-name": ft("generator-stricter-name", "emitter", "TypeSpec name stricter than Bicep (discuss with the Bicep team)", "none"),
  "generator-parameterized": ft("generator-parameterized", "emitter", "Mapping: expand parameterized resource type segments to literal values", "none"),
  "generator-function-owner": ft("generator-function-owner", "typespec", "Action attached to an ancestor resource (path has an unmodeled resource)", "moderate"),
  "generator-body-source": ft("generator-body-source", "emitter", "Mapping: body comes from PUT request + GET response, not the resource model", "none"),
  "generator-casing": ft("generator-casing", "emitter", "Provider namespace casing differs (case-insensitive)", "none"),
  "generator-function-name": ft("generator-function-name", "emitter", "Function named after the operation, not the @action segment", "none"),
  "generator-discriminated": ft("generator-discriminated", "emitter", "Mapping: discriminated (polymorphic) resource bodies", "none"),
  "generator-empty-properties": ft("generator-empty-properties", "emitter", "Mapping: empty `properties` bag omitted", "none"),
  "no-typespec": ft("no-typespec", "missing", "No TypeSpec project", "none"),
  "version-not-in-typespec": ft("version-not-in-typespec", "missing", "Bicep api-versions not in TypeSpec", "none"),
  "version-not-in-owning-project": ft("version-not-in-owning-project", "missing", "Version not in the TypeSpec project that defines the resource", "none"),
  "add-resource": ft("add-resource", "missing", "Resource not in TypeSpec (still only in hand-written swagger)", "none"),
  "handwritten-swagger": ft("handwritten-swagger", "missing", "Bicep version generated from hand-written swagger, not TypeSpec output", "none"),
  "no-bicep-impact": ft("no-bicep-impact", "no-bicep-impact", "Operations dropped by resolveArmResources with no Bicep resource/function", "none"),
};

/**
 * Relationship of a TypeSpec-encoding issue to provider-or-resource-operation (PORO) work:
 * covered: resolving the linked violation fixes the issue; related: a violation exists, effect unknown;
 * rule-gap: the same pattern PORO targets, but the rule does not flag it; bicep-specific: outside PORO's scope.
 */
export type PoroRelation = "covered" | "related" | "rule-gap" | "bicep-specific";

export interface LintRef {
  id: string;
  category: string;
  verb: string;
  path: string;
  name: string;
  sourceUrl: string;
  exact: boolean;
}

export interface Registration {
  model?: string;
  modelSource?: string;
  requiredSegment: string;
  defaultSegment?: string;
  /** Segment/key/parent the model already declares (read from the .tsp source). */
  existingSegment?: string;
  existingKey?: string;
  existingParent?: string;
  /** The response model is already the registered model of another resource type. */
  modelRegisteredAs?: string;
  /** Bicep's body has no `properties` envelope (custom resource needed). */
  flatBody?: boolean;
  nameParameter?: string;
  defaultKeyName?: string;
  singleton?: string;
  parentType?: string;
  parentModel?: string;
  parentRegistered: boolean;
  base: string;
  readable: string;
  writable: string;
}

export interface Issue {
  key: string;
  spec: string;
  fixType: string;
  bicepType?: string;
  folders: string[];
  versions: string[];
  problem: string;
  fix: string;
  sources: string[];
  bicepFiles: string[];
  ops: OpRef[];
  lint: LintRef[];
  /** Whether resolving the related lint violation(s) should fix this issue. Absent when there is no related violation. */
  lintVerdict?: "yes" | "unknown";
  lintNote?: string;
  /** TypeSpec-encoding issues only. */
  poro?: PoroRelation;
  /** Root cause attached by an investigation (e.g. properties differences). */
  rootCause?: string;
  registration?: Registration;
  swagger?: { file: string; version: string; typespec: boolean }[];
  category: string;
  /** Evidence-based verdict (see diagnose.ts). */
  diagnosis?: Diagnosis;
}

export interface Worklist {
  issues: Issue[];
  /** Exact-identity lint findings on operations behind Bicep issues, and rule misses. */
  lintSummary: {
    total: number;
    relatedToIssues: number;
    unregisteredIssues: number;
    unregisteredYes: number;
    unregisteredUnknown: number;
    unregisteredMissed: Issue[];
  };
  /** Reverse accounting: the Bicep effect of every provider-or-resource-operation finding. */
  poroAccounting: PoroAccount[];
}

/**
 * fixes-issue: linked to a Bicep issue with verdict Yes; related-issue: linked, effect unknown;
 * no-bicep-type: the operation's resource type / function is not in Bicep for the correlated folders;
 * bicep-unaffected: Bicep has the type, but this operation does not change the Bicep types (e.g. a non-list POST, a collection GET);
 * project-not-in-bicep: the project correlates with no Bicep folder.
 */
export type PoroEffect = "fixes-issue" | "related-issue" | "bicep-unaffected" | "no-bicep-type" | "project-not-in-bicep";
export interface PoroAccount {
  id: string;
  project: string;
  category: string;
  verb: string;
  path: string;
  name: string;
  sourceUrl: string;
  effect: PoroEffect;
  reason: string;
  issueKeys: string[];
}

interface LintFinding {
  id: string;
  category: string;
  name: string;
  verb: string;
  path: string;
  sourceUrl: string;
  project: string;
}

/** Root causes assigned to body-property differences by an investigation (see the report prompt). */
interface RootCause {
  spec: string;
  bicepType: string;
  rootCause: string;
  bucket: string;
  explanation: string;
  fix: string;
}
function loadRootCauses(file: string): Map<string, RootCause> {
  const map = new Map<string, RootCause>();
  if (!existsSync(file)) return map;
  for (const rc of JSON.parse(readFileSync(file, "utf8")) as RootCause[]) map.set(`${rc.spec}|${rc.bicepType.toLowerCase()}`, rc);
  return map;
}
function rootCauseFixType(rc: RootCause): string {
  switch (rc.rootCause) {
    case "wrong-model-association":
      return "wrong-model";
    case "bicep-uses-handwritten-swagger":
      return "handwritten-swagger";
    case "discriminated-resource":
      return "generator-discriminated";
    case "empty-properties-bag":
      return "generator-empty-properties";
    case "comparison-bug":
    case "readonly-or-visibility-mapping":
      return "generator-body-source";
    default:
      return rc.bucket === "library" ? "library-phantom-resource" : rc.bucket === "bicep-emitter" ? "generator-multi-schema" : "properties";
  }
}
const fixTextByType: Record<string, string> = {
  "handwritten-swagger": "None in TypeSpec: Bicep for this api-version comes from a hand-written swagger. Repoint the Bicep readme tag at the TypeSpec-generated swagger.",
  "generator-discriminated": "No spec change. Emitter: emit a discriminated object with one variant per derived model of the `@discriminator` resource/properties model.",
  "generator-empty-properties": "No spec change. Emitter: omit `never`-typed or empty `properties` (as the OpenAPI emitter does).",
  "generator-body-source": "No spec change. Emitter: build the body from the operations' request/response bodies (PUT request + GET response across all scopes), not the declared resource model.",
  "library-phantom-resource": "Library: `resolveArmResources` emits a resource entry with no operations at the parent's path. It has no Bicep impact (Bicep generates from operations, so the emitter ignores it), but the library should not emit it.",
  "generator-multi-schema": "No spec change. Emitter: when scopes share a resource type with different schemas, emit a union/per-scope body (Bicep keeps one today).",
  "swagger-fallback":
    "None required for Bicep: when a TypeSpec project registers no resources, Bicep keeps generating from the swagger. To move it to metadata-based generation later, register each resource (fix the related provider-or-resource-operation violations).",
};
const guidesFixFor = (fixType: string) => fixTextByType[fixType];

function loadLint(file?: string): LintFinding[] {
  if (!file || !existsSync(file)) return [];
  const data = JSON.parse(readFileSync(file, "utf8")) as {
    projects: { projectRoot: string; findings: Omit<LintFinding, "project">[] }[];
  };
  return data.projects.flatMap((project) =>
    (project.findings ?? []).map((finding) => ({ ...finding, project: project.projectRoot })),
  );
}

interface SwaggerHit {
  file: string;
  version: string;
  typespec: boolean;
}

const swaggerCache = new Map<string, Map<string, SwaggerHit[]>>();
function swaggerIndex(specs: string, service: string): Map<string, SwaggerHit[]> {
  const cached = swaggerCache.get(service);
  if (cached) return cached;
  const index = new Map<string, SwaggerHit[]>();
  const root = join(specs, "specification", service, "resource-manager");
  const walk = (dir: string) => {
    if (!existsSync(dir)) return;
    for (const entry of readdirSync(dir)) {
      if (entry === "examples" || entry === "node_modules" || entry.startsWith(".")) continue;
      const full = join(dir, entry);
      if (statSync(full).isDirectory()) walk(full);
      else if (entry.endsWith(".json")) {
        let json: any;
        try {
          json = JSON.parse(readFileSync(full, "utf8"));
        } catch {
          continue;
        }
        if (!json?.paths) continue;
        const version = String(json.info?.version ?? "");
        const typespec = json.info?.["x-typespec-generated"] !== undefined;
        const file = relative(specs, full).replaceAll("\\", "/");
        for (const [path, verbs] of Object.entries<any>({ ...json.paths, ...(json["x-ms-paths"] ?? {}) })) {
          if (!isInstancePath(path.split("?")[0]) || !(verbs.get || verbs.put)) continue;
          const type = pathToType(path.split("?")[0])?.toLowerCase();
          if (!type) continue;
          const list = index.get(type) ?? [];
          if (!list.some((hit) => hit.file === file)) list.push({ file, version, typespec });
          index.set(type, list);
        }
      }
    }
  };
  walk(root);
  swaggerCache.set(service, index);
  return index;
}

export function typePattern(parameterizedType: string): RegExp {
  const escaped = parameterizedType
    .split(/(\{[^}]*\})/)
    .map((part) => (part.startsWith("{") ? "[^/]+" : part.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")))
    .join("");
  return new RegExp(`^${escaped}$`, "i");
}

const sourceLines = new Map<string, string[] | undefined>();
function readLines(specs: string, file: string): string[] | undefined {
  if (!sourceLines.has(file)) {
    const full = join(specs, file);
    sourceLines.set(file, existsSync(full) ? readFileSync(full, "utf8").split(/\r?\n/) : undefined);
  }
  return sourceLines.get(file);
}
const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Moves a `file#Lnn` source from a doc comment/decorator to the declaration line that names `name`. */
export function declarationSource(specs: string, source: string | undefined, name: string | undefined): string | undefined {
  if (!source || !name) return source;
  const [file, line] = source.split("#L");
  const text = line ? readLines(specs, file) : undefined;
  if (!text) return source;
  const re = new RegExp(`\\b${escapeRe(name)}\\b`);
  for (let i = Number(line) - 1; i < Math.min(text.length, Number(line) + 60); i++) {
    const t = text[i].trim();
    if (/^(\*|\/|@)/.test(t)) continue;
    if (re.test(t)) return `${file}#L${i + 1}`;
  }
  return source;
}

/** Segment, key and parent a resource model already declares, read from its .tsp declaration. */
function modelDeclaration(specs: string, source: string | undefined, name: string): { segment?: string; key?: string; parent?: string } {
  const decl = declarationSource(specs, source, name);
  const [file, line] = decl?.split("#L") ?? [];
  const text = line ? readLines(specs, file) : undefined;
  if (!text) return {};
  const start = Number(line) - 1;
  let top = start;
  while (top > 0 && start - top < 30 && !/^\s*}|;\s*$/.test(text[top - 1])) top--;
  let end = start;
  while (end < text.length - 1 && end - start < 120 && !/^}/.test(text[end])) end++;
  const block = text.slice(top, end + 1).join("\n");
  return {
    segment: /@segment\("([^"]+)"\)/.exec(block)?.[1] ?? /SegmentName\s*=\s*"([^"]+)"/.exec(block)?.[1],
    key: /@key\("([^"]+)"\)/.exec(block)?.[1] ?? /KeyName\s*=\s*"([^"]+)"/.exec(block)?.[1],
    parent: /@parentResource\(([\w.]+)\)/.exec(block)?.[1],
  };
}

function scopeBase(path: string): string {
  const prefix = path.split(/\/providers\/(?!\{)/i)[0].toLowerCase();
  if (prefix.startsWith("/{")) return "ExtensionResource (`Extension.ScopeParameter` / `@extensionResource`)";
  if (prefix.includes("/managementgroups/")) return "management-group scoped (`Extension.ManagementGroup`)";
  if (prefix.includes("/resourcegroups/")) return "resource-group scoped";
  if (prefix.startsWith("/subscriptions/")) return "subscription scoped (`@subscriptionResource`)";
  return "tenant scoped (`@tenantResource`)";
}

export function classify(findings: Findings, options: { specs: string; work: string; lint?: string; rootCauses?: string }): Worklist {
  // Use the same helpers the ARM library uses to derive default segment/key names (pnpm layout: resolve from the real path).
  const armRequire = createRequire(
    join(realpathSync(join(options.specs, "node_modules", "@azure-tools", "typespec-azure-resource-manager")), "package.json"),
  );
  const { camelCase } = armRequire("change-case") as { camelCase: (s: string) => string };
  const pluralize = armRequire("pluralize") as (s: string) => string;
  const inventory = JSON.parse(readFileSync(join(options.work, "inventory.json"), "utf8")) as { folders: InventoryFolder[] };
  const bicepByFolder = new Map(inventory.folders.map((folder) => [folder.bicep.folder, folder]));
  const lint = loadLint(options.lint);
  const rootCauses = loadRootCauses(options.rootCauses ?? join(options.work, "rootcause.json"));
  const lintByOp = new Map<string, LintFinding[]>();
  const lintByType = new Map<string, LintFinding[]>();
  for (const finding of lint) {
    const k = `${finding.project}|${opKey(finding.verb, finding.path)}`;
    lintByOp.set(k, [...(lintByOp.get(k) ?? []), finding]);
    const t = pathToType(finding.path);
    if (t) {
      const tk = `${finding.project}|${t.toLowerCase()}`;
      lintByType.set(tk, [...(lintByType.get(tk) ?? []), finding]);
    }
  }
  // Resolved resource types per project (any version), with their model names.
  const resolvedTypes = new Map<string, Map<string, string>>();
  for (const [dir, project] of Object.entries(findings.projects)) {
    const map = new Map<string, string>();
    for (const version of project.versions ?? [])
      for (const resource of version.resources)
        map.set(resource.resourceType.toLowerCase(), resource.model?.name?.replace(/<[\s\S]*$/, "").split(".").at(-1) ?? resource.resourceName);
    resolvedTypes.set(dir, map);
  }

  const issues = new Map<string, Issue>();
  const unregisteredTypes = new Set<string>();
  for (const folder of findings.folders)
    for (const finding of folder.findings)
      if (
        finding.category === "resource.not-recognized" &&
        finding.type &&
        (finding.ops ?? []).some(
          (op) =>
            op.instance &&
            ["get", "put"].includes(op.verb.toLowerCase()) &&
            (!op.resolvedAs?.startsWith("resource:") || finding.type!.toLowerCase().startsWith(`${op.resolvedAs.slice(9).toLowerCase()}/`)),
        )
      )
        unregisteredTypes.add(`${finding.project ?? finding.ops?.[0]?.project ?? folder.projects[0]?.dir}|${finding.type.toLowerCase()}`);
  const lastPathSegment = (path?: string) => path?.split("/").filter(Boolean).pop();
  const addIssue = (issue: Omit<Issue, "key" | "lint" | "folders"> & { folder: string; lint?: LintRef[] }) => {
    const key = `${issue.spec}|${issue.fixType}|${issue.category}|${issue.bicepType ?? ""}|${issue.problem}`;
    const existing = issues.get(key);
    if (existing) {
      if (!existing.folders.includes(issue.folder)) existing.folders.push(issue.folder);
      existing.versions = [...new Set([...existing.versions, ...issue.versions])].sort();
      existing.bicepFiles = [...new Set([...existing.bicepFiles, ...issue.bicepFiles])].sort();
      existing.sources = [...new Set([...existing.sources, ...issue.sources])];
      return;
    }
    const { folder, ...rest } = issue;
    issues.set(key, { ...rest, key, folders: [folder], lint: issue.lint ?? [] });
  };

  const relatedLint = (project: string, type: string | undefined, ops: OpRef[]): LintRef[] => {
    const refs = new Map<string, LintRef>();
    for (const op of ops) {
      for (const finding of lintByOp.get(`${op.project}|${opKey(op.verb, op.path)}`) ?? []) {
        refs.set(finding.id, { ...finding, exact: true });
      }
    }
    if (type) {
      for (const finding of lintByType.get(`${project}|${type.toLowerCase()}`) ?? []) {
        if (!refs.has(finding.id)) refs.set(finding.id, { ...finding, exact: false });
      }
    }
    return [...refs.values()].sort((a, b) => a.id.localeCompare(b.id));
  };

  const bicepResource = (folder: string, type: string, versions: string[]): BicepResource | undefined => {
    const entry = bicepByFolder.get(folder);
    for (const version of entry?.bicep.versions ?? []) {
      if (!versions.includes(version.apiVersion)) continue;
      const found = version.resources.find((resource) => resource.type.toLowerCase() === type.toLowerCase());
      if (found) return found;
    }
    return undefined;
  };

  const paramGroups = new Map<
    string,
    { base: any; pattern: string; types: Set<string>; ops: Map<string, { verb: string; name: string; source?: string }>; latent: boolean; folders: Set<string> }
  >();
  const deferredNoImpact: { finding: Finding; base: any }[] = [];
  for (const folder of findings.folders) {
    const defaultSpec = folder.projects[0]?.dir;
    // TypeSpec compiles but registers no resources at all: Bicep keeps generating this folder from swagger.
    const swaggerFallback =
      !folder.empty &&
      folder.projects.length > 0 &&
      folder.projects.every((p) => !p.error && !p.compileErrors) &&
      folder.counts.comparedResources > 0 &&
      folder.counts.matchedResources === 0 &&
      folder.counts.typespecOnly === 0;
    if (swaggerFallback) {
      const gaps = folder.findings.filter((f) => !f.category.startsWith("coverage."));
      addIssue({
        folder: folder.folder,
        spec: defaultSpec!,
        category: "coverage.no-registered-resources",
        bicepType: undefined,
        versions: folder.comparedVersions,
        sources: [...new Set(gaps.flatMap((f) => f.sources ?? []))],
        bicepFiles: [...new Set(gaps.flatMap((f) => f.bicepFiles ?? []))],
        ops: gaps.flatMap((f) => f.ops ?? []),
        fixType: "swagger-fallback",
        problem: `TypeSpec registers no resources, so resolveArmResources returns nothing for the ${folder.counts.bicepResources} Bicep resource types in this folder.`,
        fix: fixTextByType["swagger-fallback"],
      });
    }
    for (const finding of folder.findings) {
      if (swaggerFallback && !finding.category.startsWith("coverage.")) continue;
      const spec = finding.project ?? finding.ops?.[0]?.project ?? defaultSpec ?? `(bicep) ${folder.folder}`;
      const base = {
        folder: folder.folder,
        spec,
        category: finding.category,
        bicepType: finding.type,
        versions: finding.versions,
        sources: finding.sources ?? [],
        bicepFiles: finding.bicepFiles ?? [],
        ops: finding.ops ?? [],
      };
      switch (finding.category) {
        case "coverage.no-typespec":
          addIssue({ ...base, spec: `(bicep) ${folder.folder}`, fixType: "no-typespec", problem: finding.detail, fix: "Convert the service to TypeSpec." });
          break;
        case "coverage.missing-versions":
          addIssue({
            ...base,
            fixType: "version-not-in-typespec",
            versions: folder.bicepVersions.filter((version) => !folder.typespecVersions.includes(version)),
            problem: finding.detail,
            fix: "None in TypeSpec: these versions remain swagger-generated (hybrid generation).",
          });
          break;
        case "resource.not-recognized":
        case "resource.missing-in-typespec":
          resourceGap(finding, base);
          break;
        case "name.singleton-missing":
        case "name.literal-mismatch":
          addIssue({ ...base, fixType: "resource-name", problem: finding.detail, fix: nameFix(finding), lint: relatedLint(spec, finding.type, []) });
          break;
        case "name.type-casing": {
          const [, bicepType, tsType] = /bicep '([^']+)' vs typespec '([^']+)'/.exec(finding.detail) ?? [];
          const nsOnly = !!bicepType && bicepType.split("/").slice(1).join("/") === tsType.split("/").slice(1).join("/");
          if (nsOnly)
            addIssue({
              ...base,
              fixType: "generator-casing",
              problem: `${finding.detail}: only the provider namespace casing differs (the published swagger path uses \`${bicepType.split("/")[0]}\`).`,
              fix: "No spec change: ARM types are case-insensitive and `@armProviderNamespace` is canonical. The generator can keep the existing Bicep casing (or accept the canonical casing).",
            });
          else addIssue({ ...base, fixType: "resource-name", problem: finding.detail, fix: nameFix(finding), lint: relatedLint(spec, finding.type, []) });
          break;
        }
        case "name.literal-extra":
          addIssue({ ...base, fixType: "generator-stricter-name", problem: finding.detail, fix: "No spec change; Bicep output gains a name constraint that the swagger lacked." });
          break;
        case "scope.writable-patch-only":
          addIssue({ ...base, fixType: "generator-patch-scope", problem: finding.detail, fix: "Generator mapping: writable scopes = scopes of PUT or PATCH." });
          break;
        case "scope.underivable":
        case "scope.readable-missing":
        case "scope.readable-mismatch":
        case "scope.writable-missing":
        case "scope.writable-mismatch":
          if (phantomRegistration(finding, base)) break;
          {
            const lintRefs = relatedLint(spec, finding.type, []);
            const verb = /writable/.test(finding.category) || /PUT ops derive None/.test(finding.detail) ? "put" : /readable/.test(finding.category) || /GET ops derive None/.test(finding.detail) ? "get" : undefined;
            const onVerb = verb
              ? lintRefs.filter((ref) => ref.verb.toLowerCase() === verb && isInstancePath(ref.path) && pathToType(ref.path)?.toLowerCase() === finding.type?.toLowerCase())
              : [];
            const derivesNone = /derive None/.test(finding.detail) || /missing/.test(finding.category);
            const template = verb === "put" ? "`ArmResourceCreateOrReplaceAsync<>` (or `@armResourceCreateOrUpdate`)" : "`ArmResourceRead<>` (or `@armResourceRead`)";
            addIssue({
              ...base,
              fixType: "scope",
              problem: finding.detail,
              fix: onVerb.length && derivesNone
                ? `The ${verb!.toUpperCase()} for this resource is declared without an ARM operation template/decorator, so it is not attached to the resource and contributes no ${verb === "put" ? "writable" : "readable"} scope. Declare it with ${template} on the resource's \`@armResourceOperations\` interface.`
                : scopeFix(finding),
              lint: onVerb.length ? onVerb.map((ref) => ({ ...ref, exact: true })) : lintRefs,
              lintVerdict: onVerb.length && derivesNone ? "yes" : lintRefs.length ? "unknown" : undefined,
              lintNote:
                onVerb.length && derivesNone
                  ? `Yes: the violation is on this resource's own ${verb!.toUpperCase()}; resolving it by declaring the operation with ${template} attaches it to the resource and yields the Bicep ${verb === "put" ? "writable" : "readable"} scope (${/bicep (?:writable|readable)=(\w+)/.exec(finding.detail)?.[1] ?? "as in Bicep"}) from its path.`
                  : undefined,
            });
          }
          break;
        case "model.top-level-properties":
        case "model.properties-bag":
          if (phantomRegistration(finding, base)) break;
          {
            const rc = rootCauses.get(`${base.spec}|${(finding.type ?? "").toLowerCase()}`);
            const fixType = rc ? rootCauseFixType(rc) : "properties";
            addIssue({
              ...base,
              fixType,
              problem: finding.detail,
              fix: rc && fixType === "wrong-model" ? rc.fix : rc ? (guidesFixFor(fixType) ?? rc.fix) : propertiesFix(finding),
              rootCause: rc ? `${rc.rootCause}: ${rc.explanation}` : undefined,
            });
          }
          break;
        case "model.no-body-source":
          addIssue({ ...base, fixType: "generator-body-source", problem: finding.detail, fix: finding.recommendation });
          break;
        case "function.missing":
          functionGap(finding, base);
          break;
        case "resource.extra-no-lifecycle":
        case "resource.extra-read-only":
        case "resource.extra-parameterized":
        case "resource.extra-no-get-put":
          addIssue({ ...base, fixType: "generator-filter", problem: finding.detail, fix: finding.recommendation });
          break;
        case "resource.extra-unexplained":
          addIssue({
            ...base,
            fixType: "generator-filter-unclear",
            problem: finding.detail,
            fix: "Has GET and PUT in TypeSpec but Bicep does not emit it. Check the Bicep readme tag/exclusion list for this version; if Bicep excludes it deliberately the generator needs an explicit exclusion list.",
          });
          break;
        case "operation.unassociated":
        case "library.operation-dropped":
          deferredNoImpact.push({ finding, base });
          break;
        default:
          addIssue({ ...base, fixType: "investigate", problem: `${finding.category}: ${finding.detail}`, fix: finding.recommendation });
      }
    }
  }

  /**
   * A model that is only a resource because a child names it in `@parentResource` shows up in
   * resolveArmResources with no operations ("phantom parent"). Its scope/properties findings are
   * really a missing registration: route them to register-resource.
   */
  function phantomRegistration(finding: Finding, base: any): boolean {
    const type = finding.type;
    if (!type) return false;
    const spec = base.spec as string;
    const resources = (findings.projects[spec]?.versions ?? [])
      .filter((v) => finding.versions.includes(v.version))
      .flatMap((v) => v.resources)
      .filter((r) => r.resourceType.toLowerCase() === type.toLowerCase());
    if (!resources.length || resources.some((r) => r.operations.length > 0)) return false;
    const lint = (lintByType.get(`${spec}|${type.toLowerCase()}`) ?? []).filter((l) => l.category === "unregistered-resource");
    const ops: OpRef[] = (findings.projects[spec]?.httpOperations ?? [])
      .filter((op) => pathToType(op.path)?.toLowerCase() === type.toLowerCase() && isInstancePath(op.path))
      .map((op) => ({ ...op, project: spec, resolvedAs: "dropped", instance: true }) as OpRef);
    if (!lint.length && !ops.some((op) => ["get", "put"].includes(op.verb.toLowerCase()))) return false;
    if (!ops.some((op) => ["get", "put"].includes(op.verb.toLowerCase()))) return false;
    resourceGap({ ...finding, category: "resource.not-recognized", ops, detail: `\`${type}\` is only a resource because a child names its model in \`@parentResource\`; it has no operations.` }, {
      ...base,
      category: "resource.not-recognized",
      sources: [...new Set([...base.sources, ...ops.map((op) => op.source).filter((s): s is string => !!s)])],
    });
    return true;
  }

  function nameFix(finding: Finding): string {
    if (finding.category === "name.singleton-missing")
      return "Bicep constrains the name to literal value(s) from the swagger path. Mark the resource `@singleton(\"<value>\")` (one value) or type the name parameter as a union/enum of the literals (several values).";
    if (finding.category === "name.literal-mismatch") return "Make the TypeSpec singleton key / name literals match the Bicep (swagger) literals listed above.";
    return "Bicep takes type casing from the published path. Change the resource key `@segment` (or `SegmentName`) casing to match the Bicep type.";
  }
  function scopeFix(finding: Finding): string {
    switch (finding.category) {
      case "scope.readable-missing":
        return "Bicep reads this resource but TypeSpec has no GET attached to it. Attach the GET (`ArmResourceRead<>` / `@armResourceRead`) to the resource's interface.";
      case "scope.writable-missing":
        return "Bicep deploys this resource but TypeSpec has no PUT attached to it. Attach the PUT (`ArmResourceCreateOrReplaceAsync<>` / `@armResourceCreateOrUpdate`) to the resource's interface.";
      case "scope.underivable":
        return "The resource's instance path prefix doesn't map to a deployment scope. Use a standard parent/scope (`@subscriptionResource`, `@tenantResource`, `Extension.ScopeParameter`, resource-group default).";
      default:
        return "The set of scopes (tenant / management group / subscription / resource group / extension) at which TypeSpec declares GET or PUT differs from Bicep. Add the missing scope-specific operations (or `@scopes`/extension templates), or remove ones the swagger doesn't have.";
    }
  }
  function propertiesFix(finding: Finding): string {
    return finding.category === "model.top-level-properties"
      ? "Top-level body properties differ from the swagger definition Bicep uses (union of PUT request and GET response). Add/remove the envelope properties (e.g. `...ManagedServiceIdentityProperty`, `...ResourceSkuProperty`, `...EntityTagProperty`, `...ExtendedLocationProperty`, `kind`, `zones`, `plan`) so the TypeSpec resource matches."
      : "The `properties` bag differs for these versions. Check `@added`/`@removed`/`@renamedFrom` on the listed properties and flattened/inherited models so the version projection matches the swagger for that version.";
  }

  /**
   * Bicep versions are compared against whichever correlated project has that version, but the
   * resource may live in a different project that doesn't have it. Those versions are out of scope.
   * Returns the base restricted to versions the owning project(s) have, or undefined if none.
   */
  function ownerSplit(base: any, finding: Finding, ownerDirs: string[]): any | undefined {
    if (!ownerDirs.length) return base;
    const owned = new Set(ownerDirs.flatMap((dir) => (findings.projects[dir]?.versions ?? []).map((v) => v.version)));
    const inScope = base.versions.filter((v: string) => owned.has(v));
    const outScope = base.versions.filter((v: string) => !owned.has(v));
    if (outScope.length) {
      addIssue({
        ...base,
        spec: ownerDirs[0],
        versions: outScope,
        fixType: "version-not-in-owning-project",
        problem: `\`${finding.type}\` is defined in TypeSpec project \`${ownerDirs.join("`, `")}\`, which does not have ${outScope.join(", ")}; these Bicep versions are compared against another project that shares the folder.`,
        fix: "None in TypeSpec: these versions of this resource remain swagger-generated.",
      });
    }
    return inScope.length ? { ...base, versions: inScope } : undefined;
  }
  function typeOwners(type: string, folder: string): string[] {
    return (findings.folders.find((f) => f.folder === folder)?.projects ?? [])
      .map((p) => p.dir)
      .filter((dir) =>
        (findings.projects[dir]?.versions ?? []).some((v) =>
          v.resources.some((r) => r.resourceType.toLowerCase() === type.toLowerCase() && r.operations.length > 0),
        ),
      );
  }

  function functionGap(finding: Finding, scopedBase: any): void {
    const type = finding.type!;
    const ops = finding.ops ?? [];
    const base = ownerSplit(scopedBase, finding, ops.length ? [...new Set(ops.map((op) => op.project))] : typeOwners(type, scopedBase.folder));
    if (!base) return;
    const name = lastPathSegment(ops[0]?.path) ?? /`([^`]+)`/.exec(finding.detail)?.[1] ?? "";
    const attached = ops.filter((op) => op.resolvedAs?.startsWith("resource:"));
    if (ops.length && attached.length === ops.length) {
      const owners = [...new Set(attached.map((op) => op.resolvedAs!.slice(9)))];
      if (owners.some((owner) => owner.toLowerCase() === type.toLowerCase())) {
        addIssue({
          ...base,
          fixType: "function-versioning",
          problem: `${finding.detail} The action is declared on \`${type}\` but is not part of the ${base.versions.join(", ")} projection.`,
          fix: `Fix the versioning decorators (\`@added\`/\`@removed\`) on the \`${name}\` action (and its request/response models) so it exists in every version where the swagger has it.`,
        });
        return;
      }
      const bicepHasType = !!bicepResource(base.folder, type, base.versions);
      const tsHasType = typeOwners(type, base.folder).length > 0;
      const unregistered = unregisteredTypes.has(`${base.spec}|${type.toLowerCase()}`);
      if (bicepHasType && (tsHasType || unregistered)) {
        addIssue({
          ...base,
          fixType: "list-function",
          problem: `${finding.detail} \`${type}\` is a resource in Bicep${tsHasType ? " and in TypeSpec" : " (unregistered in TypeSpec)"}, so the action is on the wrong resource.`,
          fix: unregistered
            ? `Fixed together with the register-resource issue for \`${type}\`: when registering it, move \`${name}\` from ${owners.map((o) => `\`${o}\``).join(", ")}'s interface to \`${type}\`'s interface as \`ArmResourceActionSync<>\`.`
            : `Move \`${name}\` from ${owners.map((o) => `\`${o}\``).join(", ")}'s interface to \`${type}\`'s \`@armResourceOperations\` interface as \`ArmResourceActionSync<>\`.`,
        });
        return;
      }
      addIssue({
        ...base,
        fixType: "generator-function-owner",
        problem: finding.detail,
        fix: `Generator mapping: attach Bicep functions to the type parsed from the action's path (\`${type}\`, not a Bicep resource), not to the resource whose interface declares the action (${owners.map((o) => `\`${o}\``).join(", ")}).`,
      });
      return;
    }
    const lintRefs = relatedLint(base.spec, undefined, ops);
    const exact = lintRefs.filter((ref) => ref.exact);
    const providerLevel = !type.includes("/");
    const outsideInterface = ops.some((op) => op.resolvedAs === "dropped" && !op.interface);
    const ownerIsBicepResource = providerLevel || !!bicepResource(base.folder, type, base.versions);
    let note: string | undefined;
    let verdict: "yes" | "unknown" | undefined = exact.length ? "yes" : lintRefs.length ? "unknown" : undefined;
    if (exact.length && !ownerIsBicepResource) {
      verdict = "unknown";
      note = `Unknown: \`${type}\` is not a Bicep resource in these versions, so even as a resource action on \`${type}\` the generator would need the generator-function-owner rule (attach functions by path type) to emit \`${name}\`.`;
    } else if (exact.length) {
      note = providerLevel
        ? `Yes: resolving it by declaring \`${name}\` as a provider action (\`ArmProviderActionSync<>\` / \`@armProviderAction\`) yields provider function \`${name}\`.`
        : `Yes: resolving it by declaring \`${name}\` as a resource action on \`${type}\` (\`ArmResourceActionSync<>\`; the action name defaults to the operation name, so keep \`@action("${name}")\` if they differ)${unregisteredTypes.has(`${base.spec}|${type.toLowerCase()}`) ? ` - this also requires registering \`${type}\` (see the register-resource issue)` : ""} yields function \`${name}\`.`;
    } else if (lintRefs.length) note = "A related violation exists but not on this POST, so it is unknown whether resolving it fixes this issue.";
    const found = ops.length ? [] : searchAction(base.folder, name);
    const owningProject = (file: string) => {
      const parts = file.split("/");
      for (let i = parts.length - 1; i > 0; i--) {
        const dir = parts.slice(0, i).join("/");
        if (existsSync(join(options.specs, dir, "tspconfig.yaml"))) return dir;
      }
      return undefined;
    };
    const foundOther = found.filter((hit) => {
      const owner = owningProject(hit.file);
      return owner !== base.spec && !projectsOf(base.folder).includes(owner ?? "");
    });
    const renamed = found.find((hit) => hit.action && hit.action !== name && !foundOther.includes(hit));
    if (renamed) {
      addIssue({
        ...base,
        fixType: "generator-function-name",
        problem: `${finding.detail} TypeSpec declares it as operation \`${name}\` with \`@action("${renamed.action}")\`, so the action segment is \`${renamed.action}\`; Bicep names the function after the operation (\`${name}\`).`,
        fix: "No spec change. Generator mapping: name Bicep functions after the operation name (as the swagger operationId suffix does), not the `@action` path segment.",
        sources: [...new Set([...base.sources, `${renamed.file}#L${renamed.line}`])],
      });
      return;
    }
    let missingFix: string;
    if (!found.length)
      missingFix = providerLevel
        ? `Add a provider action \`${name}\` (\`ArmProviderActionSync<Request, Response>\` in an interface), matching the swagger operation for these versions.`
        : `Add a POST action \`${name}\` to \`${type}\`'s interface (\`ArmResourceActionSync<Resource, Request, Response>\`), matching the swagger operation for these versions; if it exists under a different path/name, fix the path.`;
    else if (foundOther.length === found.length)
      missingFix = `\`${name}\` is declared in a TypeSpec project that is not correlated with this Bicep folder (${[...new Set(found.map((h) => h.file.split("/").slice(0, -1).join("/")))].join(", ")}). Either move the operation into the project that emits these versions or have the Bicep folder include that project; within it, declare it as ${providerLevel ? "`ArmProviderActionSync<>`" : "`ArmResourceActionSync<>`"} in an interface.`;
    else
      missingFix = `\`${name}\` is declared in TypeSpec (see sources) but resolveArmResources does not report it as ${providerLevel ? "a provider" : `a \`${type}\``} action: it is declared directly in the namespace, outside any interface, or with a path that does not match. Move it into ${providerLevel ? "an interface as `ArmProviderActionSync<>`" : `\`${type}\`'s \`@armResourceOperations\` interface as \`ArmResourceActionSync<>\``} (keep \`@action("${name}")\` if the operation name differs).`;
    addIssue({
      ...base,
      fixType: "list-function",
      problem: finding.detail,
      sources: [...new Set([...base.sources, ...found.map((hit) => `${hit.file}#L${hit.line}`)])],
      fix: ops.length
        ? outsideInterface
          ? `The POST is declared directly in the namespace, not in an interface, and resolveArmResources only considers operations in interfaces. Move it into ${providerLevel ? "an interface (e.g. the provider's operations interface) as `ArmProviderActionSync<>`" : `\`${type}\`'s \`@armResourceOperations\` interface as \`ArmResourceActionSync<>\``}.`
          : providerLevel
          ? `Declare the POST as a provider action (\`ArmProviderActionSync<>\`) so resolveArmResources reports it.`
          : `Declare the POST on \`${type}\`'s \`@armResourceOperations\` interface with \`ArmResourceActionSync<>\` (or \`@armResourceAction\`) so it becomes a resource action.`
        : missingFix,
      lint: lintRefs,
      lintVerdict: verdict,
      lintNote: note,
    });
  }

  function projectsOf(folder: string): string[] {
    return (findings.folders.find((f) => f.folder === folder)?.projects ?? []).map((p) => p.dir);
  }
  /** Text search of the service's .tsp files for an action name (`op <name>`, `@action("<name>")`, or a `/<name>"` route). */
  function searchAction(folder: string, name: string): { file: string; line: number; action?: string }[] {
    const service = findings.folders.find((f) => f.folder === folder)?.specService;
    if (!service || !name) return [];
    const root = join(options.specs, "specification", service, "resource-manager");
    const re = new RegExp(`(\\bop\\s+${escapeRe(name)}\\b|^\\s*${escapeRe(name)}\\s+is\\s|@action\\("${escapeRe(name)}"\\)|/${escapeRe(name)}")`);
    const hits: { file: string; line: number; action?: string }[] = [];
    const walk = (dir: string) => {
      if (!existsSync(dir)) return;
      for (const entry of readdirSync(dir)) {
        if (entry === "node_modules" || entry === "examples" || entry.startsWith(".")) continue;
        const full = join(dir, entry);
        if (statSync(full).isDirectory()) walk(full);
        else if (entry.endsWith(".tsp")) {
          const file = relative(options.specs, full).replaceAll("\\", "/");
          const lines = readLines(options.specs, file) ?? [];
          lines.forEach((text, i) => {
            if (!re.test(text)) return;
            let action: string | undefined;
            for (let j = i - 1; j >= Math.max(0, i - 8); j--) {
              const m = /@action\("([^"]+)"\)/.exec(lines[j]);
              if (m) {
                action = m[1];
                break;
              }
              if (/[;{}]\s*$/.test(lines[j])) break;
            }
            hits.push({ file, line: i + 1, action });
          });
        }
      }
    };
    walk(root);
    return hits;
  }

  /** One parameterized-type issue per (spec, parameterized pattern): the fix is decided once per pattern. */
  function addParameterized(base: any, pattern: string, type: string | string[], ops: { verb: string; name: string; source?: string }[], latent: boolean): void {
    const key = `${base.spec}|${pattern.toLowerCase()}`;
    const group =
      paramGroups.get(key) ??
      { base: { ...base, versions: [], bicepFiles: [], sources: [] }, pattern, types: new Set<string>(), ops: new Map<string, { verb: string; name: string; source?: string }>(), latent, folders: new Set<string>() };
    for (const t of [type].flat()) group.types.add(t);
    for (const op of ops) group.ops.set(`${op.verb}|${op.name}`, op);
    group.base.versions = [...new Set([...group.base.versions, ...base.versions])].sort();
    group.base.bicepFiles = [...new Set([...group.base.bicepFiles, ...base.bicepFiles])].sort();
    group.base.sources = [...new Set([...group.base.sources, ...base.sources, ...ops.map((op) => op.source).filter((s): s is string => !!s)])];
    group.folders.add(base.folder);
    group.latent &&= latent;
    paramGroups.set(key, group);
  }

  function resourceGap(finding: Finding, scopedBase: any): void {
    const type = finding.type!;
    const ops = finding.ops ?? [];
    const opDirs = [...new Set(ops.map((op) => op.project))];
    const ownerDirs = opDirs.length ? opDirs : typeOwners(type, scopedBase.folder);
    const base = ownerSplit(scopedBase, finding, ownerDirs);
    if (!base) return;
    finding = { ...finding, versions: base.versions };
    const lifecycle = ops.filter((op) => op.instance && ["get", "put", "patch", "delete", "head"].includes(op.verb.toLowerCase()));
    const getPut = lifecycle.filter((op) => ["get", "put"].includes(op.verb.toLowerCase()));
    const spec = base.spec as string;
    const folderInfo = findings.folders.find((f) => f.folder === base.folder);
    const projects = ownerDirs.length ? ownerDirs : (folderInfo?.projects ?? []).map((p) => p.dir);
    const resolved = projects.flatMap((dir) => (findings.projects[dir]?.versions ?? []).map((version) => ({ dir, version })));
    const inOtherVersions = [
      ...new Set(
        resolved
          .filter(({ version }) => version.resources.some((resource) => resource.resourceType.toLowerCase() === type.toLowerCase() && resource.operations.length > 0))
          .map(({ version }) => version.version),
      ),
    ].sort();
    const partial = ops.length
      ? ` (TypeSpec only has ${ops.map((op) => `${op.verb.toUpperCase()} \`${op.name}\``).join(", ")} on this type's paths in these versions)`
      : "";
    if (inOtherVersions.length) {
      addIssue({
        ...base,
        fixType: "versioning",
        problem: `\`${type}\` is a TypeSpec resource in ${inOtherVersions.join(", ")} but not in ${finding.versions.join(", ")}, where Bicep has it${partial}.`,
        fix: "Fix the versioning decorators (`@added`/`@removed`) on the resource model and its interface/operations so it exists in every version the swagger declares it.",
        lint: relatedLint(spec, type, ops),
        lintVerdict: relatedLint(spec, type, ops).length ? "unknown" : undefined,
      });
      return;
    }
    if (getPut.length > 0) {
      const owners = [...new Set(getPut.map((op) => op.resolvedAs))];
      const other = owners.filter((owner) => owner.startsWith("resource:"));
      const lintRefs = relatedLint(spec, type, ops);
      const ancestors = other.filter((owner) => type.toLowerCase().startsWith(`${owner.slice(9).toLowerCase()}/`));
      if (other.length > 0 && ancestors.length < other.length) {
        addIssue({
          ...base,
          fixType: "wrong-resource-type",
          problem: `The GET/PUT for \`${type}\` are attached to resource ${other.map((o) => `\`${o.slice(9)}\``).join(", ")}, so TypeSpec reports a different resource type than Bicep.`,
          fix: "Make the resource's type match the instance path: fix the key `@segment`/`SegmentName` and `@parentResource` chain of the registered model, or move the operations to the interface of the correct resource.",
          lint: lintRefs,
          lintVerdict: lintRefs.length ? "unknown" : undefined,
          lintNote: lintRefs.length ? "Related violation exists, but the operations are already resource operations; resolving it may not change the resource type." : undefined,
        });
        return;
      }
      const registration = registrationFor(type, getPut, ops, base.folder, finding.versions);
      const unversioned = (findings.projects[spec]?.unversionedOnly ?? []).find((r) => r.resourceType.toLowerCase() === type.toLowerCase());
      if (unversioned && getPut.every((op) => op.resolvedAs === "dropped")) {
        addIssue({
          ...base,
          fixType: "library-namespace-drop",
          problem: `\`${type}\` is a registered resource (model \`${unversioned.model}\`) in the unversioned resolveArmResources output, but every versioned call drops it: the model is declared in namespace \`${unversioned.namespace}\`, outside the versioned RP namespace, and the version projection does not carry it (even through \`@useDependency\`).`,
          fix: "Spec: declare the resource model in the RP namespace (keep shared property models in the library namespace). Library (file separately): versioned resolveArmResources should follow `@useDependency` into `@armLibraryNamespace` resource models.",
          sources: [...new Set([...base.sources, ...(unversioned.source ? [unversioned.source] : [])])],
        });
        return;
      }
      const exactOnGetPut = lintRefs.some((ref) => ref.exact && getPut.some((op) => opKey(op.verb, op.path) === opKey(ref.verb, ref.path)));
      let note: string | undefined;
      const caveats: string[] = [];
      const effectiveSegment = registration.existingSegment ?? registration.defaultSegment;
      if (registration.existingSegment === registration.requiredSegment)
        caveats.push(`the model already declares \`@segment("${registration.requiredSegment}")\` ✓`);
      else if (effectiveSegment && effectiveSegment !== registration.requiredSegment)
        caveats.push(
          `set the segment to \`${registration.requiredSegment}\` (${registration.existingSegment ? `the model currently declares \`${registration.existingSegment}\`` : `the default from the model name would be \`${registration.defaultSegment}\``})`,
        );
      if (registration.singleton) caveats.push(`mark it \`@singleton("${registration.singleton}")\``);
      if (registration.parentType && !registration.parentRegistered) caveats.push(`also register the parent \`${registration.parentType}\``);
      else if (registration.parentType && !registration.existingParent && registration.parentModel)
        caveats.push(`add \`@parentResource(${registration.parentModel.split(".").at(-1)})\``);
      if (registration.flatBody)
        caveats.push(
          "Bicep's body has no `properties` envelope, so use `@Azure.ResourceManager.Legacy.customAzureResource` on the model (with `@armResourceOperations` on its interface) rather than `TrackedResource`/`ProxyResource`",
        );
      if (lintRefs.length) {
        note = registration.modelRegisteredAs
          ? `Unknown: the response model is already the registered model of \`${registration.modelRegisteredAs}\`; a separate resource model (e.g. \`model X is ${registration.model?.replace(/<[\s\S]*$/, "").split(".").at(-1)}\` with its own segment) is needed, and the fix for the lint violation may instead attach these operations to \`${registration.modelRegisteredAs}\`.`
          : exactOnGetPut && !ancestors.length
            ? `Yes, if resolved by registering the resource${caveats.length ? `; ${caveats.join("; ")}` : " (defaults produce the Bicep type)"}.`
            : "A related violation exists, but not on this type's own unattached GET/PUT, so it is unknown whether resolving it fixes this issue.";
      }
      const how = owners.map((o) =>
        o === "provider" ? "provider operations" : o === "dropped" ? "not attached to any resource" : `extra operations on the parent resource \`${o.slice(9)}\``,
      );
      addIssue({
        ...base,
        fixType: "register-resource",
        problem: `TypeSpec declares ${getPut.map((op) => `${op.verb.toUpperCase()} \`${op.name}\``).join(", ")} for \`${type}\`, but as ${[...new Set(how)].join(" / ")}; resolveArmResources returns no resource of this type.`,
        fix: registration.modelRegisteredAs
          ? `The response model is already registered as \`${registration.modelRegisteredAs}\`. Create a separate resource model for \`${type}\` (e.g. \`model … is <existing model>\` with \`@segment("${registration.requiredSegment}")\`) and declare these operations with ARM resource operation templates on its own \`@armResourceOperations\` interface.`
          : ancestors.length
            ? "Model the child as its own ARM resource (`@parentResource` of the current owner) and move these operations from the parent's interface to the child's `@armResourceOperations` interface (see registration details)."
            : `Register the response model as an ARM resource and declare these operations with ARM resource operation templates on its interface${caveats.length ? `; ${caveats.join("; ")}` : ""} (see registration details).`,
        lint: lintRefs,
        lintVerdict: lintRefs.length ? (exactOnGetPut && !ancestors.length && !registration.modelRegisteredAs ? "yes" : "unknown") : undefined,
        lintNote: note,
        registration,
      });
      return;
    }
    // No GET/PUT for the type in TypeSpec at all.
    const parameterized = resolved
      .flatMap(({ version }) => version.resources)
      .find((resource) => resource.resourceType.includes("{") && typePattern(resource.resourceType).test(type));
    if (parameterized) {
      addIssue({
        ...base,
        fixType: "generator-parameterized",
        problem: `TypeSpec models \`${type}\` as one resource with a parameterized type segment, \`${parameterized.resourceType}\`; Bicep emits one resource per literal value.`,
        fix: "Generator rule: expand the parameterized segment over the parameter's enum/union values.",
        sources: [...base.sources, ...(parameterized.source ? [parameterized.source] : [])],
      });
      return;
    }
    const paramOps = projects.flatMap((dir) =>
      (findings.projects[dir]?.httpOperations ?? [])
        .filter((op) => {
          const t = pathToType(op.path);
          return !!t && t.includes("{") && typePattern(t).test(type) && isInstancePath(op.path);
        })
        .map((op) => ({ ...op, project: dir })),
    );
    if (paramOps.length) {
      addParameterized(base, pathToType(paramOps[0].path)!, type, paramOps, false);
      return;
    }
    const service = folderInfo?.specService;
    const hits = service ? (swaggerIndex(options.specs, service).get(type.toLowerCase()) ?? []) : [];
    const versionHits = hits.filter((hit) => finding.versions.includes(hit.version));
    const swagger = (versionHits.length ? versionHits : hits).map((hit) => ({ ...hit }));
    const swaggerSources = swagger.map((hit) => hit.file);
    if (versionHits.some((hit) => hit.typespec)) {
      addIssue({
        ...base,
        fixType: "investigate",
        problem: `The TypeSpec-generated swagger for ${finding.versions.join(", ")} contains \`${type}\`, but resolveArmResources output for the correlated project does not${partial}. Either the Bicep folder is correlated to the wrong project or the checked-in swagger is stale.`,
        fix: "Confirm which TypeSpec project emits the swagger listed below and re-run `tsp compile`; if the swagger is stale, regenerate it; otherwise fix the folder correlation in the tool.",
        swagger,
        sources: [...base.sources, ...swaggerSources],
      });
    } else if (swagger.length) {
      addIssue({
        ...base,
        fixType: "add-resource",
        problem: `\`${type}\` is defined only in hand-written swagger (${swaggerSources.join(", ")}) that Bicep includes for ${finding.versions.join(", ")}; the TypeSpec project does not declare it${partial}.`,
        fix: "Add the resource to the TypeSpec project (model + `@armResourceOperations` interface, with `@added` for the first version), converting from the listed swagger; then remove that swagger from the readme tag.",
        swagger,
        sources: [...base.sources, ...swaggerSources],
      });
    } else {
      addIssue({
        ...base,
        fixType: "investigate",
        problem: `No TypeSpec operation and no swagger file in \`specification/${service}\` declares \`${type}\` for these versions${partial}; Bicep may be generated from a readme outside this service folder.`,
        fix: "Check the Bicep log.out for the source readme of this type; correlate it to the right TypeSpec project.",
      });
    }
  }

  function registrationFor(type: string, getPut: OpRef[], ops: OpRef[], folder: string, versions: string[]): Registration {
    const instance = getPut.find((op) => op.verb.toLowerCase() === "get") ?? getPut[0];
    const segments = type.split("/").slice(1);
    const required = segments.at(-1)!;
    const parts = instance.path.split("/").filter(Boolean);
    const last = parts.at(-1)!;
    const modelFull = getPut.find((op) => op.verb.toLowerCase() === "get")?.responseModel ?? getPut.find((op) => op.responseModel)?.responseModel;
    const short = modelFull?.replace(/<[\s\S]*$/, "").split(".").at(-1);
    const parentType = segments.length > 1 ? `${type.split("/")[0]}/${segments.slice(0, -1).join("/")}` : undefined;
    const parentModel = parentType ? resolvedTypes.get(instance.project)?.get(parentType.toLowerCase()) : undefined;
    const bicep = bicepResource(folder, type, versions);
    const tracked = bicep?.bodyProperties.some((property) => property.name === "location");
    const scope = scopeBase(instance.path);
    const extension = scope.startsWith("Extension");
    const modelSource = declarationSource(options.specs, getPut.find((op) => op.responseModelSource)?.responseModelSource, short);
    const existing = short ? modelDeclaration(options.specs, modelSource, short) : {};
    const registrations = short
      ? [...(resolvedTypes.get(instance.project) ?? new Map<string, string>())]
          .filter(([t, model]) => t !== type.toLowerCase() && model.split(".").at(-1) === short)
          .map(([t]) => t)
      : [];
    const registeredAs =
      registrations.find((t) => existing.segment && t.split("/").at(-1) === existing.segment.toLowerCase()) ?? registrations[0];
    const bodyNames = (bicep?.bodyProperties ?? []).map((property) => property.name.toLowerCase());
    return {
      model: modelFull,
      modelSource,
      requiredSegment: required,
      defaultSegment: short ? pluralize(camelCase(short)) : undefined,
      existingSegment: existing.segment,
      existingKey: existing.key,
      existingParent: existing.parent,
      modelRegisteredAs: registeredAs,
      flatBody: !!bicep && !bodyNames.includes("properties") && bodyNames.some((name) => !["id", "name", "type", "apiversion", "systemdata"].includes(name)),
      nameParameter: last.startsWith("{") ? last.slice(1, -1) : undefined,
      defaultKeyName: short && last.startsWith("{") ? `${camelCase(short)}Name` : undefined,
      singleton: last.startsWith("{") ? undefined : last,
      parentType,
      parentModel,
      parentRegistered: parentType ? !!parentModel : true,
      base: `${extension ? "ExtensionResource" : tracked ? "TrackedResource" : "ProxyResource"}; ${scope}`,
      readable: bicep ? scopeNames(bicep.readableScopes) : "?",
      writable: bicep ? scopeNames(bicep.writableScopes) : "?",
    };
  }

  // Ops on parameterized-type paths consumed by parameterized-type issues are not "no-bicep-impact".
  const paramOpNames = new Set([...paramGroups.values()].flatMap((g) => [...g.ops.values()].map((op) => `${g.base.spec}|${op.name}`)));
  const bicepTypesByFolder = new Map(
    inventory.folders.map((f) => [f.bicep.folder, new Set(f.bicep.versions.flatMap((v) => v.resources.map((r) => r.type)))]),
  );
  for (const { finding, base } of deferredNoImpact) {
    const ops = finding.ops ?? [];
    if (ops.length && ops.every((op) => paramOpNames.has(`${base.spec}|${op.name}`))) continue;
    const pattern = finding.type?.includes("{") ? finding.type : ops.map((op) => pathToType(op.path)).find((t) => t?.includes("{"));
    if (pattern) {
      const matches = [...(bicepTypesByFolder.get(base.folder) ?? [])].filter((t) => typePattern(pattern).test(t));
      if (matches.length) {
        addParameterized(base, pattern, matches, ops, true);
        continue;
      }
    }
    addIssue({ ...base, fixType: "no-bicep-impact", problem: finding.detail, fix: finding.recommendation });
  }
  for (const group of paramGroups.values()) {
    const types = [...group.types].sort();
    const ops = [...group.ops.values()];
    const segment = group.pattern.split("/").at(-1);
    addIssue({
      ...group.base,
      folder: [...group.folders][0],
      category: "resource.parameterized-type",
      fixType: "parameterized-type",
      bicepType: group.pattern,
      problem: `TypeSpec declares ${ops.map((op) => `${op.verb.toUpperCase()} \`${op.name}\``).join(", ")} on \`${group.pattern}\`, where the resource type segment ${segment} is a path parameter. resolveArmResources does not return any resource for these operations, so the Bicep type(s) ${types.map((t) => `\`${t}\``).join(", ")} have no resource${group.latent ? " in any version Bicep compares against this project (latent: Bicep has these types in other versions)" : ""}. The provider-or-resource-operation rule does not flag these operations.`,
      fix: "Either model each literal value as its own ARM resource (a model per value with `@segment(\"<value>\")`, sharing a base model and interface template), or add ARM library support for a resource whose type segment is an enum-valued parameter and have resolveArmResources expand it. Decide the approach once for the provider before changing specs.",
    });
  }

  // D10: list-function issues on an unregistered type whose fix is the registration itself.
  for (const issue of issues.values()) {
    if (issue.fixType !== "list-function" || !issue.bicepType) continue;
    const owner = [...issues.values()].find(
      (other) => other.fixType === "register-resource" && other.spec === issue.spec && other.bicepType?.toLowerCase() === issue.bicepType!.toLowerCase(),
    );
    if (!owner) continue;
    const interfaces = new Set(owner.ops.map((op) => op.interface).filter(Boolean));
    const fnOps = issue.ops.filter((op) => op.verb.toLowerCase() === "post");
    if (fnOps.length && fnOps.every((op) => op.interface && interfaces.has(op.interface))) {
      issue.fixType = "fixed-by-registration";
      issue.fix = `Fixed by the register-resource issue for \`${owner.bicepType}\`: the POST(s) already sit on the same interface as its GET/PUT, so once that interface is the \`@armResourceOperations\` interface of the registered model they become resource actions (use \`ArmResourceActionSync<>\` if they are plain operations).`;
    }
  }

  // Properties differences on a type whose own PUT is unattached: the PUT request body is unknown until the PUT is fixed.
  for (const issue of issues.values()) {
    if (issue.fixType !== "properties" || issue.lint.length) continue;
    const scope = [...issues.values()].find(
      (other) => other.fixType === "scope" && other.lintVerdict === "yes" && other.spec === issue.spec && other.bicepType === issue.bicepType && other.lint.some((ref) => ref.verb.toLowerCase() === "put"),
    );
    if (!scope) continue;
    issue.lint = scope.lint;
    issue.lintVerdict = "unknown";
    issue.lintNote = "Likely: Bicep's body includes the PUT request model, which resolveArmResources cannot see while the PUT is unattached. Resolving the PUT violation (see the scope issue) exposes the request model; re-run the comparison to confirm.";
  }

  // D5: envelope + properties-bag differences for the same spec/type/versions are one fix.
  for (const issue of [...issues.values()]) {
    if (issue.fixType !== "properties" || issue.category !== "model.properties-bag") continue;
    const envelope = [...issues.values()].find(
      (other) =>
        other !== issue &&
        other.fixType === "properties" &&
        other.category === "model.top-level-properties" &&
        other.spec === issue.spec &&
        other.bicepType === issue.bicepType &&
        other.versions.join() === issue.versions.join(),
    );
    if (!envelope) continue;
    envelope.problem = `${envelope.problem} Also: ${issue.problem}`;
    envelope.fix = `${envelope.fix} ${propertiesFix({ ...issue } as unknown as Finding)}`;
    envelope.sources = [...new Set([...envelope.sources, ...issue.sources])];
    envelope.bicepFiles = [...new Set([...envelope.bicepFiles, ...issue.bicepFiles])];
    issues.delete(issue.key);
  }

  // D15: link declarations, keep Bicep files to the issue's versions; give every lint-related issue a verdict.
  for (const issue of issues.values()) {
    const moved = new Map<string, string>();
    issue.ops = issue.ops.map((op) => {
      const source = declarationSource(options.specs, op.source, op.name.split(".").at(-1));
      if (op.source && source) moved.set(op.source, source);
      return { ...op, source };
    });
    issue.sources = [...new Set(issue.sources.map((s) => moved.get(s) ?? s))].filter(Boolean);
    if (issue.versions.length) {
      const filtered = issue.bicepFiles.filter((file) => issue.versions.some((version) => file.includes(`/${version}/`) || file.includes(version)));
      if (filtered.length) issue.bicepFiles = filtered;
    }
    if (issue.lint.length && !issue.lintVerdict) {
      issue.lintVerdict = "unknown";
      issue.lintNote ??= "A related violation exists; it is unknown whether resolving it fixes this issue.";
    }
  }

  const list = [...issues.values()];
  for (const issue of list) {
    if (fixTypes[issue.fixType].bucket !== "typespec") continue;
    if (issue.lintVerdict === "yes") issue.poro = "covered";
    else if (issue.lint.length) issue.poro = "related";
    else if (
      (issue.fixType === "register-resource" || issue.fixType === "fixed-by-registration") &&
      issue.ops.some((op) => op.instance && ["get", "put"].includes(op.verb.toLowerCase()))
    ) {
      issue.poro = "rule-gap";
      const owners = [...new Set(issue.ops.filter((op) => ["get", "put"].includes(op.verb.toLowerCase())).map((op) => op.resolvedAs))];
      issue.lintNote = `Rule gap: provider-or-resource-operation reports nothing for these operations. They are declared with ARM action templates (${owners
        .map((o) => (o === "provider" ? "provider action" : o === "dropped" ? "action template / custom operation not attached to a resource" : `resource action on \`${o.slice(9)}\``))
        .join(", ")}) using a GET/PUT verb on a resource instance path, which the rule exempts. Registering the resource as described fixes the Bicep issue; extending the rule to flag non-POST action templates would catch this pattern.`;
    } else issue.poro = "bicep-specific";
  }

  // Reverse accounting: what does each PORO finding do for Bicep?
  const keysByLint = new Map<string, Issue[]>();
  for (const issue of list) for (const ref of issue.lint) keysByLint.set(ref.id, [...(keysByLint.get(ref.id) ?? []), issue]);
  const foldersByProject = new Map<string, string[]>();
  for (const folder of findings.folders) for (const p of folder.projects) foldersByProject.set(p.dir, [...(foldersByProject.get(p.dir) ?? []), folder.folder]);
  const bicepFunctionsByFolder = new Map(
    inventory.folders.map((f) => [f.bicep.folder, new Set(f.bicep.versions.flatMap((v: any) => (v.functions ?? []).map((fn: any) => `${fn.resourceType}|${fn.name}`.toLowerCase())))]),
  );
  const poroAccounting: PoroAccount[] = lint.map((finding) => {
    const linked = keysByLint.get(finding.id) ?? [];
    const base = { ...finding, issueKeys: linked.map((i) => i.key) };
    if (linked.some((i) => i.lintVerdict === "yes" && i.lint.some((r) => r.id === finding.id && r.exact)))
      return { ...base, effect: "fixes-issue" as const, reason: `Resolving it fixes ${linked.filter((i) => i.lintVerdict === "yes").map((i) => `\`${i.bicepType}\``).join(", ")}.` };
    if (linked.length) return { ...base, effect: "related-issue" as const, reason: "Linked to a Bicep issue on the same resource type; effect of resolving it is unknown." };
    const folders = foldersByProject.get(finding.project) ?? [];
    if (!folders.length) return { ...base, effect: "project-not-in-bicep" as const, reason: "The TypeSpec project correlates with no bicep-types-az folder." };
    const type = pathToType(finding.path);
    const types = folders.flatMap((f) => [...(bicepTypesByFolder.get(f) ?? [])].map((t) => t.toLowerCase()));
    const verb = finding.verb.toLowerCase();
    const last = finding.path.split("/").filter(Boolean).at(-1) ?? "";
    if (verb === "post") {
      const isFn = /^list/i.test(last);
      if (!isFn) return { ...base, effect: "bicep-unaffected" as const, reason: `POST \`${last}\` is not a list* action; Bicep only exposes list* actions as functions.` };
      const owner = type?.toLowerCase();
      const fns = folders.flatMap((f) => [...(bicepFunctionsByFolder.get(f) ?? [])]);
      if (owner && fns.some((fn) => fn.startsWith(`${owner}|`) && fn.endsWith(`|${last.toLowerCase()}`)))
        return { ...base, effect: "bicep-unaffected" as const, reason: `Bicep function \`${last}\` already matches (resolved through another declaration or version).` };
      return { ...base, effect: "no-bicep-type" as const, reason: `Bicep has no \`${last}\` function on \`${type ?? "?"}\` in the correlated folders.` };
    }
    if (!type || !types.includes(type.toLowerCase()))
      return { ...base, effect: "no-bicep-type" as const, reason: `Bicep has no resource type \`${type ?? "?"}\` in ${folders.map((f) => `\`${f}\``).join(", ")}.` };
    return {
      ...base,
      effect: "bicep-unaffected" as const,
      reason: isInstancePath(finding.path)
        ? `Bicep's \`${type}\` already matches TypeSpec for the compared versions (this ${finding.verb.toUpperCase()} is not needed to derive it, or the versions differ).`
        : `${finding.verb.toUpperCase()} on a collection path; Bicep types do not use collection operations.`,
    };
  });

  const unregistered = list.filter((issue) => issue.fixType === "register-resource");
  const related = new Set(list.flatMap((issue) => issue.lint.map((ref) => ref.id)));
  return {
    issues: list,
    poroAccounting,
    lintSummary: {
      total: lint.length,
      relatedToIssues: related.size,
      unregisteredIssues: unregistered.length,
      unregisteredYes: unregistered.filter((issue) => issue.lintVerdict === "yes").length,
      unregisteredUnknown: unregistered.filter((issue) => issue.lintVerdict === "unknown").length,
      unregisteredMissed: unregistered.filter((issue) => !issue.lintVerdict),
    },
  };
}
