import {
  getRuleDefinition,
  providerOrResourceRuleCode,
  type Manifest,
  type ManifestSummary,
  type ProjectResult,
  type TargetRuleDiagnostic,
} from "./types.ts";

function link(project: ProjectResult, file: string, reportDirectory: string): string {
  const aggregateDepth = reportDirectory === "resource-data" ? "../.." : "../../..";
  return `${aggregateDepth}/${project.projectRoot}/${reportDirectory}/${file}`;
}

export function createSummary(projects: ProjectResult[]): ManifestSummary {
  return {
    discovered: projects.length,
    attempted: projects.filter(
      (project) =>
        project.status !== "skipped-client-only" && project.status !== "blocked-rule-unavailable",
    ).length,
    succeeded: projects.filter(
      (project) => project.status === "succeeded-findings" || project.status === "succeeded-clean",
    ).length,
    succeededWithFindings: projects.filter((project) => project.status === "succeeded-findings")
      .length,
    clean: projects.filter((project) => project.status === "succeeded-clean").length,
    affected: projects.filter((project) => project.findingCount > 0).length,
    zeroResource: projects.filter((project) => project.status === "zero-resource").length,
    failed: projects.filter(
      (project) => project.status === "failed-compilation" || project.status === "failed-analysis",
    ).length,
    timedOut: projects.filter((project) => project.status === "timed-out").length,
    skipped: projects.filter((project) => project.status === "skipped-client-only").length,
    blocked: projects.filter((project) => project.status === "blocked-rule-unavailable").length,
    resources: projects.reduce((sum, project) => sum + project.resourceCount, 0),
    operations: projects.reduce((sum, project) => sum + project.operationCount, 0),
    diagnostics: projects.reduce((sum, project) => sum + project.diagnosticCount, 0),
    findings: projects.reduce((sum, project) => sum + project.findingCount, 0),
    affectedLogicalNames: projects.reduce(
      (sum, project) => sum + project.affectedLogicalNames.length,
      0,
    ),
    correlatedResourceRecords: projects.reduce(
      (sum, project) => sum + project.correlatedResourceCount,
      0,
    ),
    matchedDiagnostics: projects.reduce((sum, project) => sum + project.matchedDiagnosticCount, 0),
    partialDiagnostics: projects.reduce((sum, project) => sum + project.partialDiagnosticCount, 0),
    unmatchedDiagnostics: projects.reduce(
      (sum, project) => sum + project.unmatchedDiagnosticCount,
      0,
    ),
  };
}

function markdownLink(label: string, url: string): string {
  return url ? `[${label}](${url})` : `${label} (source unavailable)`;
}

function uniqueOperations(
  resource: TargetRuleDiagnostic["correlatedResources"][number],
): TargetRuleDiagnostic["correlatedResources"][number]["operations"] {
  return [
    ...new Map(
      resource.operations.map((operation) => [
        [
          operation.operationDefinition,
          operation.operationName,
          operation.operationVerb,
          operation.operationKind,
          operation.operationPath,
          operation.operationQualifiedName,
          operation.operationColumn,
        ].join("|"),
        operation,
      ]),
    ).values(),
  ].sort((left, right) =>
    [
      left.operationName,
      left.operationVerb,
      left.operationDefinition,
      left.operationQualifiedName,
      left.operationColumn,
      left.operationPath,
    ]
      .join("|")
      .localeCompare(
        [
          right.operationName,
          right.operationVerb,
          right.operationDefinition,
          right.operationQualifiedName,
          right.operationColumn,
          right.operationPath,
        ].join("|"),
      ),
  );
}

function resourceScope(path: string): string {
  if (/\/billingProfiles\//i.test(path)) return "billing profile scope";
  if (/\/billingAccounts\//i.test(path)) return "billing account scope";
  if (/\/managementGroups\//i.test(path)) return "management group scope";
  if (/\/resourceGroups\//i.test(path)) return "resource group scope";
  if (/\/subscriptions\//i.test(path)) return "subscription scope";
  if (/\/providers\//i.test(path)) return "tenant or provider scope";
  return "custom scope";
}

function projectAggregateLink(project: ProjectResult, reportDirectory: string): string {
  const depth = project.projectRoot.split("/").length + 1;
  const suffix = reportDirectory === "resource-data" ? "" : `${reportDirectory}/`;
  return "../".repeat(depth) + `documentation/typespec-arm-resource-data/${suffix}README.md`;
}

function findingDetails(finding: TargetRuleDiagnostic): string {
  const resources =
    finding.correlatedResources.length === 0
      ? ["- No resolved resource records matched."]
      : finding.correlatedResources.flatMap((resource) => [
          `- ${markdownLink(
            `\`${resource.resourceType || "untyped resource"}\``,
            resource.authoredSource,
          )}`,
          `  - Scope: ${resourceScope(resource.resourceInstancePath)}`,
          `  - Resource instance path: \`${resource.resourceInstancePath}\``,
          "  - Operations:",
          ...(uniqueOperations(resource).length === 0
            ? ["    - No associated operations were resolved."]
            : uniqueOperations(resource).map(
                (operation) =>
                  `    - ${markdownLink(
                    `\`${operation.operationName}\``,
                    operation.operationDefinition,
                  )} — \`${operation.operationVerb.toUpperCase()}\` (${operation.operationKind})`,
              )),
        ]);
  if (finding.code === providerOrResourceRuleCode) {
    const operation = finding.operation;
    const location = finding.sourceFile
      ? `${finding.sourceFile}:${finding.line}:${finding.column}`
      : "source unavailable";
    return [
      `### ${finding.findingId}`,
      "",
      `**Operation:** ${markdownLink(
        `\`${operation?.qualifiedName ?? operation?.name ?? "unavailable"}\``,
        finding.sourceUrl,
      )}  `,
      `**Location:** ${markdownLink(`\`${location}\``, finding.sourceUrl)}  `,
      `**HTTP:** ${
        operation?.verb && operation.path
          ? `\`${operation.verb.toUpperCase()} ${operation.path}\``
          : "unavailable"
      }  `,
      `**Diagnostic (${finding.severity}, ${finding.diagnosticVariant ?? "unknown"}):** ${finding.message}  `,
      `**Correlation:** \`${finding.correlationState}\`${
        finding.correlationReason ? ` - ${finding.correlationReason}` : ""
      }  `,
      `**Recommendation (${finding.recommendation.kind}):** ${finding.recommendation.text}`,
      "",
      ...(operation?.httpResolutionError
        ? [`HTTP metadata could not be resolved: ${operation.httpResolutionError}`, ""]
        : []),
      ...(operation?.httpDiagnostics?.length
        ? [
            "**HTTP resolution diagnostics:**",
            "",
            ...operation.httpDiagnostics.map(
              (diagnostic) =>
                `- ${diagnostic.severity}: \`${diagnostic.code}\` — ${diagnostic.message}`,
            ),
            "",
          ]
        : []),
      "**Evidence:**",
      "",
      ...finding.recommendation.evidence.map((item) => `- ${item}`),
      "",
      "**Correlated resource records and operations:**",
      "",
      ...resources,
      "",
    ].join("\n");
  }
  return [
    `### ${finding.findingId}`,
    "",
    `**Logical resource name:** \`${finding.resourceName}\`  `,
    `**Diagnostic:** ${markdownLink(
      `\`${finding.sourceFile}:${finding.line}:${finding.column}\``,
      finding.sourceUrl,
    )}  `,
    `**Correlation:** \`${finding.correlationState}\`${
      finding.correlationReason ? ` - ${finding.correlationReason}` : ""
    }  `,
    `**Recommendation (${finding.recommendation.kind}):** ${finding.recommendation.text}`,
    "",
    "**Evidence:**",
    "",
    ...finding.recommendation.evidence.map((item) => `- ${item}`),
    "",
    "**Conflicting resources and operations:**",
    "",
    ...resources,
    "",
  ].join("\n");
}

export function createProjectReadme(project: ProjectResult): string {
  const rule = getRuleDefinition(project.analysis.ruleCode);
  return [
    `# ${rule.shortName} details`,
    "",
    `- Spec: \`${project.projectRoot}\``,
    `- Source commit: \`${project.sourceSha}\``,
    `- Status: \`${project.status}\``,
    `- Rule: \`${project.analysis.ruleCode}\``,
    `- Operation correlation: \`${project.analysis.operationCorrelationMode}\``,
    `- [Aggregate report](${projectAggregateLink(project, project.reportDirectory)})`,
    `- [Machine-readable diagnostics](diagnostics.json)`,
    "",
    rule.code === providerOrResourceRuleCode ? "## Findings" : "## Conflicts",
    "",
    ...(project.targetDiagnostics.length === 0
      ? ["- None", ""]
      : project.targetDiagnostics.flatMap((finding) => [findingDetails(finding)])),
  ].join("\n");
}

function projectList(
  projects: ProjectResult[],
  reportDirectory: string,
  file = "status.json",
): string {
  return projects.length === 0
    ? "- None"
    : projects
        .map(
          (project) =>
            `- [\`${project.projectRoot}\`](${link(project, file, reportDirectory)}) - ` +
            `\`${project.status}\``,
        )
        .join("\n");
}

export function createReadme(
  manifest: Manifest,
  reportDirectory = manifest.reportDirectory,
): string {
  const findings = manifest.projects.flatMap((project) => project.targetDiagnostics);
  const partial = findings.filter((finding) => finding.correlationState !== "matched");
  const failed = manifest.projects.filter(
    (project) =>
      project.status === "failed-compilation" ||
      project.status === "failed-analysis" ||
      project.status === "timed-out",
  );
  const zero = manifest.projects.filter((project) => project.status === "zero-resource");
  const skipped = manifest.projects.filter((project) => project.status === "skipped-client-only");
  const blocked = manifest.projects.filter(
    (project) => project.status === "blocked-rule-unavailable",
  );
  const summary = manifest.summary;
  const notIncluded = Math.max(
    manifest.inventory.discoveredArmProjects - manifest.projects.length,
    0,
  );
  const inventoryMissing = manifest.inventory.missingFromReportInventory.length;
  const incomplete =
    summary.failed +
      summary.timedOut +
      summary.skipped +
      summary.blocked +
      notIncluded +
      inventoryMissing >
    0;
  const operationRule = manifest.analysis.ruleCode === providerOrResourceRuleCode;
  const affectedSpecs =
    findings.length === 0
      ? ["- None", ""]
      : manifest.projects
          .filter((project) => project.targetDiagnostics.length > 0)
          .flatMap((project) => [
            `### \`${project.projectRoot}\`${operationRule ? ` — ${project.findingCount} finding(s), ${project.status}` : ""}`,
            "",
            ...project.targetDiagnostics.map((finding) => {
              const details = link(project, "README.md", reportDirectory);
              if (operationRule) {
                const operation = finding.operation;
                const http =
                  operation?.verb && operation.path
                    ? ` — \`${operation.verb.toUpperCase()} ${operation.path}\``
                    : "";
                return (
                  `- \`${operation?.qualifiedName ?? operation?.name ?? "operation unavailable"}\`` +
                  `${http} (${finding.findingId}; ${finding.diagnosticVariant ?? "unknown"}) — ` +
                  `[spec details](${details}) · ` +
                  `[finding details](${details}#${finding.findingId.toLowerCase()})`
                );
              }
              return (
                `- \`${finding.resourceName}\` (${finding.findingId}) — ` +
                `${finding.correlatedResources.length} resolved resources; ` +
                `[spec details](${details}) · ` +
                `[conflict details](${details}#${finding.findingId.toLowerCase()})`
              );
            }),
            "",
          ]);
  const provenance = manifest.armLibraryProvenance;
  const provenanceDetails = !provenance
    ? [
        "- ARM package provenance: not supplied; installed package version is recorded, but its source commit and artifact bytes are not independently verified.",
      ]
    : "kind" in provenance
      ? [
          "- ARM package provenance: locally built package, declared by the operator (no published package URL).",
          `- Declared local package version: \`${provenance.packageVersion}\``,
          `- Declared local tarball SHA-256: \`${provenance.packageSha256}\``,
          `- Declared local package source commit: \`${provenance.sourceCommit}\``,
          "- The tool checks the installed version and validates the supplied hash and commit formats; it does not independently verify the tarball, installed bytes, or source commit.",
        ]
      : [
          `- Declared ARM package URL: ${provenance.packageUrl}`,
          `- Declared ARM package version: \`${provenance.packageVersion}\``,
          `- Declared ARM package integrity: \`${provenance.packageIntegrity}\``,
          `- Declared ARM package SHA-256: \`${provenance.packageSha256}\``,
          `- Declared ARM pull request: \`#${provenance.pullRequest}\``,
          `- Declared ARM PR head: \`${provenance.prHeadSha}\``,
          "- The tool checks the installed version and validates the supplied provenance formats; it does not independently verify package bytes.",
        ];
  const sourceCommitOption =
    manifest.analysis.sourceCommitEvidence === "rule-baseline"
      ? ""
      : ` --arm-library-source-commit ${manifest.analysis.ruleSourceCommit}`;
  const provenanceOptions = !provenance
    ? ""
    : "kind" in provenance
      ? ` --arm-library-package-version ${provenance.packageVersion} --arm-library-package-sha256 ${provenance.packageSha256}`
      : ` --arm-library-package-url ${provenance.packageUrl} --arm-library-package-version ${provenance.packageVersion} --arm-library-package-integrity ${provenance.packageIntegrity} --arm-library-package-sha256 ${provenance.packageSha256} --arm-library-pr ${provenance.pullRequest} --arm-library-pr-head-sha ${provenance.prHeadSha}`;
  return [
    `# ${manifest.targetRule.shortName} report`,
    "",
    "## Source, rule, and tool metadata",
    "",
    `- Repository: \`${manifest.repository}\``,
    `- Source commit: \`${manifest.sourceSha}\``,
    `- Source timestamp: \`${manifest.sourceTimestamp}\``,
    `- Generation timestamp: \`${manifest.generationTimestamp}\``,
    `- Report ID: \`${manifest.reportId}\``,
    `- Source lock SHA-256: \`${manifest.sourceLockHash}\``,
    `- Report-branch lock SHA-256: \`${manifest.reportLockHash}\``,
    `- Report tool: \`${manifest.customTool.packageName}@${manifest.customTool.packageVersion}\``,
    `- Report tool reference commit: \`${manifest.customTool.referenceCommit}\``,
    `- Report tool source ref: \`${manifest.customTool.sourceCommit}\` (uncommitted tool changes are represented by the source hash)`,
    `- Report tool source SHA-256: \`${manifest.customTool.sourceHash}\``,
    `- Node.js: \`${manifest.nodeVersion}\``,
    `- pnpm: \`${manifest.pnpmVersion}\``,
    `- TypeSpec compiler: \`@typespec/compiler@${manifest.compilerVersion}\``,
    `- ARM library: \`@azure-tools/typespec-azure-resource-manager@${manifest.armLibraryVersion}\``,
    `- Ruleset: \`@azure-tools/typespec-azure-rulesets@${manifest.rulesetVersion}\``,
    `- Rule: \`${manifest.targetRule.code}\``,
    ...(operationRule
      ? [
          `- Rule documentation (draft source): https://github.com/Azure/typespec-azure/blob/${manifest.analysis.ruleSourceCommit}/packages/typespec-azure-resource-manager/src/rules/provider-or-resource-operation.md`,
          `- Published documentation URL (may be unavailable before release): ${manifest.targetRule.documentationUrl}`,
        ]
      : [`- Rule documentation: ${manifest.targetRule.documentationUrl}`]),
    `- Rule severity: \`${manifest.targetRule.severity}\``,
    `- Enabled by the installed ARM \`all\` ruleset: \`${manifest.targetRule.enabledByDefault}\``,
    `- Rule behavior verification commit: \`${manifest.targetRule.verifiedBehaviorCommit}\``,
    `- Selected rule source commit: \`${manifest.analysis.ruleSourceCommit}\` (${manifest.analysis.sourceCommitEvidence})`,
    `- Operation correlation mode: \`${manifest.analysis.operationCorrelationMode}\``,
    `- Linter execution: \`${manifest.analysis.linterConfiguration}\`; configured ruleset validated without running its other rules.`,
    ...provenanceDetails,
    "",
    "## Executive summary",
    "",
    operationRule
      ? `The selected rule emitted ${summary.diagnostics} diagnostics, retained as ${summary.findings} findings across ${summary.affected} affected projects, including any findings captured before a project failed.`
      : `The installed rule emitted ${summary.diagnostics} diagnostics, retained as ${summary.findings} ` +
        `deduplicated findings across ${summary.affected} affected projects and ` +
        `${summary.affectedLogicalNames} project-qualified logical resource names.`,
    "",
    `Correlation matched ${summary.matchedDiagnostics} findings, partially matched ` +
      `${summary.partialDiagnostics}, and left ${summary.unmatchedDiagnostics} unmatched.`,
    "",
    "## Coverage",
    "",
    `- Discovered projects: ${summary.discovered}`,
    `- Attempted projects: ${summary.attempted}`,
    `- Succeeded with findings: ${summary.succeededWithFindings}`,
    `- Succeeded clean: ${summary.clean}`,
    `- Zero-resource: ${summary.zeroResource}`,
    `- Failed compilation or analysis: ${summary.failed}`,
    `- Timed out: ${summary.timedOut}`,
    `- Skipped client-only: ${summary.skipped}`,
    `- Blocked because the installed toolchain lacks the rule: ${summary.blocked}`,
    `- Discovered projects not included in this report: ${notIncluded}`,
    `- Validation inventory projects missing from report discovery: ${inventoryMissing}`,
    `- Resolved resources: ${summary.resources}`,
    `- Resolved operations: ${summary.operations}`,
    `- Correlated resource records: ${summary.correlatedResourceRecords}`,
    "",
    `Validation inventory found ${manifest.inventory.configuredTypeSpecProjects} total TypeSpec ` +
      `projects and ${manifest.inventory.configuredArmProjects} ARM projects; Git-backed report ` +
      `discovery found ${manifest.inventory.discoveredArmProjects}.`,
    "",
    manifest.inventory.explanation,
    "",
    ...(inventoryMissing > 0
      ? [
          "Validation inventory projects not discovered by the report:",
          "",
          ...manifest.inventory.missingFromReportInventory.map((path) => `- \`${path}\``),
          "",
        ]
      : []),
    "## Affected specs",
    "",
    ...affectedSpecs,
    "## Unmatched or partially matched diagnostics",
    "",
    ...(partial.length === 0
      ? ["- None"]
      : partial.map(
          (finding) =>
            `- \`${finding.findingId}\` in \`${finding.projectRoot}\`: ` +
            `${finding.correlationReason ?? finding.correlationState}`,
        )),
    "",
    "## Failed and timed-out projects",
    "",
    projectList(failed, reportDirectory, "errors.md"),
    "",
    ...(blocked.length > 0
      ? ["Blocked projects:", "", projectList(blocked, reportDirectory), ""]
      : []),
    "## Zero-resource projects",
    "",
    projectList(zero, reportDirectory),
    "",
    "## Skipped client-only projects",
    "",
    projectList(skipped, reportDirectory),
    "",
    "## Machine-readable report",
    "",
    "- [Manifest](manifest.json)",
    "",
    "## Reproduction",
    "",
    "```powershell",
    `node eng/tools/typespec-arm-resource-data/cmd/typespec-arm-resource-data.js --root . --source-ref ${manifest.sourceSha} --tool-source-commit ${manifest.customTool.sourceCommit} --report-directory ${manifest.reportDirectory} --rule ${manifest.analysis.ruleCode}${sourceCommitOption}${provenanceOptions} --timeout 300 --concurrency 4 --resume`,
    "```",
    "",
    "## Limitations",
    "",
    incomplete
      ? `Coverage is incomplete: ${summary.failed} failed, ${summary.timedOut} timed out, ` +
        `${summary.skipped} client-only, ${summary.blocked} blocked, ${notIncluded} discovered but ` +
        `not included, and ${inventoryMissing} validation-inventory projects not discovered were ` +
        "not successfully assessed. They are not classified as clean."
      : "Every discovered project was assessed; no failed, timed-out, skipped, or blocked projects remain.",
    "",
    operationRule
      ? "Resource-shape classification is heuristic: GET list inference requires a registered terminal resource type, instance paths may be inferred without a registered model, singleton inference relies on registration, and explicit provider classification exempts path inference. `@Legacy.customAzureResource` alone does not register a model. Recommendations are conditional, require review, and have not been validated."
      : "Recommendations are derived from the resolved resources, associated operations, HTTP verbs, " +
        "and linked TypeSpec declarations. A recommendation is explicitly marked indeterminate when " +
        "that evidence does not establish one safe remediation.",
    "",
    "The generation timestamp is the only intentionally time-varying field in a rerun at the same " +
      "source, lockfile, tool source, and installed package versions.",
    "",
  ].join("\n");
}
