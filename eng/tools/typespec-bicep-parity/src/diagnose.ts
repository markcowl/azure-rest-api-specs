/**
 * Evidence-based verdicts: for each work-list issue, decide whether the cause is the TypeSpec encoding,
 * a resolveArmResources (library) bug, a wire-API change, an API that is not in TypeSpec, or a Bicep mapping,
 * using the ARM decorators on each HTTP operation, resource registration, PORO lint findings and the
 * swagger that TypeSpec generates for each api-version.
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { functionOwner, isInstancePath, opKey, pathToType, type Findings } from "./compare.ts";
import type { ExtractedHttpOperation, ExtractedProject } from "./extract-worker.ts";
import type { Issue, Worklist } from "./worklist.ts";

/**
 * encoding: API-neutral TypeSpec encoding change. breaking: the fix changes the wire API (needs breaking-change approval).
 * library-bug: TypeSpec is correctly encoded but resolveArmResources returns the wrong data. design: needs a library/emitter design decision.
 * bicep-discussion: needs agreement with the Bicep team. emitter: Bicep emitter mapping; metadata is sufficient.
 * not-in-typespec: the API is not described in TypeSpec. research: evidence is inconclusive. no-work: nothing to change.
 */
export type Verdict = "encoding" | "breaking" | "library-bug" | "design" | "bicep-discussion" | "emitter" | "not-in-typespec" | "research" | "no-work";
export const verdicts: Verdict[] = ["encoding", "breaking", "library-bug", "design", "bicep-discussion", "emitter", "not-in-typespec", "research", "no-work"];
export const verdictTitles: Record<Verdict, string> = {
  encoding: "TypeSpec encoding (API-neutral)",
  breaking: "Wire-API change (needs breaking-change approval)",
  "library-bug": "resolveArmResources bug (correct encoding)",
  design: "Library / emitter design needed",
  "bicep-discussion": "Discuss with the Bicep team",
  emitter: "Bicep emitter mapping (metadata sufficient)",
  "not-in-typespec": "API not in TypeSpec",
  research: "Needs further research",
  "no-work": "No work",
};

/** Items that cannot be fixed without consulting someone outside the spec PR. */
export type Consult = "breaking-change" | "library" | "service-team";
export const consultTitles: Record<Consult, string> = {
  "breaking-change": "Breaking wire-API changes (need breaking-change approval)",
  library: "Library fixes (typespec-azure-resource-manager)",
  "service-team": "Resources not in TypeSpec (service team; likely next api-version)",
};

/**
 * Encoding causes, each tied to the provider-or-resource-operation (PORO) category or tracking issue that targets it.
 * `rule` names the lint rule that does or would catch it.
 */
export type Cause =
  | "no-operation-decorator"
  | "unregistered-resource"
  | "verb-decorator-mismatch"
  | "provider-or-collection-action"
  | "interface-not-arm"
  | "not-in-interface"
  | "wrong-resource"
  | "intermediate-not-resource"
  | "version-encoding"
  | "name-constraint"
  | "missing-singleton-name"
  | "registration";
export const causeInfo: Record<Cause, { title: string; rule: string }> = {
  "no-operation-decorator": { title: "Operation has no ARM operation decorator", rule: "PORO `no-operation-decorator` (#5842)" },
  "unregistered-resource": { title: "Operation's resource model is not a registered ARM resource", rule: "PORO `unregistered-resource` (#5842)" },
  "verb-decorator-mismatch": { title: "ARM operation decorator does not match the HTTP verb", rule: "operation-verb-agreement (#5843)" },
  "provider-or-collection-action": { title: "Resource-instance action declared as a provider or collection action", rule: "PORO `wrong-operation-decorator` (#5842)" },
  "interface-not-arm": { title: "ARM operation in an interface without `@armResourceOperations`", rule: "`arm-resource-interface-requires-decorator` (exists; suppressed in these specs)" },
  "not-in-interface": { title: "ARM operation declared at namespace scope, outside any interface", rule: "`use-interface` (exists; suppressed in these specs)" },
  "wrong-resource": { title: "Operation attached to a resource whose instance path does not prefix the operation path", rule: "PORO `wrong-resource` (#5842, #6198)" },
  "intermediate-not-resource": { title: "Action path has resource segments between the decorated resource and the action", rule: "proposed: action-path-matches-resource" },
  "version-encoding": { title: "Versioning decorators do not match the generated swagger", rule: "—" },
  "name-constraint": { title: "Resource name constraint is not in the wire API", rule: "—" },
  "missing-singleton-name": { title: "Fixed resource names are in the wire API but not modeled as singleton/literal names", rule: "proposed: enum-name-parameter-is-singleton" },
  registration: { title: "Resource registration (see the fix type)", rule: "PORO `unregistered-resource` (#5842)" },
};

export interface Diagnosis {
  verdict: Verdict;
  reason: string;
  evidence: string[];
  consult?: Consult;
  cause?: Cause;
  /** Tracking issue for library bugs / design / Bicep discussions. */
  tracking?: string;
}

export interface DiagnoseOptions {
  specs: string;
  /** Tracking-issue URLs by fix type (filed issues). */
  tracking?: Record<string, string>;
}

const ISSUES = "https://github.com/Azure/typespec-azure/issues";
export const defaultTracking: Record<string, string> = {
  "library-namespace-drop": `${ISSUES}/6313`,
  "action-only-resource": `${ISSUES}/6315`,
  "function-versioning": `${ISSUES}/6316`,
  "parameterized-type": `${ISSUES}/6317`,
  "generator-stricter-name": `${ISSUES}/6318`,
  emitter: `${ISSUES}/6327`,
  "api-mismatch": `${ISSUES}/6328`,
};

/** Short titles of the tracking issues, for burndown tables. */
export const trackingTitles: Record<string, string> = {
  [`${ISSUES}/6313`]: "Resources whose model is in a library namespace are dropped by versioned resolveArmResources",
  [`${ISSUES}/6315`]: "Actions on a registered resource with no read operation are dropped",
  [`${ISSUES}/6316`]: "Versioned projection drops an action present in the generated swagger",
  [`${ISSUES}/6317`]: "Design: resource type segment that is an enum-valued path parameter",
  [`${ISSUES}/6318`]: "Discuss: TypeSpec resource names stricter than Bicep's",
  [`${ISSUES}/6327`]: "Emitter mapping and filter rules for generating Bicep types from resolveArmResources",
  [`${ISSUES}/6328`]: "Investigate remaining TypeSpec vs. Bicep API mismatches",
};

interface Swagger {
  paths: Map<string, { verb: string; path: string; params: any[] }>;
  definitions: Record<string, any>;
  parameters: Record<string, any>;
}

class SwaggerIndex {
  private cache = new Map<string, Swagger | undefined>();
  private specs: string;
  constructor(specs: string) {
    this.specs = specs;
  }

  get(project: string, version: string): Swagger | undefined {
    const key = `${project}|${version}`;
    if (this.cache.has(key)) return this.cache.get(key);
    let result: Swagger | undefined;
    for (const status of ["stable", "preview"]) {
      const dir = join(this.specs, project, status, version);
      if (!existsSync(dir)) continue;
      result ??= { paths: new Map(), definitions: {}, parameters: {} };
      for (const file of readdirSync(dir).filter((f) => f.endsWith(".json"))) {
        const doc = JSON.parse(readFileSync(join(dir, file), "utf8"));
        Object.assign(result.definitions, doc.definitions ?? {});
        Object.assign(result.parameters, doc.parameters ?? {});
        for (const [path, item] of Object.entries<any>({ ...(doc.paths ?? {}), ...(doc["x-ms-paths"] ?? {}) }))
          for (const verb of ["get", "put", "patch", "delete", "post", "head"])
            if (item[verb]) result.paths.set(opKey(verb, path.split("?")[0]), { verb, path, params: [...(item.parameters ?? []), ...(item[verb].parameters ?? [])] });
      }
    }
    this.cache.set(key, result);
    return result;
  }

  has(project: string, version: string, verb: string, path: string): boolean | undefined {
    const doc = this.get(project, version);
    return doc ? doc.paths.has(opKey(verb, path)) : undefined;
  }

  /** Enum values of the last path parameter of an operation, or [] when it is a plain string. */
  nameEnum(project: string, version: string, verb: string, path: string): string[] | undefined {
    const doc = this.get(project, version);
    const op = doc?.paths.get(opKey(verb, path));
    if (!doc || !op) return undefined;
    const last = /\{([^}]+)\}$/.exec(op.path)?.[1];
    if (!last) return [];
    const resolve = (p: any) => (p?.$ref ? doc.parameters[p.$ref.split("/").at(-1)] ?? {} : p);
    const param = op.params.map(resolve).find((p) => p?.in === "path" && p?.name === last);
    return (param?.enum ?? []).map(String);
  }

  /** Paths (in this version) whose last segment is the given literal under the same parent. */
  hasLiteral(project: string, version: string, instancePath: string, literal: string): boolean | undefined {
    const doc = this.get(project, version);
    if (!doc) return undefined;
    const parent = instancePath.replace(/\/[^/]+$/, "");
    return doc.paths.has(opKey("get", `${parent}/${literal}`)) || doc.paths.has(opKey("put", `${parent}/${literal}`));
  }
}

export type OpVerdict = { kind: "encoding"; cause: Cause; detail: string } | { kind: "missing"; detail: string } | { kind: "correct"; detail: string; actionOnly?: boolean };

const decoratorVerbs: Record<string, string[]> = {
  armResourceRead: ["get"],
  armResourceCreateOrUpdate: ["put"],
  armResourceUpdate: ["patch"],
  armResourceDelete: ["delete"],
  armResourceList: ["get"],
  armResourceAction: ["post"],
  armResourceCollectionAction: ["post"],
  armProviderAction: ["post", "get"],
};

export const short = (name?: string) => name?.replace(/<[\s\S]*$/, "").split(".").at(-1);

export function lookupHttp(project: ExtractedProject | undefined, verb: string, path: string): ExtractedHttpOperation | undefined {
  const key = opKey(verb, path);
  return project?.httpOperations?.find((op) => opKey(op.verb, op.path) === key);
}

/** Resource type each (verb, path) resolves to, in any version, and the instance path of each registered model. */
export function resolverIndex(project: ExtractedProject | undefined) {
  const byOp = new Map<string, string>();
  const instanceByModel = new Map<string, string[]>();
  for (const version of project?.versions ?? [])
    for (const resource of version.resources) {
      const model = short(resource.model?.name) ?? "";
      if (!instanceByModel.get(model)?.includes(resource.instancePath)) instanceByModel.set(model, [...(instanceByModel.get(model) ?? []), resource.instancePath]);
      for (const op of resource.operations) byOp.set(opKey(op.verb, op.path), resource.resourceType);
    }
  return { byOp, instanceByModel };
}

/**
 * Diagnose one HTTP operation that should produce `expectedType` (a resource for GET/PUT, the function owner for POST).
 * Order matters: the first encoding defect found is the one the spec author fixes first.
 */
export function diagnoseOp(project: ExtractedProject | undefined, verb: string, path: string, expectedType: string | undefined, lintCategories: string[]): OpVerdict {
  const http = lookupHttp(project, verb, path);
  const label = `${verb.toUpperCase()} \`${path.replace(/^.*\/providers\//, "")}\``;
  if (!http) return { kind: "missing", detail: `${label} is not declared in TypeSpec.` };
  const { byOp, instanceByModel } = resolverIndex(project);
  const resolved = byOp.get(opKey(verb, path));
  // @armOperationRoute only sets the route; it does not make the operation an ARM resource/provider operation.
  const decorators = (http.armDecorators ?? []).filter((d) => d !== "armOperationRoute");
  const registered = new Set((project?.registeredModels ?? []).map(short));
  const lower = verb.toLowerCase();
  if (lintCategories.includes("no-operation-decorator") || !decorators.length)
    return { kind: "encoding", cause: "no-operation-decorator", detail: `${label} (\`${http.name}\`) has no ARM operation decorator${http.armDecorators?.includes("armOperationRoute") ? " (only `@armOperationRoute`)" : ""}${http.armInterface ? " although its interface is `@armResourceOperations`" : ""}.` };
  const mismatch = decorators.find((d) => decoratorVerbs[d] && !decoratorVerbs[d].includes(lower));
  if (mismatch) return { kind: "encoding", cause: "verb-decorator-mismatch", detail: `${label} is decorated \`@${mismatch}\`, which does not match the ${verb.toUpperCase()} verb.` };
  if (lower === "post" && isInstancePath(path.replace(/\/[^/]+$/, "")) && decorators.some((d) => d === "armProviderAction" || d === "armResourceCollectionAction"))
    return { kind: "encoding", cause: "provider-or-collection-action", detail: `${label} acts on a resource instance but is declared with \`@${decorators.join(", @")}\`; Bicep expects a resource action on \`${expectedType}\`.` };
  if (lintCategories.includes("unregistered-resource") || (http.armResource && !registered.has(short(http.armResource))))
    return { kind: "encoding", cause: "unregistered-resource", detail: `${label} names \`${short(http.armResource) ?? "its response model"}\` as its resource, which is not a registered ARM resource in this project.` };
  const modelPaths = http.armResource ? instanceByModel.get(short(http.armResource) ?? "") ?? [] : [];
  if (modelPaths.length) {
    const base = lower === "post" ? path.replace(/\/[^/]+$/, "") : path;
    // A parameter segment in the model's path matches any route segment (singletons use literal names).
    const segs = (p: string) => p.split("/").filter(Boolean).map((s) => (/^\{.*\}$/.test(s) ? "{}" : s.toLowerCase()));
    const matches = (route: string[], model: string[]) => model.length <= route.length && model.every((s, i) => s === "{}" || route[i] === "{}" || s === route[i]);
    const route = segs(base);
    const exact = modelPaths.some((m) => segs(m).length === route.length && matches(route, segs(m)));
    const prefixes = modelPaths.filter((m) => segs(m).length < route.length && matches(route, segs(m)));
    const modelPath = prefixes.sort((a, b) => segs(b).length - segs(a).length)[0] ?? modelPaths[0];
    if (!exact) {
      const prefix = prefixes.length > 0;
      return prefix
        ? { kind: "encoding", cause: "intermediate-not-resource", detail: `${label} is ${lower === "post" ? "an action on" : "attached to"} \`${short(http.armResource)}\` (\`${modelPath.replace(/^.*\/providers\//, "")}\`), but the ${lower === "post" ? "action " : ""}path has extra segments \`/${base.split("/").filter(Boolean).slice(segs(modelPath).length).join("/")}\` that are not modeled as a resource.` }
        : { kind: "encoding", cause: "wrong-resource", detail: `${label} is attached to \`${short(http.armResource)}\`, whose instance path${modelPaths.length > 1 ? "s" : ""} ${modelPaths.map((m) => `\`${m.replace(/^.*\/providers\//, "")}\``).join(", ")} ${modelPaths.length > 1 ? "do" : "does"} not match or prefix the operation path.` };
    }
  }
  if (lintCategories.includes("wrong-resource")) return { kind: "encoding", cause: "wrong-resource", detail: `${label} is flagged by PORO as attached to the wrong resource.` };
  if (resolved && expectedType && resolved.toLowerCase() !== expectedType.toLowerCase())
    return { kind: "encoding", cause: "wrong-resource", detail: `${label} resolves to \`${resolved}\`, not \`${expectedType}\`.` };
  if (!http.interface && !resolved)
    return { kind: "encoding", cause: "not-in-interface", detail: `${label} is declared at namespace scope (no interface; \`use-interface\` suppressed), and resolveArmResources drops it. Interface-declared provider actions in the same spec are returned.` };
  if (!http.armInterface && !resolved)
    return { kind: "encoding", cause: "interface-not-arm", detail: `${label} is decorated \`@${decorators.join(", @")}\` on a registered resource, but interface \`${http.interface ?? "?"}\` has no \`@armResourceOperations\`, and resolveArmResources drops it.` };
  const hasRead = (project?.httpOperations ?? []).some((op) => op.verb.toLowerCase() === "get" && short(op.armResource) === short(http.armResource) && (op.armDecorators ?? []).includes("armResourceRead"));
  if (!resolved && http.armResource && !hasRead)
    return {
      kind: "correct",
      actionOnly: true,
      detail: `${label} is a correctly decorated action on registered resource \`${short(http.armResource)}\`, which has no read operation in this project; resolveArmResources drops the resource and its actions.`,
    };
  return {
    kind: "correct",
    detail: `${label} is decorated \`@${decorators.join(", @")}\` on registered resource \`${short(http.armResource) ?? "?"}\`${http.armInterface ? " in an `@armResourceOperations` interface" : ""}, yet resolveArmResources ${resolved ? `returns it on \`${resolved}\`` : "drops it"}.`,
  };
}

let actionOnlyTracking: string | undefined;

function fromOps(issue: Issue, results: OpVerdict[], what: string): Diagnosis {
  const evidence = results.map((r) => r.detail);
  const encoding = results.find((r): r is Extract<OpVerdict, { kind: "encoding" }> => r.kind === "encoding");
  if (encoding) return { verdict: "encoding", cause: encoding.cause, reason: causeInfo[encoding.cause].title, evidence };
  if (!results.length || results.every((r) => r.kind === "missing"))
    return { verdict: "not-in-typespec", reason: `No TypeSpec operation for the ${what}.`, evidence: evidence.length ? evidence : [`No TypeSpec operation found for \`${issue.bicepType}\`.`] };
  if (results.some((r) => r.kind === "correct" && r.actionOnly))
    return { verdict: "library-bug", consult: "library", tracking: actionOnlyTracking, reason: "Correctly encoded actions on a registered resource with no read operation in the project are dropped by resolveArmResources.", evidence };
  if (results.some((r) => r.kind === "correct"))
    return { verdict: "library-bug", consult: "library", reason: "Correctly encoded, but resolveArmResources does not return it as Bicep expects.", evidence };
  return { verdict: "research", reason: "Inconclusive.", evidence };
}

export function diagnose(worklist: Worklist, findings: Findings, options: DiagnoseOptions): void {
  const swagger = new SwaggerIndex(options.specs);
  const tracking = { ...defaultTracking, ...(options.tracking ?? {}) };
  actionOnlyTracking = tracking["action-only-resource"];
  const namespaceDropSpecs = new Set(worklist.issues.filter((i) => i.fixType === "library-namespace-drop").map((i) => i.spec));
  const lintFor = (issue: Issue, verb: string, path: string) =>
    issue.lint.filter((l) => l.exact && opKey(l.verb, l.path) === opKey(verb, path)).map((l) => l.category);

  for (const issue of worklist.issues) {
    const project = findings.projects[issue.spec];
    const httpForType = (verbs: string[]) =>
      (project?.httpOperations ?? []).filter((op) => verbs.includes(op.verb.toLowerCase()) && isInstancePath(op.path) && pathToType(op.path)?.toLowerCase() === issue.bicepType?.toLowerCase());
    const d = ((): Diagnosis => {
      switch (issue.fixType) {
        case "register-resource":
        case "wrong-model":
        case "wrong-resource-type":
        case "versioning":
          return { verdict: "encoding", cause: "registration", reason: "API-neutral resource registration / model association (see the fix).", evidence: [issue.problem] };
        case "fixed-by-registration":
          return { verdict: "no-work", reason: "Fixed by the resource's register-resource issue.", evidence: [issue.fix] };
        case "library-namespace-drop":
          return {
            verdict: "library-bug",
            consult: "library",
            tracking: tracking[issue.fixType],
            reason: "resolveArmResources drops resources whose model is in a library namespace when called per service version; an extra call on that namespace (or moving the model) works around it.",
            evidence: [issue.problem],
          };
        case "list-function": {
          const results = issue.ops.filter((op) => op.verb.toLowerCase() === "post").map((op) => diagnoseOp(project, op.verb, op.path, functionOwner(op.path), lintFor(issue, op.verb, op.path)));
          return fromOps(issue, results, "list* function");
        }
        case "generator-function-owner": {
          const results = issue.ops.map((op) => diagnoseOp(project, op.verb, op.path, functionOwner(op.path), lintFor(issue, op.verb, op.path)));
          const enc = results.find((r) => r.kind === "encoding");
          return {
            verdict: "encoding",
            cause: enc?.kind === "encoding" ? enc.cause : "intermediate-not-resource",
            reason: "The action is attached to an ancestor resource; Bicep attaches it to the type parsed from the action path, which TypeSpec does not model as a resource.",
            evidence: results.map((r) => r.detail),
          };
        }
        case "scope": {
          const writable = issue.category.startsWith("scope.writable");
          const ops = httpForType(writable ? ["put"] : ["get"]);
          if (!ops.length) return { verdict: "not-in-typespec", consult: "service-team", reason: `TypeSpec has no ${writable ? "PUT" : "GET"} on \`${issue.bicepType}\`.`, evidence: [issue.problem] };
          const d = fromOps(issue, ops.map((op) => diagnoseOp(project, op.verb, op.path, issue.bicepType, lintFor(issue, op.verb, op.path))), `${writable ? "PUT" : "GET"} on \`${issue.bicepType}\``);
          if (d.verdict === "library-bug" && !writable)
            return { ...d, verdict: "research", consult: undefined, reason: "TypeSpec reads at a scope Bicep does not expose; check how the Bicep generator derives readable scopes." };
          return d;
        }
        case "generator-filter-unclear": {
          const ops = httpForType(["put", "get"]);
          if (!ops.length) return { verdict: "research", reason: "No instance GET/PUT on the type in TypeSpec.", evidence: [issue.problem] };
          const results = ops.map((op) => diagnoseOp(project, op.verb, op.path, issue.bicepType, lintFor(issue, op.verb, op.path)));
          const enc = results.find((r) => r.kind === "encoding");
          if (enc && enc.kind === "encoding") return { verdict: "encoding", cause: enc.cause, reason: causeInfo[enc.cause].title, evidence: results.map((r) => r.detail) };
          return { verdict: "research", reason: "Operations are correctly decorated on a registered resource; why Bicep omits this type needs research.", evidence: results.map((r) => r.detail) };
        }
        case "resource-name":
          return diagnoseName(issue, project, swagger);
        case "properties":
        case "generator-body-source":
          return diagnoseProperties(issue, project, swagger);
        case "function-versioning": {
          const evidence: string[] = [];
          let inSwagger = false;
          for (const op of issue.ops)
            for (const version of issue.versions) {
              const has = swagger.has(issue.spec, version, op.verb, op.path);
              evidence.push(`Generated swagger ${version}: ${op.verb.toUpperCase()} \`${op.path.replace(/^.*\/providers\//, "")}\` ${has === undefined ? "— no generated swagger" : has ? "present" : "absent"}.`);
              inSwagger ||= !!has;
            }
          return inSwagger
            ? { verdict: "library-bug", consult: "library", tracking: tracking[issue.fixType], reason: "The generated swagger for the version has the action, but the versioned resolveArmResources projection does not.", evidence }
            : { verdict: "breaking", consult: "breaking-change", cause: "version-encoding", reason: "The action is not in this version's TypeSpec (or swagger); adding it changes the version's API.", evidence };
        }
        case "parameterized-type":
          return { verdict: "design", consult: "library", tracking: tracking[issue.fixType], reason: "Resource type segment is an enum-valued path parameter; Bicep expands one type per enum value.", evidence: [issue.problem] };
        case "generator-stricter-name":
          return { verdict: "bicep-discussion", tracking: tracking[issue.fixType], reason: "TypeSpec constrains the name to literal values; Bicep accepts any string.", evidence: [issue.problem] };
        case "add-resource":
          return { verdict: "not-in-typespec", consult: "service-team", reason: "The resource is only in hand-written swagger.", evidence: [issue.problem] };
        case "swagger-fallback":
        case "no-typespec":
        case "version-not-in-typespec":
        case "version-not-in-owning-project":
        case "handwritten-swagger":
          return { verdict: "not-in-typespec", reason: "Not described by TypeSpec.", evidence: [issue.problem] };
        case "no-bicep-impact":
        case "library-phantom-resource":
          return { verdict: "no-work", reason: "No Bicep impact.", evidence: [issue.problem] };
        case "investigate":
          return { verdict: "research", reason: "Source not found.", evidence: [issue.problem] };
        default:
          return { verdict: "emitter", reason: "Bicep emitter mapping or filter rule; the metadata is sufficient.", evidence: [issue.problem] };
      }
    })();
    if (d.verdict === "library-bug" && !d.tracking && namespaceDropSpecs.has(issue.spec))
      Object.assign(d, { tracking: tracking["library-namespace-drop"], reason: "Dropped with its resource model, which is in a library namespace (same root cause as the namespace-drop issue)." });
    // Suspected library bugs without a minimal repro are tracked by the API-mismatch investigation until they get their own issue.
    if (d.verdict === "library-bug" && !d.tracking) d.tracking = tracking["api-mismatch"];
    issue.diagnosis = d;
  }
}

function diagnoseName(issue: Issue, project: ExtractedProject | undefined, swagger: SwaggerIndex): Diagnosis {
  const bicepNames = /bicep (?:name is constrained to )?\[([^\]]*)\]/.exec(issue.problem)?.[1].split(/,\s*/).filter(Boolean) ?? [];
  const tsNames = /typespec \[([^\]]*)\]/.exec(issue.problem)?.[1].split(/,\s*/).filter(Boolean) ?? [];
  const instances = (project?.httpOperations ?? []).filter(
    (op) => ["get", "put"].includes(op.verb.toLowerCase()) && isInstancePath(op.path) && pathToType(op.path)?.toLowerCase() === issue.bicepType?.toLowerCase(),
  );
  const evidence: string[] = [];
  if (issue.category === "name.singleton-missing") {
    for (const op of instances.slice(0, 2))
      for (const version of issue.versions.slice(-1)) {
        const values = swagger.nameEnum(issue.spec, version, op.verb, op.path);
        if (values === undefined) continue;
        evidence.push(`Generated swagger ${version}: ${op.verb.toUpperCase()} \`${op.path.replace(/^.*\/providers\//, "")}\` name parameter is ${values.length ? `an enum [${values.join(", ")}]` : "a plain string"}.`);
        if (values.length)
          return { verdict: "encoding", cause: "missing-singleton-name", reason: "The wire API already constrains the name; model it as a singleton / literal-name resource so resolveArmResources reports it.", evidence };
      }
    if (!evidence.length) evidence.push(`No generated swagger operation found for \`${issue.bicepType}\` in ${issue.versions.at(-1)}.`);
    return { verdict: "breaking", consult: "breaking-change", cause: "name-constraint", reason: "Constraining the name to Bicep's values changes the wire API's name parameter.", evidence };
  }
  // literal-mismatch: Bicep has names TypeSpec does not model.
  const missing = bicepNames.filter((n) => !tsNames.some((t) => t.toLowerCase() === n.toLowerCase()));
  const extra = tsNames.filter((t) => !bicepNames.some((n) => n.toLowerCase() === t.toLowerCase()));
  const sample = instances[0];
  let inSwagger = 0;
  for (const name of missing) {
    const has = sample ? swagger.hasLiteral(issue.spec, issue.versions.at(-1) ?? "", sample.path, name) : undefined;
    if (has) inSwagger++;
    evidence.push(`\`${name}\`: ${has === undefined ? "no generated swagger to check" : has ? "a literal path exists in the generated swagger" : "no literal path in the generated swagger"}.`);
  }
  if (extra.length) evidence.push(`TypeSpec-only names: ${extra.map((e) => `\`${e}\``).join(", ")}.`);
  if (missing.length && inSwagger === missing.length && !extra.length)
    return { verdict: "encoding", cause: "missing-singleton-name", reason: "The paths exist on the wire; model each name as its own singleton resource.", evidence };
  if (extra.length)
    return { verdict: "breaking", consult: "breaking-change", cause: "name-constraint", reason: "TypeSpec and Bicep disagree on the literal name; aligning them changes the wire path.", evidence };
  return { verdict: "not-in-typespec", consult: "service-team", reason: "Some named instances are not described in TypeSpec (the operations for those names are hand-written only).", evidence };
}

function diagnoseProperties(issue: Issue, project: ExtractedProject | undefined, swagger: SwaggerIndex): Diagnosis {
  const evidence: string[] = [];
  for (const version of project?.versions ?? []) {
    if (!issue.versions.includes(version.version)) continue;
    const resource = version.resources.find((r) => r.resourceType.toLowerCase() === issue.bicepType?.toLowerCase());
    const patchAsPut = resource?.operations.find((op) => op.kind === "createOrUpdate" && op.verb.toLowerCase() !== "put");
    if (patchAsPut) {
      evidence.push(`${version.version}: ${patchAsPut.verb.toUpperCase()} \`${patchAsPut.name}\` is returned as a createOrUpdate operation (decorated \`@${(patchAsPut.armDecorators ?? []).join(", @") || "armResourceCreateOrUpdate"}\`), so its request body is merged into the resource's writable body.`);
      return { verdict: "encoding", cause: "verb-decorator-mismatch", reason: causeInfo["verb-decorator-mismatch"].title, evidence };
    }
  }
  const names = /extra in typespec: ([^;|]+)/.exec(issue.problem)?.[1].split(/,\s*/).map((s) => s.trim()) ?? [];
  const missing = /missing in typespec: ([^;|]+)/.exec(issue.problem)?.[1].split(/,\s*/).map((s) => s.trim()) ?? [];
  const version = issue.versions.at(-1);
  const doc = version ? swagger.get(issue.spec, version) : undefined;
  if (!doc) return { verdict: "research", reason: "No generated swagger for the version to compare against.", evidence: [issue.problem] };
  const all = JSON.stringify(doc.definitions).toLowerCase();
  const present = (n: string) => all.includes(`"${n.toLowerCase()}":`);
  const extraOnWire = names.filter(present);
  const missingOnWire = missing.filter(present);
  evidence.push(
    `Generated swagger ${version}: TypeSpec-only properties ${names.length ? names.map((n) => `\`${n}\` ${present(n) ? "present" : "absent"}`).join(", ") : "—"}; Bicep-only properties ${missing.length ? missing.map((n) => `\`${n}\` ${present(n) ? "present" : "absent"}`).join(", ") : "—"}.`,
  );
  if (extraOnWire.length < names.length)
    return { verdict: "library-bug", consult: "library", reason: "resolveArmResources returns properties that the generated swagger for this version does not have.", evidence };
  if (missing.length && missingOnWire.length < missing.length)
    return { verdict: "breaking", consult: "breaking-change", cause: "version-encoding", reason: "Bicep's properties are not in this version's TypeSpec; adding them changes the version's API.", evidence };
  return { verdict: issue.fixType === "generator-body-source" ? "emitter" : "research", reason: "Properties agree with the generated swagger; the difference is in how the body is assembled.", evidence };
}
