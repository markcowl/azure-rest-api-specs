import { createHash } from "node:crypto";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { dirname, join, posix, relative, resolve, sep } from "node:path";
import { parseArgs } from "node:util";

const { values } = parseArgs({
  options: {
    root: { type: "string", default: "." },
    "main-report": { type: "string" },
    "comparison-report": { type: "string" },
    "output-directory": { type: "string" },
  },
});

for (const option of ["main-report", "comparison-report", "output-directory"]) {
  if (!values[option]) throw new Error(`--${option} is required.`);
}

const root = resolve(values.root);
const mainReport = values["main-report"];
const comparisonReport = values["comparison-report"];
const outputDirectory = values["output-directory"];

function portablePath(value) {
  return value.split(sep).join("/");
}

function reportPath(report, ...parts) {
  return join(root, "documentation", "typespec-arm-resource-data", report, ...parts);
}

function projectReportPath(projectRoot, report, ...parts) {
  return join(root, projectRoot, report, ...parts);
}

function relativeLink(from, to) {
  return portablePath(relative(from, to));
}

function sha256(value) {
  return createHash("sha256").update(value).digest("hex");
}

function markdownCode(value) {
  return `\`${String(value).replaceAll("`", "\\`")}\``;
}

function branchLabel(manifest) {
  return manifest.repository === "Azure/azure-rest-api-specs" ? "main" : "RPSaaSMaster";
}

async function readReport(report) {
  const manifestText = await readFile(reportPath(report, "manifest.json"), "utf8");
  const manifest = JSON.parse(manifestText);
  const findings = [];
  for (const project of manifest.projects) {
    if (project.findingCount === 0) continue;
    const diagnostics = JSON.parse(
      await readFile(projectReportPath(project.projectRoot, report, "diagnostics.json"), "utf8"),
    );
    for (const finding of diagnostics) {
      const prefix = `https://github.com/${manifest.repository}/blob/${manifest.sourceSha}/`;
      if (!finding.sourceUrl?.startsWith(prefix)) {
        throw new Error(`Finding ${finding.findingId} has an invalid source link.`);
      }
      findings.push(finding);
    }
  }
  return {
    report,
    manifest,
    manifestSha256: sha256(manifestText),
    findings,
    label: branchLabel(manifest),
  };
}

function operationName(finding) {
  return finding.operation?.name ?? "the indicated operation";
}

function targetPath(finding) {
  const operation = finding.triggerOperation ?? finding.operation;
  if (!operation) {
    throw new Error(`Finding ${finding.findingId} has no trigger-operation evidence.`);
  }
  for (const resource of finding.correlatedResources ?? []) {
    if (
      resource.operations?.some(
        (candidate) =>
          candidate.operationDefinition === operation.definition &&
          candidate.operationName === operation.name,
      )
    ) {
      return resource.resourceInstancePath;
    }
  }
  throw new Error(
    `Finding ${finding.findingId} does not correlate trigger operation ${operation.name} to a resource path.`,
  );
}

function recommendedLogicalName(finding) {
  return new Map([
    ["NRNC-CA49989EB7A4", "RaiExternalSafetyProvider"],
    ["NRNC-074B9D98E2E0", "ApplyUpdateGrandParent"],
    ["NRNC-2E99435B7C92", "ApplyUpdateParent"],
    ["NRNC-7D40CFCC667A", "ConfigurationAssignmentParent"],
    ["NRNC-480F026D2F06", "PolicyRemediationResourceGroup"],
    ["NRNC-62D402899987", "PolicyAttestationSubscription"],
    ["NRNC-836C68F3BC81", "PolicyRemediationManagementGroup"],
    ["NRNC-923151AD0B18", "PolicyAttestationResourceGroup"],
    ["NRNC-F68EC7E0B51F", "PolicyRemediationSubscription"],
  ]).get(finding.findingId);
}

function fixText(finding) {
  const operation = markdownCode(operationName(finding));
  const path = markdownCode(finding.targetPath ?? "the indicated resource path");
  const suggestedName = recommendedLogicalName(finding);
  const nameGuidance = suggestedName
    ? ` using a logical name such as ${markdownCode(suggestedName)}`
    : "";
  if (finding.recommendationKind === "add-template-resource-name") {
    const template = finding.operation?.templateName
      ? markdownCode(finding.operation.templateName)
      : "the indicated Legacy operation template";
    const accountGuard =
      finding.findingId === "NRNC-CA49989EB7A4"
        ? " Keep `listByResourceGroup` and the existing `Accounts` lifecycle operations on `CognitiveServicesAccount`."
        : "";
    return `Pass a route-specific \`OverrideResourceName\` through ${template} for ${operation}${nameGuidance}, and use that same name for every operation, including actions, whose route resolves to ${path}.${accountGuard}`;
  }
  if (finding.recommendationKind === "override-operation-resource-name") {
    if (finding.projectRoot.includes("/Microsoft.Marketplace/")) {
      const decorator = markdownCode(
        `@armResourceRead(${finding.resourceName}, "<route-specific-name>")`,
      );
      return `Set the optional resource-name argument on the existing decorator for ${operation}, for example ${decorator}; reuse that name for every operation whose route resolves to ${path}.`;
    }
    const decorator = markdownCode(
      `@Azure.ResourceManager.Legacy.nonStandardResourceOperation(${finding.resourceName}, #{ operationType: "${finding.operation?.kind ?? "<existing-operation-type>"}", resourceName: "<route-specific-name>" })`,
    );
    return `Apply ${decorator} to ${operation}; reuse that name for every operation whose route resolves to ${path}.`;
  }
  return `Assign a distinct logical resource name to the operation set resolving to ${path}, without changing its route or HTTP contract.`;
}

function projectFix(findings) {
  const kinds = new Set(findings.map((finding) => finding.recommendationKind));
  if (findings.every((finding) => finding.projectRoot.includes("/Microsoft.Marketplace/"))) {
    return "Set distinct resource-name arguments on the existing `@armResourceRead` decorators, consistently per resource path.";
  }
  if (kinds.size === 1 && kinds.has("add-template-resource-name")) {
    return "Pass distinct `OverrideResourceName` values through the indicated Legacy templates, consistently per resource path.";
  }
  if (kinds.size === 1 && kinds.has("override-operation-resource-name")) {
    return "Use the complete `Legacy.nonStandardResourceOperation` form to assign route-specific `resourceName` values to the indicated custom operations.";
  }
  return "Use template `OverrideResourceName` arguments and `Legacy.nonStandardResourceOperation` overrides as indicated, consistently per resource path.";
}

function mergeFindings(reports) {
  const merged = new Map();
  for (const report of reports) {
    for (const finding of report.findings) {
      const key = `${finding.projectRoot}|${finding.findingId}`;
      const current = merged.get(key) ?? {
        projectRoot: finding.projectRoot,
        findingId: finding.findingId,
        resourceName: finding.resourceName,
        paths: finding.conflictingInstancePaths,
        targetPath: targetPath(finding),
        recommendationKind: finding.recommendation?.kind,
        operation: finding.triggerOperation,
        branches: {},
      };
      current.branches[report.label] = {
        repository: report.manifest.repository,
        sourceSha: report.manifest.sourceSha,
        sourceUrl: finding.sourceUrl,
        report: report.report,
      };
      merged.set(key, current);
    }
  }
  return [...merged.values()].sort(
    (left, right) =>
      left.projectRoot.localeCompare(right.projectRoot) ||
      left.findingId.localeCompare(right.findingId),
  );
}

function projectRows(findings, reports, outputPath) {
  const projects = new Map();
  for (const finding of findings) {
    const project = projects.get(finding.projectRoot) ?? {
      projectRoot: finding.projectRoot,
      findings: [],
      branches: new Map(),
    };
    project.findings.push(finding);
    for (const [label, branch] of Object.entries(finding.branches)) {
      project.branches.set(label, (project.branches.get(label) ?? 0) + 1);
      project[`${label}Report`] = branch.report;
    }
    projects.set(finding.projectRoot, project);
  }
  return [...projects.values()]
    .sort((left, right) => left.projectRoot.localeCompare(right.projectRoot))
    .map((project) => {
      const branchSummary = [...project.branches.entries()]
        .sort(([left], [right]) => left.localeCompare(right))
        .map(([label, count]) => `${label}: ${count}`)
        .join("; ");
      const evidence = reports
        .filter((report) => project.branches.has(report.label))
        .map((report) => {
          const target = projectReportPath(project.projectRoot, report.report, "README.md");
          return `[${report.label} details](${relativeLink(outputPath, target)})`;
        })
        .join(" · ");
      return {
        ...project,
        branchSummary,
        evidence,
        fix: projectFix(project.findings),
      };
    });
}

function statusCounts(manifest) {
  return Object.fromEntries(
    Object.entries(
      manifest.projects.reduce((counts, project) => {
        counts[project.status] = (counts[project.status] ?? 0) + 1;
        return counts;
      }, {}),
    ).sort(([left], [right]) => left.localeCompare(right)),
  );
}

function reportMetadata(report) {
  return {
    label: report.label,
    report: report.report,
    repository: report.manifest.repository,
    sourceSha: report.manifest.sourceSha,
    sourceTimestamp: report.manifest.sourceTimestamp,
    generationTimestamp: report.manifest.generationTimestamp,
    manifestSha256: report.manifestSha256,
    projectCount: report.manifest.projects.length,
    findingCount: report.findings.length,
    affectedProjectCount: new Set(report.findings.map((finding) => finding.projectRoot)).size,
    statusCounts: statusCounts(report.manifest),
    sourceLockHash: report.manifest.sourceLockHash,
    reportLockHash: report.manifest.reportLockHash,
    tool: report.manifest.customTool,
  };
}

const reports = await Promise.all([readReport(mainReport), readReport(comparisonReport)]);
const [main, comparison] = reports;
const findings = mergeFindings(reports);
const outputPath = reportPath(outputDirectory);
const projects = projectRows(findings, reports, outputPath);
const shared = findings.filter((finding) => finding.branches.main && finding.branches.RPSaaSMaster);
const mainOnly = findings.filter(
  (finding) => finding.branches.main && !finding.branches.RPSaaSMaster,
);
const comparisonOnly = findings.filter(
  (finding) => !finding.branches.main && finding.branches.RPSaaSMaster,
);
const mainProjects = new Map(
  main.manifest.projects.map((project) => [project.projectRoot, project]),
);
const comparisonProjects = new Map(
  comparison.manifest.projects.map((project) => [project.projectRoot, project]),
);
const comparisonOnlyAgainstMain = comparisonOnly.map((finding) => ({
  ...finding,
  mainStatus: mainProjects.get(finding.projectRoot)?.status ?? "not-present",
}));
const mainOnlyProjectRoots = new Set(mainOnly.map((finding) => finding.projectRoot));
const absentFromComparison = [...mainOnlyProjectRoots].filter(
  (projectRoot) => !comparisonProjects.has(projectRoot),
);
const failedProjects = reports.flatMap((report) =>
  report.manifest.projects
    .filter((project) => project.status.startsWith("failed") || project.status === "timed-out")
    .map((project) => ({ ...project, report: report.report, label: report.label })),
);
const toolVersions = new Set(reports.map((report) => report.manifest.customTool.packageVersion));
const compilerVersions = new Set(reports.map((report) => report.manifest.compilerVersion));
const armVersions = new Set(reports.map((report) => report.manifest.armLibraryVersion));
if (toolVersions.size !== 1 || compilerVersions.size !== 1 || armVersions.size !== 1) {
  throw new Error("Compared reports must use the same tool, compiler, and ARM library versions.");
}
const [toolVersion] = toolVersions;
const [compilerVersion] = compilerVersions;
const [armVersion] = armVersions;
const mainOnlyProjectCount = mainOnlyProjectRoots.size;
const mainOnlyInterpretation =
  absentFromComparison.length === mainOnlyProjectCount
    ? `All occur in ${absentFromComparison.length} affected projects that are not present in the RPSaaSMaster inventory; this does not establish that RPSaaSMaster fixed them.`
    : `${absentFromComparison.length} of ${mainOnlyProjectCount} affected projects are not present in the RPSaaSMaster inventory; absence does not establish that RPSaaSMaster fixed them.`;
const comparisonOnlyProjectRoots = new Set(comparisonOnly.map((finding) => finding.projectRoot));
const comparisonOnlyStatuses = new Set(
  comparisonOnlyAgainstMain.map((finding) => finding.mainStatus),
);
const comparisonOnlyInterpretation =
  comparisonOnlyProjectRoots.size === 1 && comparisonOnlyStatuses.size === 1
    ? `All are in ${markdownCode([...comparisonOnlyProjectRoots][0])}, which is ${markdownCode([...comparisonOnlyStatuses][0])} on main and therefore represents branch-specific divergence.`
    : `These findings occur in ${comparisonOnlyProjectRoots.size} affected projects; compare each project's main status in the machine-readable report before treating the difference as resolved or introduced.`;
const comparisonIncomplete = failedProjects.filter((project) => project.label === reports[1].label);
const comparisonOnlyLowerBound =
  comparisonIncomplete.length > 0
    ? ` This is a lower bound because ${comparisonIncomplete.length} RPSaaSMaster project failed compilation and could contain additional findings.`
    : "";

const comparisonJson = {
  schemaVersion: 1,
  reports: reports.map(reportMetadata),
  summary: {
    uniqueFindings: findings.length,
    sharedFindings: shared.length,
    mainOnlyFindings: mainOnly.length,
    comparisonOnlyFindings: comparisonOnly.length,
    affectedProjects: projects.length,
    mainOnlyAffectedProjectsAbsentFromComparison: absentFromComparison.length,
  },
  findings,
  failedProjects,
};

const lines = [
  "# no-resource-name-conflict main vs RPSaaSMaster",
  "",
  "## Source snapshots",
  "",
  "| Source | Commit | Projects | Findings | Coverage | Report |",
  "| --- | --- | ---: | ---: | --- | --- |",
  ...reports.map((report) => {
    const metadata = reportMetadata(report);
    const failed = Object.entries(metadata.statusCounts)
      .filter(([status]) => status.startsWith("failed") || status === "timed-out")
      .reduce((total, [, count]) => total + count, 0);
    const coverage = failed === 0 ? "complete" : `${failed} incomplete`;
    return `| ${report.label} (${markdownCode(report.manifest.repository)}) | ${markdownCode(report.manifest.sourceSha)} | ${metadata.projectCount} | ${metadata.findingCount} | ${coverage} | [generated report](${relativeLink(outputPath, reportPath(report.report, "README.md"))}) |`;
  }),
  "",
  `Both reports used ${markdownCode(`@azure-tools/typespec-arm-resource-data-report@${toolVersion}`)}, TypeSpec ${markdownCode(compilerVersion)}, ARM ${markdownCode(armVersion)}, and the selected ${markdownCode("no-resource-name-conflict")} rule only. Source links are pinned to each repository and commit.`,
  "",
  "## Comparison",
  "",
  "| Category | Findings | Interpretation |",
  "| --- | ---: | --- |",
  `| Shared | ${shared.length} | Identical project-qualified findings occur in both snapshots. |`,
  `| main only | ${mainOnly.length} | ${mainOnlyInterpretation} |`,
  `| RPSaaSMaster only | ${comparisonOnly.length} | ${comparisonOnlyInterpretation}${comparisonOnlyLowerBound} |`,
  "",
  `The union contains ${findings.length} distinct findings across ${projects.length} specs. Fixes must preserve routes, HTTP verbs, operation IDs, request/response schemas, API versions, and LRO behavior. Logical resource names can affect generated SDK type and collection names, so keep the already-shipped path on its existing name when possible and compare generated SDK output before accepting a client-facing rename.`,
  "",
  "## Recommended fix mechanisms",
  "",
  "- **Legacy template operations:** pass a distinct `OverrideResourceName` for each resource instance path and use it consistently across every operation on that path, including actions.",
  "- **Existing ARM resource decorators:** where an operation already uses `@armResourceRead` or another explicit ARM resource decorator, set its optional resource-name argument instead of stacking another decorator.",
  '- **Other custom operations:** apply the complete `@Azure.ResourceManager.Legacy.nonStandardResourceOperation(ResourceModel, #{ operationType: "...", resourceName: "..." })` form and reuse the same name for operations belonging to the same resolved resource.',
  "- **Do not suppress:** these conflicts represent ambiguous logical resource identities; resolve the metadata instead of suppressing the rule.",
  "",
  "## Affected specs",
  "",
  "| Spec | Findings | Recommended fix | Evidence |",
  "| --- | ---: | --- | --- |",
  ...projects.map(
    (project) =>
      `| ${markdownCode(project.projectRoot)} | ${project.branchSummary} | ${project.fix} | ${project.evidence} |`,
  ),
  "",
  "## Finding details",
  "",
];

for (const project of projects) {
  lines.push(`### ${markdownCode(project.projectRoot)}`, "", `${project.fix}`, "");
  for (const finding of project.findings) {
    const sources = Object.entries(finding.branches)
      .sort(([left], [right]) => left.localeCompare(right))
      .map(([label, branch]) => `[${label} source](${branch.sourceUrl})`)
      .join(" · ");
    lines.push(
      `- **${markdownCode(finding.findingId)} ${markdownCode(finding.resourceName)}:** ${sources}`,
      `  - Conflicting paths: ${finding.paths.map(markdownCode).join(" <> ")}`,
      `  - Fix: ${fixText(finding)}`,
    );
  }
  lines.push("");
}

lines.push("## Incomplete coverage", "");
if (failedProjects.length === 0) {
  lines.push("- None.");
} else {
  lines.push(
    "- Finding counts for any snapshot with an incomplete project are lower bounds; failed projects may contain additional violations.",
  );
  for (const project of failedProjects) {
    const errors = projectReportPath(project.projectRoot, project.report, "errors.md");
    lines.push(
      `- ${project.label}: [${markdownCode(project.projectRoot)}](${relativeLink(outputPath, errors)}) — ${markdownCode(project.status)}: ${project.error ?? "See linked evidence."}`,
    );
  }
}

lines.push(
  "",
  "## Reproduction",
  "",
  "```powershell",
  `node .github/scripts/compare-no-resource-name-conflict-reports.mjs --root . --main-report ${mainReport} --comparison-report ${comparisonReport} --output-directory ${outputDirectory}`,
  "```",
  "",
  "## Machine-readable comparison",
  "",
  "- [comparison.json](comparison.json)",
  "",
);

await mkdir(outputPath, { recursive: true });
await Promise.all([
  writeFile(join(outputPath, "README.md"), lines.join("\n")),
  writeFile(join(outputPath, "comparison.json"), `${JSON.stringify(comparisonJson, null, 2)}\n`),
]);

console.log(
  JSON.stringify({
    outputDirectory,
    uniqueFindings: findings.length,
    affectedProjects: projects.length,
    sharedFindings: shared.length,
    mainOnlyFindings: mainOnly.length,
    comparisonOnlyFindings: comparisonOnly.length,
    failedProjects: failedProjects.length,
    comparisonOnlyAgainstMain: comparisonOnlyAgainstMain.map((finding) => ({
      projectRoot: finding.projectRoot,
      findingId: finding.findingId,
      mainStatus: finding.mainStatus,
    })),
  }),
);
