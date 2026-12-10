/**
 * PORO coverage gaps: operations behind Bicep encoding issues that the provider-or-resource-operation (PORO) rule
 * should flag but does not. Each gap gets the reason the rule stays silent, derived from the rule's early returns
 * (Azure/typespec-azure#6221, `provider-or-resource-operation.ts`):
 * - an operation associated with a registered model is accepted without checking that the model's instance path matches the route;
 * - provider operations are exempt;
 * - otherwise the rule should report (default, missingResource or unregisteredResource), so a miss is unexplained.
 */
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type { Findings, OpRef } from "./compare.ts";
import { functionOwner, isInstancePath, opKey, pathToType } from "./compare.ts";
import { diagnoseOp, lookupHttp, resolverIndex, short, type Cause } from "./diagnose.ts";
import type { ExtractedHttpOperation } from "./extract-worker.ts";
import type { Issue } from "./worklist.ts";

export type GapReason =
  | "registered-verb-mismatch"
  | "registered-ancestor"
  | "registered-wrong-resource"
  | "provider-exempt"
  | "suppressed"
  | "not-linted"
  | "unexplained";

export const gapReasons: GapReason[] = ["registered-verb-mismatch", "registered-ancestor", "registered-wrong-resource", "provider-exempt", "suppressed", "not-linted", "unexplained"];

export const gapReasonInfo: Record<GapReason, { title: string; why: string; change: string }> = {
  "registered-verb-mismatch": {
    title: "ARM operation decorator does not match the HTTP verb",
    why: "The operation is associated with a registered model through a template whose operation kind does not match the verb (usually an action template such as `ArmResourceActionSync` or a legacy `…Ops.ActionSync` with `@get`/`@put`/`@head`), so the rule returns before classifying the route. The route is usually the instance or collection path of an unregistered resource.",
    change: "When an operation's ARM operation kind does not match its verb (an action with a non-POST verb, a read with PUT, and so on, including the kinds passed to `@legacyResourceOperation`), classify the route as for an unassociated operation and report `missingResource` / `unregisteredResource` (overlaps operation-verb-agreement, #5843).",
  },
  "registered-ancestor": {
    title: "Action attached to an ancestor resource (extra resource segments in the route)",
    why: "The operation is associated with a registered model, so the rule accepts it. The route has `type/{name}` pairs between the model's instance path and the action, so the real owner is an unmodeled child resource.",
    change: "For an operation associated with a registered model, require the route to be the model's instance path (read/write/delete), its collection path (list), or instance path + one action segment (action). Report `wrong-resource` otherwise; this is the check the supplementary audit does, moved into the rule.",
  },
  "registered-wrong-resource": {
    title: "Associated with a registered model whose instance path does not match the route",
    why: "The rule trusts any association with a registered model; it does not compare the model's instance path with the operation route.",
    change: "Same route check as above: compare the associated model's instance path with the route and report `wrong-resource` (today only the supplementary audit reports it).",
  },
  "provider-exempt": {
    title: "Provider / collection action on a resource-instance route",
    why: "The operation is a provider operation (or a collection action without a registered model), which the rule exempts, but its route acts on a resource instance (`…/type/{name}/action`).",
    change: "Report provider and collection actions whose route has at least one `type/{name}` pair after the provider namespace and before the action segment (they should be resource actions); today only the supplementary audit reports `wrong-operation-decorator`.",
  },
  suppressed: {
    title: "Suppressed in the spec",
    why: "A `#suppress` for the rule is on or just above the operation.",
    change: "Review the suppression; no rule change.",
  },
  "not-linted": {
    title: "Project not in the PORO run",
    why: "The PORO run has no entry for this TypeSpec project.",
    change: "Include the project in the PORO run (tooling, not the rule).",
  },
  unexplained: {
    title: "Unexplained: the rule should have reported",
    why: "The operation has no ARM operation decorator or names an unregistered model, and is not a provider operation, so the rule's code path reports a diagnostic, yet none is in the run.",
    change: "Investigate: likely the operation's namespace is not resolved to an ARM provider namespace (`getOwner`), the operation is a template instance or projected type the rule skips, or the run and this report join on different paths.",
  },
};

/** PORO categories that count as flagging each cause. */
const expectedCategories: Partial<Record<Cause, string[]>> = {
  "no-operation-decorator": ["no-operation-decorator", "unregistered-resource", "needs-review"],
  "unregistered-resource": ["unregistered-resource", "no-operation-decorator"],
  registration: ["unregistered-resource", "no-operation-decorator", "wrong-resource", "wrong-operation-decorator"],
  "wrong-resource": ["wrong-resource"],
  "intermediate-not-resource": ["wrong-resource"],
  "provider-or-collection-action": ["wrong-operation-decorator"],
  "verb-decorator-mismatch": ["unregistered-resource", "no-operation-decorator", "wrong-operation-decorator"],
};
const poroCauses = new Set<Cause>(["no-operation-decorator", "unregistered-resource", "registration", "wrong-resource", "intermediate-not-resource", "provider-or-collection-action"]);

export interface PoroFinding {
  id: string;
  category: string;
  origin: string;
  name: string;
  verb: string;
  path: string;
  sourceUrl: string;
  project: string;
}

export interface PoroGap {
  issue: Issue;
  op: OpRef;
  cause: Cause;
  detail: string;
  reason: GapReason;
  expected: string[];
  /** Findings on the same operation in a category that does not match the cause. */
  otherFindings: PoroFinding[];
  decorators: string[];
  armResource?: string;
  /** The supplementary audit (not the rule) reports it with an expected category. */
  auditFinds: boolean;
}

export interface PoroCoverage {
  /** Operations whose cause is in PORO's scope. */
  inScope: number;
  /** In-scope operations the rule itself flags with an expected category. */
  flaggedByRule: number;
  gaps: PoroGap[];
  /** Flagged, but under a category that does not match the cause. */
  miscategorized: PoroGap[];
  lintedProjects: number;
}

function loadFindings(file: string): { findings: PoroFinding[]; projects: Set<string> } {
  const data = JSON.parse(readFileSync(file, "utf8")) as { projects: { projectRoot: string; findings?: Omit<PoroFinding, "project">[] }[] };
  return {
    projects: new Set(data.projects.map((p) => p.projectRoot)),
    findings: data.projects.flatMap((p) => (p.findings ?? []).map((f) => ({ ...f, project: p.projectRoot }))),
  };
}

const lineCache = new Map<string, string[] | undefined>();
function isSuppressed(specs: string, source: string | undefined): boolean {
  if (!source) return false;
  const [file, line] = source.split("#L");
  if (!lineCache.has(file)) {
    const full = join(specs, file);
    lineCache.set(file, existsSync(full) ? readFileSync(full, "utf8").split(/\r?\n/) : undefined);
  }
  const lines = lineCache.get(file);
  const n = Number(line);
  if (!lines || !n) return false;
  return lines.slice(Math.max(0, n - 8), n).some((text) => /#suppress\s+"[^"]*provider-or-resource-operation"/.test(text));
}

function silenceReason(http: ExtractedHttpOperation | undefined, cause: Cause, registered: Set<string | undefined>, verb: string): GapReason {
  const decorators = (http?.armDecorators ?? []).filter((d) => d !== "armOperationRoute");
  const isAction = decorators.some((d) => d === "armResourceAction" || d === "armResourceCollectionAction" || d === "armProviderAction");
  const hasRegistered = !!http?.armResource && registered.has(short(http.armResource));
  if (hasRegistered) {
    if ((isAction && verb.toLowerCase() !== "post") || cause === "verb-decorator-mismatch") return "registered-verb-mismatch";
    if (cause === "intermediate-not-resource") return "registered-ancestor";
    if (cause === "provider-or-collection-action") return "provider-exempt";
    return "registered-wrong-resource";
  }
  if (decorators.some((d) => d === "armProviderAction" || d === "armResourceCollectionAction")) return "provider-exempt";
  return "unexplained";
}

export function poroCoverage(issues: Issue[], findings: Findings, options: { specs: string; lint: string }): PoroCoverage {
  const { findings: all, projects } = loadFindings(options.lint);
  const byOp = new Map<string, PoroFinding[]>();
  const bySource = new Map<string, PoroFinding[]>();
  for (const f of all) {
    const k = `${f.project}|${opKey(f.verb, f.path)}`;
    byOp.set(k, [...(byOp.get(k) ?? []), f]);
    const src = f.sourceUrl.replace(/^https:\/\/github\.com\/[^/]+\/[^/]+\/blob\/[^/]+\//, "");
    bySource.set(src, [...(bySource.get(src) ?? []), f]);
  }
  const result: PoroCoverage = { inScope: 0, flaggedByRule: 0, gaps: [], miscategorized: [], lintedProjects: projects.size };
  const seen = new Set<string>();
  for (const issue of issues) {
    const d = issue.diagnosis;
    if (d?.verdict !== "encoding" || !d.cause || !poroCauses.has(d.cause)) continue;
    const project = findings.projects[issue.spec];
    const registered = new Set((project?.registeredModels ?? []).map(short));
    let ops: OpRef[] = issue.ops;
    if (!ops.length && d.cause === "registration" && issue.bicepType)
      ops = (project?.httpOperations ?? [])
        .filter((op) => ["get", "put", "patch", "delete"].includes(op.verb.toLowerCase()) && isInstancePath(op.path) && pathToType(op.path)?.toLowerCase() === issue.bicepType!.toLowerCase())
        .map((op): OpRef => ({ project: issue.spec, verb: op.verb, path: op.path, name: op.name, source: op.source, resolvedAs: "dropped", instance: true }));
    const { byOp: resolved } = resolverIndex(project);
    for (const op of ops) {
      const key = `${issue.spec}|${opKey(op.verb, op.path)}`;
      if (seen.has(key)) continue;
      const post = op.verb.toLowerCase() === "post";
      const expectedType = post ? functionOwner(op.path) : issue.bicepType;
      const v = diagnoseOp(project, op.verb, op.path, expectedType, []);
      let cause: Cause | undefined;
      let detail = v.detail;
      if (v.kind === "encoding" && (poroCauses.has(v.cause) || (d.cause === "registration" && v.cause === "verb-decorator-mismatch"))) cause = v.cause;
      else if (d.cause === "registration" && !post && v.kind !== "missing") {
        // Registration issues: a GET/PUT that does not resolve to the Bicep type is the unregistered-resource pattern.
        const r = resolved.get(opKey(op.verb, op.path));
        if (r?.toLowerCase() === issue.bicepType?.toLowerCase()) continue;
        cause = "registration";
        detail = `${op.verb.toUpperCase()} \`${op.path.replace(/^.*\/providers\//, "")}\` ${r ? `resolves to \`${r}\`` : "is not returned"}; \`${issue.bicepType}\` is not a registered resource.`;
      }
      if (!cause) continue;
      seen.add(key);
      result.inScope++;
      const http = lookupHttp(project, op.verb, op.path);
      const source = http?.source ?? op.source;
      const hits = [...(byOp.get(key) ?? []), ...(source ? bySource.get(source) ?? [] : [])].filter((f, i, a) => a.findIndex((x) => x.id === f.id) === i);
      const expected = expectedCategories[cause] ?? [];
      const good = hits.filter((f) => expected.includes(f.category));
      const gap: PoroGap = {
        issue,
        op: { ...op, source },
        cause,
        detail,
        reason: "unexplained",
        expected,
        otherFindings: hits.filter((f) => !expected.includes(f.category)),
        decorators: (http?.armDecorators ?? []).filter((x) => x !== "armOperationRoute"),
        armResource: short(http?.armResource),
        auditFinds: good.length > 0,
      };
      if (good.some((f) => f.origin === "rule-diagnostic")) {
        result.flaggedByRule++;
        continue;
      }
      if (!good.length && hits.length) {
        result.miscategorized.push(gap);
        continue;
      }
      gap.reason = !projects.has(issue.spec) ? "not-linted" : isSuppressed(options.specs, source) ? "suppressed" : silenceReason(http, cause, registered, op.verb);
      result.gaps.push(gap);
    }
  }
  return result;
}
