import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { BicepResource } from "./bicep.ts";
import type { InventoryFolder } from "./cli.ts";
import type { ExtractedOperation, ExtractedProject, ExtractedResource } from "./extract-worker.ts";
import { deriveScope, normalizeScopes, scopeNames } from "./scopes.ts";

export type Coverage = "none" | "extract-failed" | "partial-version" | "partial-resource" | "complete";

export interface Finding {
  folder: string;
  category: string;
  severity: "blocker" | "major" | "minor" | "info";
  type?: string;
  versions: string[];
  detail: string;
  recommendation: string;
  project?: string;
  /** Spec-relative `path#Lline` declarations relevant to the finding (resource model, operations). */
  sources?: string[];
  /** Exact TypeSpec HTTP operations at the Bicep type's paths, with how resolveArmResources classified them. */
  ops?: OpRef[];
  /** bicep-types-az generated/ files (types.json) for the affected versions. */
  bicepFiles?: string[];
}

export interface OpRef {
  project: string;
  verb: string;
  path: string;
  name: string;
  interface?: string;
  source?: string;
  responseModel?: string;
  responseModelSource?: string;
  /** resource:<type> when attached to a resolved resource, provider, or dropped (in no resolved output). */
  resolvedAs: string;
  /** Path addresses the type's instance (…/type/{name} or a literal singleton name) rather than its collection or an action. */
  instance: boolean;
}

export interface FolderResult {
  folder: string;
  specService?: string;
  sources: string[];
  /** See BicepFolder.sourceCheck / indexedSource. */
  sourceCheck?: "log" | "index" | "stale";
  indexedSource?: string;
  /** Bicep folder holds only log.out (no types generated); excluded from all counts. */
  empty?: boolean;
  projects: { dir: string; how: string; error?: string; compileErrors: number; versions: string[] }[];
  coverage: Coverage;
  bicepVersions: string[];
  typespecVersions: string[];
  comparedVersions: string[];
  typespecOnlySwaggerVersions: string[];
  counts: {
    bicepResources: number;
    comparedResources: number;
    matchedResources: number;
    exactResources: number;
    bicepOnly: number;
    typespecOnly: number;
  };
  findings: Finding[];
}

export interface Findings {
  folders: FolderResult[];
  projects: Record<string, ExtractedProject>;
}

const envelope = new Set(["id", "name", "type", "apiversion", "systemdata"]);

/** Resource type implied by an ARM instance path (keys of the trailing provider segments). */
/** Operation identity ignoring path parameter names (resolveArmResources may report the model key name instead of the HTTP parameter name). */
export function opKey(verb: string, path: string): string {
  return `${verb}|${path.replace(/\{[^}]*\}/g, "{}")}`.toLowerCase();
}

export function isInstancePath(path: string): boolean {
  const parts = path.split("/").filter(Boolean);
  for (let i = parts.length - 2; i >= 0; i--) {
    if (parts[i].toLowerCase() === "providers" && !parts[i + 1].startsWith("{")) {
      const rest = parts.length - (i + 2);
      return rest > 0 && rest % 2 === 0;
    }
  }
  return false;
}

/** Type a Bicep function is attached to for a POST path: the parent resource type, or the namespace for provider-level actions. */
export function functionOwner(path: string): string | undefined {
  const parent = path.split("/").slice(0, -1).join("/");
  const type = pathToType(parent);
  if (type) return type;
  const match = /\/providers\/([^/{]+)$/i.exec(parent);
  return match?.[1];
}

export function pathToType(path: string): string | undefined {
  const parts = path.split("/").filter(Boolean);
  let index = -1;
  for (let i = parts.length - 2; i >= 0; i--) {
    if (parts[i].toLowerCase() === "providers" && !parts[i + 1].startsWith("{")) {
      index = i;
      break;
    }
  }
  if (index < 0) return undefined;
  const namespace = parts[index + 1];
  const rest = parts.slice(index + 2);
  const types: string[] = [];
  for (let i = 0; i < rest.length; i += 2) types.push(rest[i]);
  if (types.length === 0) return undefined;
  return `${namespace}/${types.join("/")}`;
}

function scopesFor(operations: ExtractedOperation[], provider: string): { flags: number; unknown: string[] } {
  let flags = 0;
  const unknown: string[] = [];
  for (const operation of operations) {
    const derived = deriveScope(operation.path, provider);
    if (derived.scope === undefined) unknown.push(derived.reason);
    else flags |= derived.scope;
  }
  return { flags, unknown };
}

function lastSegment(path: string): string {
  const parts = path.split("/").filter(Boolean);
  return (parts.at(-1) ?? "").toLowerCase();
}

class FindingSet {
  private map = new Map<string, Finding>();
  private folder: string;
  constructor(folder: string) {
    this.folder = folder;
  }
  add(finding: Omit<Finding, "folder" | "versions">, version: string, bicepFile?: string): void {
    const key = `${finding.category}|${finding.type ?? ""}|${finding.detail}`;
    const existing = this.map.get(key);
    if (existing) {
      if (!existing.versions.includes(version)) existing.versions.push(version);
      if (bicepFile && !existing.bicepFiles?.includes(bicepFile)) (existing.bicepFiles ??= []).push(bicepFile);
      for (const source of finding.sources ?? []) if (!existing.sources?.includes(source)) (existing.sources ??= []).push(source);
      return;
    }
    this.map.set(key, {
      ...finding,
      sources: finding.sources ? [...new Set(finding.sources)] : undefined,
      folder: this.folder,
      versions: [version],
      bicepFiles: bicepFile ? [bicepFile] : undefined,
    });
  }
  list(): Finding[] {
    return [...this.map.values()].map((finding) => ({
      ...finding,
      versions: finding.versions.sort(),
      bicepFiles: finding.bicepFiles?.sort(),
    }));
  }
}

function compareResource(
  set: FindingSet,
  version: string,
  bicep: BicepResource,
  ts: ExtractedResource,
  project: string,
  bicepFile: string,
): boolean {
  const opSources = ts.operations
    .filter((operation) => ["read", "createOrUpdate", "update"].includes(operation.kind))
    .map((operation) => operation.source);
  const add = (finding: Omit<Finding, "folder" | "versions">, v: string) =>
    set.add(
      {
        ...finding,
        sources: [ts.source, ...(finding.category.startsWith("scope.") ? opSources : [])].filter((s): s is string => !!s),
      },
      v,
      bicepFile,
    );
  let exact = true;
  const type = bicep.type;
  const operations = (kind: string) => ts.operations.filter((operation) => operation.kind === kind);
  const reads = operations("read");
  const puts = operations("createOrUpdate");
  const patches = operations("update");
  const readable = scopesFor(reads, ts.provider);
  const writable = scopesFor(puts, ts.provider);
  for (const reason of [...readable.unknown, ...writable.unknown]) {
    exact = false;
    add(
      {
        category: "scope.underivable",
        severity: "major",
        type,
        project,
        detail: reason,
        recommendation:
          "Model the resource with a standard ARM parent/scope (TenantResource, SubscriptionResource, ResourceGroup, Extension.ScopeParameter) so the instance path prefix maps to a Bicep scope.",
      },
      version,
    );
  }
  const bicepReadable = normalizeScopes(bicep.readableScopes);
  const bicepWritable = normalizeScopes(bicep.writableScopes);
  const tsReadable = normalizeScopes(readable.flags);
  const tsWritable = normalizeScopes(writable.flags);
  if (bicepReadable !== tsReadable) {
    exact = false;
    add(
      {
        category: tsReadable === 0 ? "scope.readable-missing" : "scope.readable-mismatch",
        severity: tsReadable === 0 ? "major" : "minor",
        type,
        project,
        detail: `bicep readable=${scopeNames(bicepReadable)}; typespec read ops derive ${scopeNames(tsReadable)}`,
        recommendation:
          tsReadable === 0
            ? "Add (or associate) the GET operation with the resource's ArmResourceOperations interface; it is currently not recognized as the resource read."
            : "Declare the missing scoped GET operations (or the extra ones exist only in TypeSpec); align @parentResource/scope templates with the swagger paths.",
      },
      version,
    );
  }
  if (bicepWritable !== tsWritable) {
    exact = false;
    const patchFlags = normalizeScopes(scopesFor(patches, ts.provider).flags);
    const patchExplains = tsWritable === 0 && patchFlags === bicepWritable;
    add(
      {
        category: patchExplains
          ? "scope.writable-patch-only"
          : tsWritable === 0
            ? "scope.writable-missing"
            : "scope.writable-mismatch",
        severity: tsWritable === 0 && !patchExplains ? "major" : "minor",
        type,
        project,
        detail: `bicep writable=${scopeNames(bicepWritable)}; typespec PUT ops derive ${scopeNames(tsWritable)}${patchFlags ? `, PATCH derives ${scopeNames(patchFlags)}` : ""}`,
        recommendation: patchExplains
          ? "Mapping rule: writable scopes = scopes of createOrUpdate OR update (PATCH-only resources are writable in Bicep's TypeSpec generator)."
          : tsWritable === 0
            ? "The PUT for this type is not attached to the resource (custom route or wrong interface). Use ArmResourceCreateOrReplace*/ArmResourceCreateOrUpdate* in the resource's interface."
            : "Writable scopes differ; check scope-specific PUT routes that are missing from (or extra in) TypeSpec.",
      },
      version,
    );
  }
  const tsLiterals = [...new Set([...(ts.singleton ?? []), ...ts.nameLiterals])]
    .filter((value) => !value.startsWith("{"))
    .map((value) => value.toLowerCase())
    .sort();
  const bicepLiterals = bicep.nameLiterals.map((value) => value.toLowerCase()).sort();
  if (bicepLiterals.length > 0 && tsLiterals.length === 0) {
    exact = false;
    add(
      {
        category: "name.singleton-missing",
        severity: "major",
        type,
        project,
        detail: `bicep name is constrained to [${bicep.nameLiterals.join(", ")}]; typespec resource has no @singleton or literal name`,
        recommendation:
          'Use @singleton("default") (or a name union/enum with literal values) on the resource so the name can be emitted as a literal.',
      },
      version,
    );
  } else if (bicepLiterals.length > 0 && bicepLiterals.join() !== tsLiterals.join()) {
    exact = false;
    add(
      {
        category: "name.literal-mismatch",
        severity: "minor",
        type,
        project,
        detail: `bicep [${bicepLiterals.join(", ")}] vs typespec [${tsLiterals.join(", ")}]`,
        recommendation: "Align singleton key/name literals with the swagger path enum.",
      },
      version,
    );
  } else if (bicepLiterals.length === 0 && tsLiterals.length > 0 && bicep.nameIsOpenString) {
    add(
      {
        category: "name.literal-extra",
        severity: "info",
        type,
        project,
        detail: `typespec constrains name to [${tsLiterals.join(", ")}]; bicep accepts any string`,
        recommendation: "Informational: TypeSpec is stricter than the swagger; Bicep will tighten on regeneration.",
      },
      version,
    );
  }
  if (bicep.type !== ts.resourceType) {
    add(
      {
        category: "name.type-casing",
        severity: "minor",
        type,
        project,
        detail: `bicep '${bicep.type}' vs typespec '${ts.resourceType}'`,
        recommendation:
          "Mapping: Bicep keys types case-insensitively and takes casing from the swagger path; align the @key/segment casing in TypeSpec with the published path.",
      },
      version,
    );
  }
  // Bicep body = union of PUT request and GET response properties (autorest.bicep type-generator getObjectTypeProperties).
  // Bicep merges the PUT bodies of every scope the type is written at.
  const requests = bicepWritable !== 0 ? puts.map((op) => op.request).filter((request) => request !== undefined) : [];
  const put = requests.length
    ? { properties: requests.flatMap((request) => request.properties), propertiesBag: [...new Set(requests.flatMap((request) => request.propertiesBag))] }
    : undefined;
  const bicepHasBody = bicep.bodyProperties.some((property) => !envelope.has(property.name.toLowerCase()));
  if (!bicepHasBody && reads.length === 0 && !put && ts.model.properties.some((property) => !envelope.has(property.name.toLowerCase()))) {
    add(
      {
        category: "model.no-body-source",
        severity: "info",
        type,
        project,
        detail: `bicep has no body for this type; typespec has no instance GET and the PUT has no request body, but the resolved resource model is \`${ts.model.name}\``,
        recommendation:
          "Generator mapping: build the body from the PUT request and instance GET response (none here), not from the resolved resource model.",
      },
      version,
    );
    return false;
  }
  const model = {
    name: ts.model.name,
    properties: [...(put?.properties ?? []), ...ts.model.properties],
    propertiesBag: [...new Set([...(put?.propertiesBag ?? []), ...ts.model.propertiesBag])],
  };
  const tsProps = new Set(model.properties.map((property) => property.name.toLowerCase()));
  const bicepProps = new Set(bicep.bodyProperties.map((property) => property.name.toLowerCase()));
  const missing = [...bicepProps].filter((name) => !envelope.has(name) && !tsProps.has(name));
  const extra = [...tsProps].filter((name) => !envelope.has(name) && !bicepProps.has(name));
  if (missing.length || extra.length) {
    exact = false;
    add(
      {
        category: "model.top-level-properties",
        severity: "minor",
        type,
        project,
        detail: `${missing.length ? `missing in typespec: ${missing.join(", ")}` : ""}${missing.length && extra.length ? "; " : ""}${extra.length ? `extra in typespec: ${extra.join(", ")}` : ""}`,
        recommendation:
          "Check envelope templates (ManagedServiceIdentityProperty, ResourceSkuProperty, EntityTag, ExtendedLocation, kind, zones) against the swagger resource definition.",
      },
      version,
    );
  }
  const tsBag = new Set(model.propertiesBag.map((name) => name.toLowerCase()));
  const bicepBag = new Set(bicep.propertiesBag.map((name) => name.toLowerCase()));
  if (bicepBag.size > 0 || tsBag.size > 0) {
    const bagMissing = [...bicepBag].filter((name) => !tsBag.has(name));
    const bagExtra = [...tsBag].filter((name) => !bicepBag.has(name));
    if (bagMissing.length || bagExtra.length) {
      exact = false;
      add(
        {
          category: "model.properties-bag",
          severity: "minor",
          type,
          project,
          detail: `${bagMissing.length ? `missing in typespec: ${bagMissing.join(", ")}` : ""}${bagMissing.length && bagExtra.length ? "; " : ""}${bagExtra.length ? `extra in typespec: ${bagExtra.join(", ")}` : ""}`,
          recommendation:
            "Properties-bag drift usually means a versioning decorator (@added/@removed) or a polymorphic bag; verify per-version projection.",
        },
        version,
      );
    }
  }
  return exact;
}

export async function compareAll(work: string): Promise<Findings> {
  const inventory = JSON.parse(await readFile(join(work, "inventory.json"), "utf8")) as {
    folders: InventoryFolder[];
  };
  const projects: Record<string, ExtractedProject> = {};
  const loadProject = async (dir: string): Promise<ExtractedProject | undefined> => {
    if (projects[dir]) return projects[dir];
    const file = join(work, "extract", `${dir.replaceAll("/", "__")}.json`);
    if (!existsSync(file)) return undefined;
    projects[dir] = JSON.parse(await readFile(file, "utf8"));
    return projects[dir];
  };
  const folders: FolderResult[] = [];
  for (const entry of inventory.folders) {
    const set = new FindingSet(entry.bicep.folder);
    const bicepVersions = [...new Set(entry.bicep.versions.map((version) => version.apiVersion))].sort();
    const result: FolderResult = {
      folder: entry.bicep.folder,
      specService: entry.correlation.specService,
      sources: entry.correlation.sources,
      sourceCheck: entry.bicep.sourceCheck,
      indexedSource: entry.bicep.indexedSource,
      projects: [],
      coverage: "none",
      bicepVersions,
      typespecVersions: [],
      comparedVersions: [],
      typespecOnlySwaggerVersions: [],
      counts: { bicepResources: 0, comparedResources: 0, matchedResources: 0, exactResources: 0, bicepOnly: 0, typespecOnly: 0 },
      findings: [],
    };
    result.counts.bicepResources = entry.bicep.versions.reduce((sum, version) => sum + version.resources.length, 0);
    const tsByVersion = new Map<string, { project: string; resources: ExtractedResource[]; providerOps: ExtractedOperation[] }[]>();
    for (const link of entry.correlation.projects) {
      const project = await loadProject(link.dir);
      const versions = project?.versions.filter((version) => !version.error).map((version) => version.version) ?? [];
      result.projects.push({
        dir: link.dir,
        how: link.how,
        error: project ? project.error : "not extracted",
        compileErrors: project?.compilerErrors.length ?? 0,
        versions,
      });
      for (const version of project?.versions ?? []) {
        if (version.error) continue;
        const list = tsByVersion.get(version.version) ?? [];
        list.push({ project: link.dir, resources: version.resources, providerOps: version.providerOperations });
        tsByVersion.set(version.version, list);
      }
    }
    result.typespecVersions = [...tsByVersion.keys()].sort();
    result.typespecOnlySwaggerVersions = Object.entries(entry.swaggerVersions)
      .filter(([, info]) => info.typespec)
      .map(([version]) => version)
      .sort();
    if (bicepVersions.length === 0) {
      // log.out only: Bicep generated no types from this readme, so there is nothing to compare.
      result.coverage = "none";
      result.empty = true;
      folders.push(result);
      continue;
    }
    if (entry.correlation.projects.length === 0) {
      result.coverage = "none";
      set.add(
        {
          category: "coverage.no-typespec",
          severity: "blocker",
          detail: `no ARM TypeSpec project correlates to ${entry.correlation.sources.join(", ") || "(no log.out sources)"}`,
          recommendation: "Convert the swagger to TypeSpec (tsp-client convert) before Bicep can consume TypeSpec metadata.",
        },
        "*",
      );
      result.findings = set.list();
      folders.push(result);
      continue;
    }
    const dropped = new Map<string, { verb: string; path: string; name: string; interface?: string; source?: string; project: string }>();
    const notRecognized = new Set<string>();
    const allOps: OpRef[] = [];
    for (const link of entry.correlation.projects) {
      const project = projects[link.dir];
      if (!project || project.error) continue;
      const resolved = new Map<string, string>();
      for (const version of project.versions) {
        for (const resource of version.resources)
          for (const op of resource.operations) resolved.set(opKey(op.verb, op.path), `resource:${resource.resourceType}`);
        for (const op of version.providerOperations)
          if (!resolved.has(opKey(op.verb, op.path))) resolved.set(opKey(op.verb, op.path), "provider");
      }
      for (const op of project.httpOperations ?? []) {
        const key = opKey(op.verb, op.path);
        allOps.push({ ...op, project: link.dir, resolvedAs: resolved.get(key) ?? "dropped", instance: isInstancePath(op.path) });
        if (resolved.has(key) || dropped.has(key)) continue;
        dropped.set(key, { ...op, project: link.dir });
      }
    }
    if (tsByVersion.size === 0) {
      result.coverage = "extract-failed";
      for (const project of result.projects) {
        set.add(
          {
            category: "coverage.extract-failed",
            severity: "blocker",
            project: project.dir,
            detail: `${project.dir}: ${project.error ?? "no versions"}`,
            recommendation: "Fix compile errors or the extraction failure so resolveArmResources can run.",
          },
          "*",
        );
      }
      result.findings = set.list();
      folders.push(result);
      continue;
    }
    const missingVersions = bicepVersions.filter((version) => !tsByVersion.has(version));
    result.comparedVersions = bicepVersions.filter((version) => tsByVersion.has(version));
    if (missingVersions.length > 0) {
      set.add(
        {
          category: "coverage.missing-versions",
          severity: "info",
          detail: `${missingVersions.length}/${bicepVersions.length} bicep api-versions have no TypeSpec version: ${missingVersions.join(", ")}`,
          recommendation:
            "Older swagger-only versions stay on the autorest path; Bicep could consume TypeSpec for the versions it declares (hybrid generation).",
        },
        "*",
      );
    }
    let resourceGap = false;
    for (const version of result.comparedVersions) {
      const tsEntries = tsByVersion.get(version)!;
      const tsResources = new Map<string, { resource: ExtractedResource; project: string }>();
      const pathTypes = new Map<string, string>();
      for (const tsEntry of tsEntries) {
        for (const resource of tsEntry.resources) {
          // Bicep generates only from operations, so an operation-less entry is never compared or merged.
          if (resource.operations.length === 0) continue;
          const existing = tsResources.get(resource.resourceType.toLowerCase());
          if (existing) {
            // Same type at several scopes (e.g. subscription and resource group), or several singletons
            // sharing a type (e.g. portalsettings/signin|signup|delegation), is one Bicep resource.
            const a = existing.resource;
            const byName = new Map([...a.model.properties, ...resource.model.properties].map((p) => [p.name.toLowerCase(), p]));
            existing.resource = {
              ...a,
              operations: [...a.operations, ...resource.operations],
              singleton: a.singleton || resource.singleton ? [...new Set([...(a.singleton ?? []), ...(resource.singleton ?? [])])] : undefined,
              nameLiterals: [...new Set([...a.nameLiterals, ...resource.nameLiterals])],
              model:
                a.model.name === resource.model.name
                  ? a.model
                  : { ...a.model, properties: [...byName.values()], propertiesBag: [...new Set([...a.model.propertiesBag, ...resource.model.propertiesBag])] },
            };
          } else {
            tsResources.set(resource.resourceType.toLowerCase(), { resource, project: tsEntry.project });
          }
          for (const operation of resource.operations) {
            const t = pathToType(operation.path);
            if (t && !pathTypes.has(t.toLowerCase())) pathTypes.set(t.toLowerCase(), `${operation.kind} ${operation.verb.toUpperCase()} ${operation.name} on ${resource.resourceType}`);
          }
        }
        for (const operation of tsEntry.providerOps) {
          const t = pathToType(operation.path);
          if (t && !pathTypes.has(t.toLowerCase())) pathTypes.set(t.toLowerCase(), `provider operation ${operation.verb.toUpperCase()} ${operation.name}`);
        }
      }
      for (const operation of dropped.values()) {
        const t = pathToType(operation.path);
        if (t && !pathTypes.has(t.toLowerCase())) pathTypes.set(t.toLowerCase(), `operation ${operation.verb.toUpperCase()} ${operation.name} dropped by resolveArmResources`);
      }
      const bicepResources = entry.bicep.versions
        .filter((bicepVersion) => bicepVersion.apiVersion === version)
        .flatMap((bicepVersion) => bicepVersion.resources.map((resource) => ({ ...resource, file: bicepVersion.file })));
      const bicepTypes = new Set(bicepResources.map((resource) => resource.type.toLowerCase()));
      for (const bicep of bicepResources) {
        result.counts.comparedResources++;
        const match = tsResources.get(bicep.type.toLowerCase());
        if (!match) {
          resourceGap = true;
          result.counts.bicepOnly++;
          const seenAs = pathTypes.get(bicep.type.toLowerCase());
          const ops = allOps.filter((op) => pathToType(op.path)?.toLowerCase() === bicep.type.toLowerCase());
          set.add(
            {
              category: seenAs ? "resource.not-recognized" : "resource.missing-in-typespec",
              severity: "blocker",
              type: bicep.type,
              detail: seenAs
                ? "bicep resource has operations on its path in TypeSpec but resolveArmResources does not return it as a resource"
                : "bicep resource has no corresponding TypeSpec resource or operation path",
              recommendation: "",
              ops,
              sources: ops.map((op) => op.source).filter((s): s is string => !!s),
            },
            version,
            bicep.file,
          );
          if (seenAs) notRecognized.add(bicep.type.toLowerCase());
          continue;
        }
        result.counts.matchedResources++;
        if (compareResource(set, version, bicep, match.resource, match.project, bicep.file)) result.counts.exactResources++;
      }
      for (const [key, { resource, project }] of tsResources) {
        if (bicepTypes.has(key)) continue;
        result.counts.typespecOnly++;
        const kinds = new Set(resource.operations.map((operation) => operation.kind));
        const hasLifecycle = ["read", "createOrUpdate", "update", "delete"].some((kind) => kinds.has(kind));
        const parameterized =
          resource.types.length === 0 || !resource.resourceType.includes(".") || resource.types.some((segment) => segment.includes("{"));
        const category = parameterized
          ? "resource.extra-parameterized"
          : !kinds.has("read") && !kinds.has("createOrUpdate")
            ? hasLifecycle
              ? "resource.extra-no-get-put"
              : "resource.extra-no-lifecycle"
            : !kinds.has("createOrUpdate")
              ? "resource.extra-read-only"
              : "resource.extra-unexplained";
        set.add(
          {
            category,
            severity: category === "resource.extra-unexplained" ? "major" : category === "resource.extra-read-only" ? "minor" : "info",
            type: resource.resourceType,
            project,
            detail: `typespec-only resource (${resource.kind}; ops: ${[...kinds].join(",") || "none"})`,
            sources: resource.source ? [resource.source] : undefined,
            recommendation:
              category === "resource.extra-parameterized"
                ? "Filter: Bicep expands parameterized type segments to literal values and skips by-id paths with no literal type; expand enum values or exclude."
                : category === "resource.extra-read-only"
                  ? "Filter: Bicep emits a GET-only type only when the GET response schema is an ARM resource (x-ms-azure-resource). Operation-status / utility GETs modeled as resources should be excluded (or remodeled as non-resource operations)."
                : category === "resource.extra-unexplained"
                  ? "Resource has GET or PUT but Bicep doesn't emit it; check readme tag / bicep exclusions, or a type key mismatch."
                  : "Filter rule: emit a Bicep resource only when it has a lifecycle GET or PUT (resolveArmResources creates synthetic resources from list/action paths).",
          },
          version,
        );
      }
      // Resource functions
      const bicepFunctions = entry.bicep.versions
        .filter((bicepVersion) => bicepVersion.apiVersion === version)
        .flatMap((bicepVersion) => bicepVersion.functions.map((fn) => ({ ...fn, file: bicepVersion.file })));
      const tsFunctionNames = new Set<string>();
      for (const tsEntry of tsEntries) {
        for (const resource of tsEntry.resources) {
          for (const operation of resource.operations) {
            if (operation.verb.toLowerCase() === "post") tsFunctionNames.add(`${resource.resourceType.toLowerCase()}|${lastSegment(operation.path)}`);
          }
        }
        for (const operation of tsEntry.providerOps) {
          if (operation.verb.toLowerCase() !== "post") continue;
          const t = pathToType(operation.path.split("/").slice(0, -1).join("/"));
          tsFunctionNames.add(`${(t ?? "").toLowerCase()}|${lastSegment(operation.path)}`);
          tsFunctionNames.add(`*|${lastSegment(operation.path)}`);
        }
      }
      for (const fn of bicepFunctions) {
        const key = `${fn.resourceType.toLowerCase()}|${fn.name.toLowerCase()}`;
        if (!tsFunctionNames.has(key) && !tsFunctionNames.has(`*|${fn.name.toLowerCase()}`)) {
          const ops = allOps.filter(
            (op) =>
              op.verb.toLowerCase() === "post" &&
              lastSegment(op.path) === fn.name.toLowerCase() &&
              functionOwner(op.path)?.toLowerCase() === fn.resourceType.toLowerCase(),
          );
          const owners = [...new Set(ops.map((op) => op.resolvedAs))];
          const how = owners
            .map((o) => (o === "dropped" ? "dropped by resolveArmResources" : o === "provider" ? "a provider operation" : `an action on \`${o?.slice(9)}\``))
            .join(" / ");
          set.add(
            {
              category: "function.missing",
              severity: "minor",
              type: fn.resourceType,
              detail: ops.length
                ? `Bicep function \`${fn.name}\` on \`${fn.resourceType}\`: the POST exists in TypeSpec but is ${how}.`
                : `Bicep function \`${fn.name}\` on \`${fn.resourceType}\`: TypeSpec has no POST \`${fn.name}\` under that resource path.`,
              recommendation: "",
              ops,
              sources: ops.map((op) => op.source).filter((s): s is string => !!s),
            },
            version,
            fn.file,
          );
        }
      }
    }
    const droppedGroups = new Map<string, { category: string; type?: string; project: string; ops: OpRef[] }>();
    for (const op of dropped.values()) {
      const type = pathToType(op.path);
      if (type && notRecognized.has(type.toLowerCase())) continue; // covered by resource.not-recognized
      const category = op.interface ? "operation.unassociated" : "library.operation-dropped";
      const groupKey = `${category}|${(type ?? op.path).toLowerCase()}`;
      const group = droppedGroups.get(groupKey) ?? { category, type, project: op.project, ops: [] };
      group.ops.push({ ...op, resolvedAs: "dropped", instance: isInstancePath(op.path) });
      droppedGroups.set(groupKey, group);
    }
    for (const group of droppedGroups.values()) {
      const unassociated = group.category === "operation.unassociated";
      set.add(
        {
          category: group.category,
          severity: "major",
          project: group.project,
          type: group.type,
          detail: `${group.ops.length} operation(s) not returned by resolveArmResources: ${group.ops.map((op) => `${op.verb.toUpperCase()} ${op.interface ? `${op.interface}.` : ""}${op.name}`).join(", ")}`,
          ops: group.ops,
          sources: group.ops.map((op) => op.source).filter((s): s is string => !!s),
          recommendation: unassociated
            ? "Interface operations whose path matches no resolved resource and that are not surfaced as provider operations. Typical causes: resource model extends a custom base (not TrackedResource/ProxyResource/ExtensionResource), or the op uses custom routes instead of ArmResource* templates."
            : "typespec-azure: include operations declared outside interfaces in providerOperations (getResourceOperation requires operation.interface). Spec workaround: move the op into an interface.",
        },
        "*",
      );
    }
    result.coverage = missingVersions.length > 0 ? "partial-version" : resourceGap ? "partial-resource" : "complete";
    if (result.coverage === "partial-version" && resourceGap) result.coverage = "partial-resource";
    result.findings = set.list();
    folders.push(result);
  }
  return { folders, projects };
}
