/**
 * Correlates diagnostics from explicitly enabled ARM linter rules (extract `--rules`) with the
 * parity issues: which encoding issues and zero-resource specs the rules flag, which issues they
 * miss, and which findings point at no parity issue.
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { opKey } from "./compare.ts";
import type { ExtractedProject, ExtractedRuleDiagnostic } from "./extract-worker.ts";
import type { Issue } from "./worklist.ts";

/** Rules added or corrected by the December 2026 ARM library changes. */
export const ruleInfo: Record<string, { pr: number[]; change: "new" | "corrected"; summary: string }> = {
  "provider-or-resource-operation": {
    pr: [6221, 6370],
    change: "new",
    summary: "An ARM operation must be a provider operation or be associated with a registered resource.",
  },
  "model-as-resource": {
    pr: [6370],
    change: "new",
    summary: "Resource operations must use resource operation decorators/templates, not action templates with overridden verbs.",
  },
  "arm-resource-action-attachment": {
    pr: [6368],
    change: "new",
    summary: "A resource action whose path continues past the resource's instance path is attached to an ancestor.",
  },
  "use-operation-decorator": {
    pr: [6221, 6263],
    change: "corrected",
    summary: "Operations in ARM interfaces need an ARM operation decorator (now exempts provider operations; accepts GET actions and `@nonStandardResourceOperation`).",
  },
  "lro-response-mismatch": {
    pr: [6453],
    change: "corrected",
    summary: "LRO response mismatch (now checks each registered action once).",
  },
};

export interface RuleFinding extends ExtractedRuleDiagnostic {
  id: string;
  project: string;
  issueKeys: string[];
}

export interface RuleCorrelation {
  rules: string[];
  findings: RuleFinding[];
  /** Encoding-issue key -> rules flagging the issue's own operations or model. */
  flagged: Map<string, string[]>;
  encoding: Issue[];
  zeroSpecs: Map<string, Issue[]>;
}

export function loadRuleFindings(work: string): { rules: string[]; findings: RuleFinding[] } {
  const dir = join(work, "extract");
  const rules = new Set<string>();
  const findings: RuleFinding[] = [];
  if (!existsSync(dir)) return { rules: [], findings };
  for (const file of readdirSync(dir).filter((f) => f.endsWith(".json")).sort()) {
    const project = JSON.parse(readFileSync(join(dir, file), "utf8")) as ExtractedProject;
    for (const rule of project.rules ?? []) rules.add(rule.split("/").pop()!);
    (project.ruleDiagnostics ?? []).forEach((d, i) =>
      findings.push({ ...d, id: `${project.projectDir}#${i}`, project: project.projectDir, issueKeys: [] }),
    );
  }
  return { rules: [...rules].sort(), findings };
}

/** A finding is on an issue when it targets one of the issue's operations or its resource model. */
export function findingMatches(finding: ExtractedRuleDiagnostic & { project: string }, issue: Issue): boolean {
  if (finding.project !== issue.spec) return false;
  if (finding.verb && finding.path && issue.ops.some((op) => opKey(op.verb, op.path) === opKey(finding.verb!, finding.path!))) return true;
  if (!finding.source) return false;
  return issue.ops.some((op) => op.source === finding.source) || issue.registration?.modelSource === finding.source;
}

export function correlateRules(issues: Issue[], work: string, isEncoding: (issue: Issue) => boolean): RuleCorrelation {
  const { rules, findings } = loadRuleFindings(work);
  const flagged = new Map<string, string[]>();
  const byProject = new Map<string, RuleFinding[]>();
  for (const f of findings) byProject.set(f.project, [...(byProject.get(f.project) ?? []), f]);
  for (const issue of issues) {
    for (const f of byProject.get(issue.spec) ?? []) {
      if (!findingMatches(f, issue)) continue;
      f.issueKeys.push(issue.key);
      if (isEncoding(issue)) flagged.set(issue.key, [...new Set([...(flagged.get(issue.key) ?? []), f.rule])]);
    }
  }
  const zeroSpecs = new Map<string, Issue[]>();
  for (const issue of issues.filter((i) => i.fixType === "swagger-fallback")) zeroSpecs.set(issue.spec, [...(zeroSpecs.get(issue.spec) ?? []), issue]);
  return { rules, findings, flagged, encoding: issues.filter(isEncoding), zeroSpecs };
}

/** Why a zero-resource project resolves no resources, from its extract. */
export function zeroResourceCause(work: string, project: string): { cause: "library-namespace-drop" | "none-registered" | "registered-not-used"; detail: string } {
  const file = join(work, "extract", `${project.replaceAll("/", "__")}.json`);
  const extracted = existsSync(file) ? (JSON.parse(readFileSync(file, "utf8")) as ExtractedProject) : undefined;
  const dropped = extracted?.unversionedOnly ?? [];
  if (dropped.length)
    return {
      cause: "library-namespace-drop",
      detail: `The unversioned resolveArmResources call returns ${dropped.map((d) => `\`${d.model}\` (${d.namespace})`).join(", ")}, but every versioned call drops it; the encoding is correct, so no spec rule can flag it.`,
    };
  const registered = extracted?.registeredModels ?? [];
  if (!registered.length) return { cause: "none-registered", detail: "No model is registered as an ARM resource." };
  return { cause: "registered-not-used", detail: `Registered models (${registered.map((m) => `\`${m}\``).join(", ")}) are not associated with the operations.` };
}