import { readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const directory = dirname(fileURLToPath(import.meta.url));
const manifest = JSON.parse(
  await readFile(join(directory, "manifest.json"), "utf8"),
);
const { projects, summary } = manifest;
const findings = projects.flatMap((project) => project.targetDiagnostics);
const affected = projects.filter((project) => project.findingCount > 0);
const variants = [
  ["unregistered-resource", "Unregistered resource"],
  ["missing-resource", "Resource-shaped"],
  ["unclassified", "Unclassified"],
  ["mixed-registration", "Mixed registration"],
  ["unknown", "Other"],
];
const countVariants = (items) =>
  variants.map(
    ([variant]) =>
      items.filter(
        (finding) => (finding.diagnosticVariant ?? "unknown") === variant,
      ).length,
  );
const totals = countVariants(findings);
const skipped = projects.filter(
  (project) => project.status === "skipped-client-only",
);
const incomplete = projects.filter((project) =>
  [
    "failed-compilation",
    "failed-analysis",
    "timed-out",
    "blocked-rule-unavailable",
  ].includes(project.status),
);
const notIncluded = manifest.inventory.discoveredArmProjects - projects.length;

if (
  manifest.targetRule.code !==
    "@azure-tools/typespec-azure-resource-manager/provider-or-resource-operation" ||
  projects.length !== summary.discovered ||
  affected.length !== summary.affected ||
  findings.length !== summary.findings ||
  totals.reduce((sum, count) => sum + count, 0) !== summary.findings ||
  skipped.length !== summary.skipped ||
  incomplete.length !== summary.failed + summary.timedOut + summary.blocked ||
  notIncluded < 0
) {
  throw new Error("Report manifest has inconsistent coverage or findings.");
}

const relativeProjectFile = (project, file) =>
  `../../../${project.projectRoot}/${manifest.reportDirectory}/${file}`;
const lines = [
  "# Provider or resource operation: executive summary",
  "",
  `The draft rule reported **${summary.findings} findings in ${summary.affected} ARM projects** ` +
    `at source commit [\`${manifest.sourceSha}\`](https://github.com/Azure/azure-rest-api-specs/tree/${manifest.sourceSha}).`,
  "",
  `The analysis attempted ${summary.attempted} of ${manifest.inventory.discoveredArmProjects} discovered ARM projects. ` +
    `${summary.succeededWithFindings} succeeded with findings, ${summary.clean} succeeded clean, ` +
    `and ${summary.zeroResource} had no resolved resources or findings.`,
  "",
  "## Findings by diagnostic",
  "",
  "| Diagnostic | Findings |",
  "| --- | ---: |",
  ...variants.map(([, label], index) => `| ${label} | ${totals[index]} |`),
  "",
  "## Affected specs",
  "",
  "Each spec link opens the operation-level diagnostics, source links, evidence, and conditional recommended fixes.",
  "",
  "| Spec | Total | Unregistered resource | Resource-shaped | Unclassified | Mixed | Other |",
  "| --- | ---: | ---: | ---: | ---: | ---: | ---: |",
  ...affected.map((project) => {
    const counts = countVariants(project.targetDiagnostics);
    if (
      counts.reduce((sum, count) => sum + count, 0) !== project.findingCount
    ) {
      throw new Error(`Finding count mismatch for ${project.projectRoot}.`);
    }
    return (
      `| [\`${project.projectRoot}\`](${relativeProjectFile(project, "README.md")}) ` +
      `| ${project.findingCount} | ${counts.join(" | ")} |`
    );
  }),
  "",
  "## Coverage and limitations",
  "",
  `- ${summary.failed} failed, ${summary.timedOut} timed out, ${summary.blocked} were blocked, ` +
    `${summary.skipped} client-only projects were skipped, and ${notIncluded} discovered projects were not included.`,
  `- The validation inventory has ${manifest.inventory.configuredTypeSpecProjects} TypeSpec projects ` +
    `and ${manifest.inventory.configuredArmProjects} ARM projects; ` +
    `${manifest.inventory.missingFromReportInventory.length} ARM projects are missing from report discovery.`,
  `- Resource resolution identified ${summary.resources} resources and ${summary.operations} operations.`,
  `- Exact semantic-operation correlation matched ${summary.matchedDiagnostics} findings, ` +
    `partially matched ${summary.partialDiagnostics}, and left ${summary.unmatchedDiagnostics} unmatched. ` +
    "Unmatched does not mean an operation is provider-scoped.",
  "- Route inference is heuristic. Review intended operation semantics and validate every suggested fix.",
  "- For a resource operation, associate the appropriate ARM resource operation decorator or template with a registered model. " +
    "`@Legacy.customAzureResource` alone does not register a model.",
  "- Use `@providerOperation` or a provider operation template only for genuine provider operations; " +
    "adding it does not fix an unregistered resource association.",
  "",
  "### Skipped client-only projects",
  "",
  ...(skipped.length
    ? skipped.map(
        (project) =>
          `- [\`${project.projectRoot}\`](${relativeProjectFile(project, "status.json")})`,
      )
    : ["- None"]),
  "",
  "### Failed, timed-out, or blocked projects",
  "",
  ...(incomplete.length
    ? incomplete.map(
        (project) =>
          `- [\`${project.projectRoot}\`](${relativeProjectFile(project, "status.json")}) — \`${project.status}\``,
      )
    : ["- None"]),
  "",
  "## Provenance and reproduction",
  "",
  `- [Draft rule documentation](https://github.com/Azure/typespec-azure/blob/${manifest.analysis.ruleSourceCommit}/packages/typespec-azure-resource-manager/src/rules/provider-or-resource-operation.md)`,
  "- [Full generated report](README.md) and [machine-readable manifest](manifest.json). " +
    "GitHub may truncate the full README preview; this summary links every affected spec.",
  `- Analysis tool source commit: \`${manifest.customTool.sourceCommit}\`; ` +
    `ARM package SHA-256: \`${manifest.armLibraryProvenance.packageSha256}\`.`,
  "- To regenerate this summary from the existing manifest, run:",
  "",
  "```powershell",
  `node documentation\\typespec-arm-resource-data\\${manifest.reportDirectory}\\generate-summary.mjs`,
  "```",
  "",
];

await writeFile(join(directory, "SUMMARY.md"), lines.join("\n"));
