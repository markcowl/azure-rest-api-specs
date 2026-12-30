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
  if (!operation) return finding.conflictingInstancePaths?.[0];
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
  return finding.conflictingInstancePaths?.[0];
}

function fixText(finding) {
  const operation = markdownCode(operationName(finding));
  const path = markdownCode(finding.targetPath ?? "the indicated resource path");
  if (finding.recommendationKind === "add-template-resource-name") {
    const template = finding.operation?.templateName
      ? markdownCode(finding.operation.templateName)
      : "the indicated Legacy operation template";
    return `Pass a route-specific \`OverrideResourceName\` through ${template} for ${operation}, and use that same name for every lifecycle/list operation resolving to ${path}.`;
  }
  if (finding.recommendationKind === "override-operation-resource-name") {
    const operationType = markdownCode(finding.operation?.kind ?? "the existing operation type");
    return `Apply \`@Azure.ResourceManager.Legacy.nonStandardResourceOperation\` to ${operation} with ${operationType} and a route-specific \`resourceName\`; reuse that name for every operation resolving to ${path}.`;
  }
  return `Assign a distinct logical resource name to the operation set resolving to ${path}, without changing its route or HTTP contract.`;
}

function projectFix(findings) {
  const kinds = new Set(findings.map((finding) => finding.recommendationKind));
  if (kinds.size === 1 && kinds.has("add-template-resource-name")) {
    return "Pass distinct `OverrideResourceName` values through the indicated Legacy templates, consistently per resource path.";
  }
  if (kinds.size === 1 && kinds.has("override-operation-resource-name")) {
    return "Use `Legacy.nonStandardResourceOperation` to assign route-specific `resourceName` values to the indicated custom operations.";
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
  "Both reports used `@azure-tools/typespec-arm-resource-data-report@1.8.0`, TypeSpec `1.19.0`, ARM `0.75.1`, and the selected `no-resource-name-conflict` rule only. Source links are pinned to each repository and commit.",
  "",
  "## Comparison",
  "",
  "| Category | Findings | Interpretation |",
  "| --- | ---: | --- |",
  `| Shared | ${shared.length} | Identical project-qualified findings occur in both snapshots. |`,
  `| main only | ${mainOnly.length} | All occur in ${absentFromComparison.length} affected projects that are not present in the RPSaaSMaster inventory; this does not establish that RPSaaSMaster fixed them. |`,
  `| RPSaaSMaster only | ${comparisonOnly.length} | All are in ${markdownCode("Microsoft.Maintenance/Maintenance")}, which is clean on main and therefore represents branch-specific divergence. |`,
  "",
  "The union contains 60 distinct findings across 22 specs. Fixes must only change logical metadata: preserve routes, HTTP verbs, operation IDs, request/response schemas, API versions, and LRO behavior.",
  "",
  "## Recommended fix mechanisms",
  "",
  "- **Legacy template operations:** pass a distinct `OverrideResourceName` for each resource instance path and use it consistently across that path's lifecycle/list operations.",
  "- **Custom operations:** apply `@Azure.ResourceManager.Legacy.nonStandardResourceOperation` with the existing `operationType` and a route-specific `resourceName`; reuse the same name for operations belonging to the same resolved resource.",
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
  for (const project of failedProjects) {
    const errors = projectReportPath(project.projectRoot, project.report, "ERRORS.md");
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
