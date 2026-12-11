import { createHash } from "node:crypto";
import type { Manifest, OperationRow, ProjectResult, TargetRuleDiagnostic } from "./types.ts";

export const bicepCandidateCategory = "registered-ancestor";

const gapCategoryLabels: Record<string, string> = {
  "registered-verb-mismatch": "ARM operation decorator does not match the HTTP verb",
  "registered-ancestor":
    "Action attached to an ancestor resource (extra resource segments in the route)",
  "registered-wrong-resource":
    "Associated with a registered model whose instance path does not match the route",
  "provider-exempt": "Provider / collection action on a resource-instance route",
};

export type BicepNotReportedReason =
  | "literal-singleton-segments"
  | "literal-segments-only"
  | "non-post-verb"
  | "not-resource-action"
  | "operation-not-found"
  | "project-not-assessed"
  | "route-outside-owner"
  | "no-extra-segments"
  | "unexplained";

export type BicepRuleOnlyReason =
  | "other-bicep-gap-category"
  | "bicep-issue-other-root-cause"
  | "no-bicep-finding"
  | "project-not-in-bicep-report";

export const notReportedReasonLabels: Record<BicepNotReportedReason, string> = {
  "literal-singleton-segments": "Fixed literal/literal singleton segments (out of rule scope)",
  "literal-segments-only": "Literal segments without a name parameter (out of rule scope)",
  "non-post-verb": "Not a POST operation (out of rule scope)",
  "not-resource-action": "Not registered as a resource action",
  "operation-not-found": "Operation not found at the report source commit",
  "project-not-assessed": "Project not successfully assessed",
  "route-outside-owner": "Route is not under its registered owner",
  "no-extra-segments": "No extra segments at the report source commit",
  unexplained: "Unexplained: rule scope suggests it should be reported",
};

export const ruleOnlyReasonLabels: Record<BicepRuleOnlyReason, string> = {
  "other-bicep-gap-category": "Bicep report lists it under a different gap category",
  "bicep-issue-other-root-cause":
    "Bicep issue exists, but the Bicep report attributes it to another root cause",
  "no-bicep-finding": "No Bicep finding references the operation",
  "project-not-in-bicep-report": "Project is not compared by the Bicep report",
};

export interface BicepGap {
  spec: string;
  issue: string;
  verb: string;
  path: string;
  name: string;
  source: string;
  cause: string;
  reason: string;
  detail: string;
  armResource?: string;
}

export interface BicepFindingOperation {
  verb: string;
  path: string;
}

export interface BicepFinding {
  category: string;
  severity?: string;
  type?: string;
  detail: string;
  project?: string;
  ops?: BicepFindingOperation[];
}

export interface BicepFolder {
  folder: string;
  projects?: { dir: string }[];
  comparedVersions?: string[];
  findings?: BicepFinding[];
}

export interface BicepParityInputs {
  reportUrl: string;
  reportDate: string;
  specsCommit: string;
  bicepTypesCommit: string;
  inputHashes: Record<string, string>;
  gaps: BicepGap[];
  folders: BicepFolder[];
}

export interface BicepParityLink {
  label: string;
  url: string;
}

export interface BicepParityCandidate {
  candidateId: string;
  spec: string;
  verb: string;
  path: string;
  operationName: string;
  bicepType: string;
  bicepIssue: string;
  bicepDetail: string;
  bicepSourceUrl: string;
  bicepIssueUrl: string;
  outcome: "reported" | "not-reported";
  findingId?: string;
  reason?: BicepNotReportedReason;
  explanation: string;
  currentSourceUrl?: string;
  ownerType?: string;
  ownerInstancePath?: string;
  extraSegments?: string[];
  ownerAgreement?: "agrees" | "differs" | "unknown";
}

export interface BicepParityRuleFinding {
  findingId: string;
  projectRoot: string;
  candidateIds: string[];
  reason?: BicepRuleOnlyReason;
  explanation: string;
  related: BicepParityLink[];
}

export interface BicepParitySummary {
  candidates: number;
  candidateSpecs: number;
  reported: number;
  notReported: number;
  notReportedByReason: Partial<Record<BicepNotReportedReason, number>>;
  ruleFindings: number;
  ruleFindingsWithCandidate: number;
  ruleOnly: number;
  ruleOnlyByReason: Partial<Record<BicepRuleOnlyReason, number>>;
}

export interface BicepParity {
  reportUrl: string;
  reportDate: string;
  specsCommit: string;
  bicepTypesCommit: string;
  candidateCategory: string;
  candidateCategoryLabel: string;
  inputHashes: Record<string, string>;
  summary: BicepParitySummary;
  candidates: BicepParityCandidate[];
  findings: BicepParityRuleFinding[];
}

function normalizePath(path: string): string {
  return path.toLowerCase().replace(/\{[^}]*\}/g, "{}");
}

function operationKey(spec: string, verb: string, path: string): string {
  return `${spec}|${verb.toLowerCase()}|${normalizePath(path)}`;
}

function segments(path: string): string[] {
  return path.split("/").filter(Boolean);
}

function isParameter(segment: string): boolean {
  return /^\{[^}]*\}$/.test(segment);
}

function shortHash(value: string): string {
  return createHash("sha256").update(value).digest("hex").slice(0, 16).toUpperCase();
}

function trimSlash(url: string): string {
  return url.replace(/\/+$/, "");
}

function specPageUrl(reportUrl: string, spec: string): string {
  return `${trimSlash(reportUrl)}/specs/${spec.replace(/^specification\//, "").replaceAll("/", "__")}.md`;
}

function sourceUrl(commit: string, source: string): string {
  return source ? `https://github.com/Azure/azure-rest-api-specs/blob/${commit}/${source}` : "";
}

function issueParts(issue: string): { type: string; text: string } {
  const parts = issue.split("|");
  return { type: parts[3] ?? "", text: parts.slice(4).join("|") };
}

function ownerFor(
  rows: OperationRow[],
  path: string,
): { row: OperationRow; extra: string[] } | undefined {
  const pathSegments = segments(normalizePath(path));
  let best: { row: OperationRow; extra: string[] } | undefined;
  for (const row of rows) {
    const instance = segments(normalizePath(row.resourceInstancePath));
    if (instance.length === 0 || instance.length >= pathSegments.length) continue;
    if (!instance.every((segment, index) => segment === pathSegments[index])) continue;
    if (best && segments(best.row.resourceInstancePath).length >= instance.length) continue;
    best = { row, extra: segments(path).slice(instance.length, -1) };
  }
  return best;
}

function resourcePairs(extra: string[]): string[] {
  const pairs: string[] = [];
  for (let index = 0; index < extra.length - 1; index++) {
    if (
      !isParameter(extra[index]) &&
      extra[index].toLowerCase() !== "providers" &&
      isParameter(extra[index + 1])
    ) {
      pairs.push(`${extra[index]}/${extra[index + 1]}`);
    }
  }
  return pairs;
}

function classifyNotReported(
  gap: BicepGap,
  project: ProjectResult | undefined,
  rows: OperationRow[],
  manifest: Manifest,
): Pick<
  BicepParityCandidate,
  | "reason"
  | "explanation"
  | "currentSourceUrl"
  | "ownerType"
  | "ownerInstancePath"
  | "extraSegments"
> {
  if (
    !project ||
    !["succeeded-findings", "succeeded-clean", "zero-resource"].includes(project.status)
  ) {
    return {
      reason: "project-not-assessed",
      explanation: project
        ? `The project status is \`${project.status}\`, so the rule result for this operation is unknown.`
        : "The project is not part of this report, so the rule result for this operation is unknown.",
    };
  }
  const matching = rows.filter(
    (row) =>
      operationKey(gap.spec, row.operationVerb, row.operationPath) ===
      operationKey(gap.spec, gap.verb, gap.path),
  );
  if (gap.verb.toLowerCase() !== "post") {
    return {
      reason: "non-post-verb",
      currentSourceUrl: matching[0]?.operationDefinition,
      explanation:
        `The Bicep candidate is a \`${gap.verb.toUpperCase()}\` operation. This rule checks only ` +
        "POST resource actions.",
    };
  }
  if (matching.length === 0) {
    return {
      reason: "operation-not-found",
      explanation:
        `No resolved \`${gap.verb.toUpperCase()}\` operation has this route at source commit ` +
        `\`${manifest.sourceSha}\`; the route may have changed after the Bicep report's specs commit.`,
    };
  }
  const currentSourceUrl = matching[0].operationDefinition;
  const actions = matching.filter((row) => row.operationKind === "action");
  if (actions.length === 0) {
    return {
      reason: "not-resource-action",
      currentSourceUrl,
      explanation:
        `The operation resolves as \`${[...new Set(matching.map((row) => row.operationKind))].join(", ")}\`, ` +
        "not as a resource action, so it is outside this rule's scope.",
    };
  }
  const owner = ownerFor(actions, gap.path);
  if (!owner) {
    return {
      reason: "route-outside-owner",
      currentSourceUrl,
      explanation:
        "The route does not extend any registered owner's instance path, so the rule has no " +
        "attachment to compare.",
    };
  }
  const common = {
    currentSourceUrl,
    ownerType: owner.row.resourceType,
    ownerInstancePath: owner.row.resourceInstancePath,
    extraSegments: owner.extra,
  };
  const extra = owner.extra.join("/");
  if (owner.extra.length === 0) {
    return {
      ...common,
      reason: "no-extra-segments",
      explanation:
        `At source commit \`${manifest.sourceSha}\` the action is attached to \`${owner.row.resourceType}\` ` +
        "directly at its instance path, with no extra segments before the action name.",
    };
  }
  if (resourcePairs(owner.extra).length > 0) {
    return {
      ...common,
      reason: "unexplained",
      explanation:
        `The extra segments \`${extra}\` contain a \`type/{name}\` pair after owner ` +
        `\`${owner.row.resourceType}\`, but the rule did not report the operation. Investigate the rule.`,
    };
  }
  if (owner.extra.every((segment) => !isParameter(segment)) && owner.extra.length % 2 === 0) {
    return {
      ...common,
      reason: "literal-singleton-segments",
      explanation:
        `The segments between owner \`${owner.row.resourceType}\` and the action, \`${extra}\`, are ` +
        "fixed literal/literal pairs (a named singleton child). The rule only reports " +
        "`type/{name}` pairs, so these are out of scope by design. Bicep still models the " +
        "singleton child, so the Bicep gap remains and needs a separate fix.",
    };
  }
  return {
    ...common,
    reason: "literal-segments-only",
    explanation:
      `The segment(s) between owner \`${owner.row.resourceType}\` and the action, \`${extra}\`, ` +
      "contain no name parameter, so they do not form a `type/{name}` pair and are out of " +
      "this rule's scope.",
  };
}

function lastTypeSegment(segment: string | undefined): string | undefined {
  return segment?.split("/").find((part) => !isParameter(part));
}

export function correlateBicepParity(
  manifest: Manifest,
  operationsByProject: ReadonlyMap<string, OperationRow[]>,
  inputs: BicepParityInputs,
): BicepParity {
  const projects = new Map(manifest.projects.map((project) => [project.projectRoot, project]));
  const findings = manifest.projects.flatMap((project) => project.targetDiagnostics);
  const findingsByKey = new Map<string, TargetRuleDiagnostic>();
  for (const finding of findings) {
    if (finding.operation?.verb && finding.operation.path) {
      findingsByKey.set(
        operationKey(finding.projectRoot, finding.operation.verb, finding.operation.path),
        finding,
      );
    }
  }
  const candidates: BicepParityCandidate[] = inputs.gaps
    .filter((gap) => gap.reason === bicepCandidateCategory)
    .map((gap) => {
      const { type, text } = issueParts(gap.issue);
      const base = {
        candidateId: `BPC-${shortHash(`${gap.spec}|${gap.verb}|${gap.path}|${gap.source}`)}`,
        spec: gap.spec,
        verb: gap.verb.toLowerCase(),
        path: gap.path,
        operationName: gap.name,
        bicepType: type,
        bicepIssue: text,
        bicepDetail: gap.detail,
        bicepSourceUrl: sourceUrl(inputs.specsCommit, gap.source),
        bicepIssueUrl: specPageUrl(inputs.reportUrl, gap.spec),
      };
      const finding = findingsByKey.get(operationKey(gap.spec, gap.verb, gap.path));
      if (finding) {
        const ruleType = lastTypeSegment(finding.actionResourceSegment)?.toLowerCase();
        const bicepTypeSegment = type.split("/").at(-1)?.toLowerCase();
        const ownerAgreement =
          !ruleType || !bicepTypeSegment
            ? ("unknown" as const)
            : ruleType === bicepTypeSegment
              ? ("agrees" as const)
              : ("differs" as const);
        return {
          ...base,
          outcome: "reported" as const,
          findingId: finding.findingId,
          currentSourceUrl: finding.sourceUrl,
          ownerAgreement,
          explanation:
            ownerAgreement === "agrees"
              ? `The rule reports this operation, and its terminal segment \`${finding.actionResourceSegment}\` ` +
                `names the same owner type as the Bicep issue (\`${type}\`).`
              : ownerAgreement === "differs"
                ? `The rule reports this operation, but its terminal segment \`${finding.actionResourceSegment}\` ` +
                  `does not match the Bicep owner type \`${type}\`; review which child should own the action.`
                : "The rule reports this operation; the owner type could not be compared.",
        };
      }
      return {
        ...base,
        outcome: "not-reported" as const,
        ...classifyNotReported(
          gap,
          projects.get(gap.spec),
          operationsByProject.get(gap.spec) ?? [],
          manifest,
        ),
      };
    })
    .sort((left, right) =>
      `${left.spec}|${left.path}|${left.candidateId}`.localeCompare(
        `${right.spec}|${right.path}|${right.candidateId}`,
      ),
    );

  const candidatesByFinding = new Map<string, string[]>();
  for (const candidate of candidates) {
    if (!candidate.findingId) continue;
    candidatesByFinding.set(candidate.findingId, [
      ...(candidatesByFinding.get(candidate.findingId) ?? []),
      candidate.candidateId,
    ]);
  }
  const gapsByKey = new Map<string, BicepGap[]>();
  for (const gap of inputs.gaps) {
    const key = operationKey(gap.spec, gap.verb, gap.path);
    gapsByKey.set(key, [...(gapsByKey.get(key) ?? []), gap]);
  }

  const ruleFindings: BicepParityRuleFinding[] = findings.map((finding) => {
    const candidateIds = candidatesByFinding.get(finding.findingId) ?? [];
    const base = { findingId: finding.findingId, projectRoot: finding.projectRoot, candidateIds };
    if (candidateIds.length > 0) {
      return {
        ...base,
        explanation: "The operation is a Bicep candidate in the compared category.",
        related: [],
      };
    }
    const verb = finding.operation?.verb ?? "";
    const path = finding.operation?.path ?? "";
    const key = operationKey(finding.projectRoot, verb, path);
    const otherGaps = (gapsByKey.get(key) ?? []).filter(
      (gap) => gap.reason !== bicepCandidateCategory,
    );
    if (otherGaps.length > 0) {
      return {
        ...base,
        reason: "other-bicep-gap-category" as const,
        explanation: otherGaps
          .map(
            (gap) =>
              `The Bicep report lists this operation under “${gapCategoryLabels[gap.reason] ?? gap.reason}”: ${gap.detail}`,
          )
          .join(" "),
        related: otherGaps.map((gap) => ({
          label: `Bicep issue: ${issueParts(gap.issue).type || gap.reason}`,
          url: specPageUrl(inputs.reportUrl, gap.spec),
        })),
      };
    }
    const folders = inputs.folders.filter((folder) =>
      (folder.projects ?? []).some((project) => project.dir === finding.projectRoot),
    );
    if (folders.length === 0) {
      return {
        ...base,
        reason: "project-not-in-bicep-report" as const,
        explanation:
          "No Bicep folder in the Bicep report maps to this project, so Bicep impact was not assessed.",
        related: [],
      };
    }
    const issues = folders.flatMap((folder) =>
      (folder.findings ?? []).filter((item) =>
        (item.ops ?? []).some(
          (operation) => operationKey(finding.projectRoot, operation.verb, operation.path) === key,
        ),
      ),
    );
    if (issues.length > 0) {
      const pathSegments = segments(path);
      const collection = normalizePath(`/${pathSegments.slice(0, -2).join("/")}`);
      const childGaps = inputs.gaps.filter(
        (gap) =>
          gap.spec === finding.projectRoot &&
          operationKey(gap.spec, gap.verb, gap.path) !== key &&
          normalizePath(gap.path).startsWith(collection),
      );
      const childReasons = [...new Set(childGaps.map((gap) => gap.reason))];
      return {
        ...base,
        reason: "bicep-issue-other-root-cause" as const,
        explanation:
          `The Bicep report has ${issues.length === 1 ? "an issue" : `${issues.length} issues`} for this operation ` +
          `(${issues.map((item) => `\`${item.category}\` on \`${item.type ?? "unknown type"}\`: ${item.detail}`).join("; ")}). ` +
          (childGaps.length > 0
            ? `It is not an ancestor-action candidate because the Bicep report attributes the root cause to the child resource's ` +
              `${childGaps.length} other operation(s) under ${childReasons.map((reason) => `“${gapCategoryLabels[reason] ?? reason}”`).join(", ")} ` +
              `(${childGaps.map((gap) => `\`${gap.verb.toUpperCase()} ${gap.path.replace(/^.*\/providers\//, "…/")}\``).join(", ")}); ` +
              "registering that child resource and attaching this action to it resolves both."
            : "It is not listed as an ancestor-action candidate in the Bicep gap analysis."),
        related: [
          { label: "Bicep spec issues", url: specPageUrl(inputs.reportUrl, finding.projectRoot) },
        ],
      };
    }
    return {
      ...base,
      reason: "no-bicep-finding" as const,
      explanation:
        `No Bicep finding in folder(s) ${folders.map((folder) => `\`${folder.folder}\``).join(", ")} ` +
        `references this operation (compared API versions: ${
          [...new Set(folders.flatMap((folder) => folder.comparedVersions ?? []))].join(", ") ||
          "none"
        }). The rule finding stands on its own; Bicep impact is not established.`,
      related: [
        { label: "Bicep spec issues", url: specPageUrl(inputs.reportUrl, finding.projectRoot) },
      ],
    };
  });

  const count = <T extends string>(values: (T | undefined)[]): Partial<Record<T, number>> => {
    const result: Partial<Record<T, number>> = {};
    for (const value of values) if (value) result[value] = (result[value] ?? 0) + 1;
    return result;
  };
  const notReported = candidates.filter((candidate) => candidate.outcome === "not-reported");
  const ruleOnly = ruleFindings.filter((finding) => finding.candidateIds.length === 0);
  return {
    reportUrl: trimSlash(inputs.reportUrl),
    reportDate: inputs.reportDate,
    specsCommit: inputs.specsCommit,
    bicepTypesCommit: inputs.bicepTypesCommit,
    candidateCategory: bicepCandidateCategory,
    candidateCategoryLabel: gapCategoryLabels[bicepCandidateCategory],
    inputHashes: inputs.inputHashes,
    summary: {
      candidates: candidates.length,
      candidateSpecs: new Set(candidates.map((candidate) => candidate.spec)).size,
      reported: candidates.length - notReported.length,
      notReported: notReported.length,
      notReportedByReason: count(notReported.map((candidate) => candidate.reason)),
      ruleFindings: ruleFindings.length,
      ruleFindingsWithCandidate: ruleFindings.length - ruleOnly.length,
      ruleOnly: ruleOnly.length,
      ruleOnlyByReason: count(ruleOnly.map((finding) => finding.reason)),
    },
    candidates,
    findings: ruleFindings,
  };
}

function percent(part: number, total: number): string {
  return total === 0 ? "0%" : `${Math.round((part / total) * 100)}%`;
}

function shortCommit(commit: string): string {
  return commit.slice(0, 10);
}

function relativePath(path: string): string {
  return path.replace(/^.*?\/providers\//, "…/providers/");
}

function anchor(reason: string): string {
  return `bicep-not-reported-${reason}`;
}

export function bicepParityExecutiveSummary(parity: BicepParity, sourceSha: string): string[] {
  const { summary } = parity;
  const notReported = Object.entries(summary.notReportedByReason) as [
    BicepNotReportedReason,
    number,
  ][];
  const ruleOnly = Object.entries(summary.ruleOnlyByReason) as [BicepRuleOnlyReason, number][];
  return [
    "### Comparison with the Bicep parity report",
    "",
    `Compared with the [Bicep parity report](${parity.reportUrl}/README.md) generated ${parity.reportDate} ` +
      `(specs commit \`${shortCommit(parity.specsCommit)}\`; this report uses \`${shortCommit(sourceSha)}\`), ` +
      `category [“${parity.candidateCategoryLabel}”](${parity.reportUrl}/poro-gaps.md#${parity.candidateCategory}).`,
    "",
    `- **Bicep candidates:** ${summary.candidates} in ${summary.candidateSpecs} specs. ` +
      `**${summary.reported} (${percent(summary.reported, summary.candidates)}) are reported** by this rule; ` +
      `${summary.notReported} are not.`,
    `- **Rule findings:** ${summary.ruleFindings}. ${summary.ruleFindingsWithCandidate} match a Bicep candidate; ` +
      `${summary.ruleOnly} are rule-only.`,
    "",
    ...(notReported.length === 0
      ? []
      : [
          "| Why a Bicep candidate is not reported | Candidates |",
          "| --- | ---: |",
          ...notReported
            .sort((left, right) => right[1] - left[1])
            .map(
              ([reason, value]) =>
                `| [${notReportedReasonLabels[reason]}](#${anchor(reason)}) | ${value} |`,
            ),
          "",
        ]),
    ...(ruleOnly.length === 0
      ? []
      : [
          "| Why a rule finding is not a Bicep candidate | Findings |",
          "| --- | ---: |",
          ...ruleOnly
            .sort((left, right) => right[1] - left[1])
            .map(([reason, value]) => `| ${ruleOnlyReasonLabels[reason]} | ${value} |`),
          "",
        ]),
    "Each finding's detail page has a **Bicep parity** entry; unreported candidates are listed in " +
      "[Bicep candidates not reported](#bicep-candidates-not-reported).",
    "",
  ];
}

export function bicepParityAffectedTag(parity: BicepParity, findingId: string): string {
  const finding = parity.findings.find((item) => item.findingId === findingId);
  if (!finding) return "";
  return finding.candidateIds.length > 0
    ? " · Bicep: matches candidate"
    : ` · Bicep: rule-only (${ruleOnlyReasonLabels[finding.reason!]})`;
}

export function bicepParityNotReportedSection(parity: BicepParity): string[] {
  const groups = new Map<BicepNotReportedReason, BicepParityCandidate[]>();
  for (const candidate of parity.candidates) {
    if (candidate.outcome !== "not-reported" || !candidate.reason) continue;
    groups.set(candidate.reason, [...(groups.get(candidate.reason) ?? []), candidate]);
  }
  return [
    '<a id="bicep-candidates-not-reported"></a>',
    "## Bicep candidates not reported",
    "",
    `Bicep “${parity.candidateCategoryLabel}” candidates that this rule does not report, with the reason.`,
    "",
    ...(groups.size === 0
      ? ["- None", ""]
      : [...groups.entries()]
          .sort((left, right) => right[1].length - left[1].length)
          .flatMap(([reason, items]) => [
            `<a id="${anchor(reason)}"></a>`,
            `### ${notReportedReasonLabels[reason]} (${items.length})`,
            "",
            ...items.flatMap((item) => [
              `- \`${item.verb.toUpperCase()} ${relativePath(item.path)}\` — \`${item.operationName}\` in \`${item.spec}\` (${item.candidateId})`,
              `  - ${item.explanation}`,
              `  - Bicep issue: [\`${item.bicepType}\`](${item.bicepIssueUrl}) — ${item.bicepIssue}`,
              `  - Source: ${[
                item.bicepSourceUrl ? `[Bicep specs commit](${item.bicepSourceUrl})` : "",
                item.currentSourceUrl ? `[report source commit](${item.currentSourceUrl})` : "",
              ]
                .filter(Boolean)
                .join(" · ")}`,
            ]),
            "",
          ])),
  ];
}

export function bicepParityFindingLines(
  parity: BicepParity | undefined,
  findingId: string,
): string[] {
  if (!parity) return [];
  const finding = parity.findings.find((item) => item.findingId === findingId);
  if (!finding) return [];
  if (finding.candidateIds.length > 0) {
    const candidates = parity.candidates.filter((candidate) =>
      finding.candidateIds.includes(candidate.candidateId),
    );
    return [
      `**Bicep parity:** Matches the Bicep [“${parity.candidateCategoryLabel}”](${parity.reportUrl}/poro-gaps.md#${parity.candidateCategory}) candidate.`,
      "",
      ...candidates.flatMap((candidate) => [
        `- Candidate: ${candidate.candidateId}; Bicep issue [\`${candidate.bicepType}\`](${candidate.bicepIssueUrl}) — ${candidate.bicepIssue}`,
        `- Bicep analysis: ${candidate.bicepDetail}`,
        `- Owner agreement (\`${candidate.ownerAgreement}\`): ${candidate.explanation}`,
        ...(candidate.bicepSourceUrl
          ? [
              `- [Source at Bicep specs commit \`${shortCommit(parity.specsCommit)}\`](${candidate.bicepSourceUrl})`,
            ]
          : []),
      ]),
      "",
    ];
  }
  return [
    `**Bicep parity:** Not a Bicep [“${parity.candidateCategoryLabel}”](${parity.reportUrl}/poro-gaps.md#${parity.candidateCategory}) candidate — ${ruleOnlyReasonLabels[finding.reason!]}.`,
    "",
    `- ${finding.explanation}`,
    ...finding.related.map((item) => `- [${item.label}](${item.url})`),
    "",
  ];
}
