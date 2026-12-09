import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFile, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { NodeHost, resolveCompilerOptions } from "@typespec/compiler";
import { discoverProjects } from "../../../eng/tools/typespec-arm-resource-data/src/discovery.ts";
import { sha256 } from "../../../eng/tools/typespec-arm-resource-data/src/report.ts";
import { validateGeneratedReport } from "../../../eng/tools/typespec-arm-resource-data/src/runner.ts";

const directory = dirname(fileURLToPath(import.meta.url));
const root = resolve(directory, "../../..");
const require = createRequire(join(root, ".github", "shared", "package.json"));
const { parseAllDocuments } = require("yaml");
const manifestPath = join(directory, "manifest.json");
const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
const clientDirectory = `${manifest.reportDirectory}_client-contexts`;
const clientPath = join(root, "documentation", "typespec-arm-resource-data", clientDirectory, "manifest.json");
const clients = JSON.parse(await readFile(clientPath, "utf8"));
const git = (...args) => execFileSync("git", args, { cwd: root, encoding: "utf8", maxBuffer: 100 * 1024 * 1024 });
function normalizeMarkdown(text) {
  let fenced = false;
  return text.split("\n").map((line) => {
    if (line.startsWith("```")) fenced = !fenced;
    return !fenced && / {2,}$/.test(line) ? `${line.trimEnd()}<br>` : line.trimEnd();
  }).join("\n");
}
for (const dataset of [manifest, clients]) {
  for (const project of dataset.projects) {
    if (!project.outputHashes.readmeMd) continue;
    const output = join(root, project.projectRoot, dataset.reportDirectory);
    const readme = normalizeMarkdown(await readFile(join(output, "README.md"), "utf8"));
    await writeFile(join(output, "README.md"), readme);
    project.outputHashes.readmeMd = sha256(readme);
    project.outputHashes.statusJson = "";
    project.outputHashes.statusJson = sha256(`${JSON.stringify(project, null, 2)}\n`);
    await writeFile(join(output, "status.json"), `${JSON.stringify(project, null, 2)}\n`);
  }
}
function lockedPackages(text) {
  return parseAllDocuments(text).map((document) => {
    assert.equal(document.errors.length, 0);
    return Object.keys(document.toJS().packages ?? {}).sort();
  });
}
assert.deepEqual(
  lockedPackages(git("show", `${manifest.sourceSha}:pnpm-lock.yaml`)),
  lockedPackages(await readFile(join(root, "pnpm-lock.yaml"), "utf8")),
);
const projects = await discoverProjects(root);
assert.deepEqual(projects.map((project) => project.root).sort(), manifest.projects.map((project) => project.projectRoot).sort());
assert.equal(manifest.inventory.missingFromReportInventory.length, 0);
assert.equal(manifest.inventory.reportOnlyProjects.length, 0);
assert.equal(manifest.summary.skipped, clients.projects.length);
assert.deepEqual(
  manifest.projects.filter((project) => project.status === "skipped-client-only").map((project) => project.projectRoot).sort(),
  clients.projects.map((project) => project.projectRoot).sort(),
);
const configuration = [];
for (const project of projects) {
  const [options, diagnostics] = await resolveCompilerOptions(NodeHost, {
    entrypoint: resolve(root, project.main ?? project.client),
    cwd: resolve(root, project.root),
  });
  configuration.push({
    project: project.root,
    configUrl: `https://github.com/Azure/azure-rest-api-specs/blob/${manifest.sourceSha}/${project.tspconfig}`,
    entrypoint: project.main ?? project.client,
    classification: project.classification,
    orderedProfiles: options.linterRuleSet?.extends ?? [],
    explicitEnable: options.linterRuleSet?.enable?.[manifest.analysis.ruleCode] ?? null,
    explicitDisable: options.linterRuleSet?.disable?.[manifest.analysis.ruleCode] ?? null,
    diagnostics: diagnostics.map(({ code, severity, message }) => ({ code, severity, message })),
  });
}
const files = git("ls-files", "-z", "--", "specification/**/*.tsp").split("\0").filter(Boolean);
const suppressions = [];
for (const file of files) {
  const source = await readFile(join(root, file), "utf8");
  source.split(/\r?\n/).forEach((line, index) => {
    if (line.includes("#suppress") && line.includes(manifest.analysis.ruleCode)) {
      suppressions.push({
        file, line: index + 1, text: line,
        sourceUrl: `https://github.com/Azure/azure-rest-api-specs/blob/${manifest.sourceSha}/${file}#L${index + 1}`,
      });
    }
  });
}
const profileCounts = [...Map.groupBy(configuration, (project) => JSON.stringify(project.orderedProfiles))]
  .map(([profiles, projects]) => ({ profiles: JSON.parse(profiles), projects: projects.length }));
await writeFile(join(directory, "configuration-inventory.json"), `${JSON.stringify({
  sourceSha: manifest.sourceSha,
  validationProjects: manifest.inventory.configuredTypeSpecProjects,
  armProjects: projects.length,
  armProjectsOutsideResourceManagerFolders: projects.filter((project) => !project.root.includes("/resource-manager/")).length,
  profileCounts,
  configurationsOutsideCentralResourceManagerProfile: configuration.filter((project) => !project.orderedProfiles.includes("@azure-tools/typespec-azure-rulesets/resource-manager")).map((project) => project.project),
  suppressions,
  projects: configuration,
}, null, 2)}\n`);
const changed = git("diff", "--name-only", "-z", manifest.sourceSha, "--", "specification").split("\0").filter(Boolean);
assert.equal(changed.filter((file) => !file.includes(`/${manifest.reportDirectory}/`) && !file.includes(`/${clientDirectory}/`)).length, 0);
const findings = manifest.projects.flatMap((project) => project.targetDiagnostics);
assert.equal(new Set(findings.map((finding) => finding.findingId)).size, findings.length);
for (const finding of findings) {
  assert.ok(finding.suggestedFix);
  assert.ok(finding.sourceUrl.startsWith(`https://github.com/Azure/azure-rest-api-specs/blob/${manifest.sourceSha}/`));
  const source = (await readFile(join(root, finding.sourceFile), "utf8")).replaceAll("\r\n", "\n");
  const declaration = finding.lro?.declaration.replaceAll("\r\n", "\n");
  assert.ok(declaration?.includes(finding.operation.name));
  const offset = source.indexOf(declaration);
  assert.ok(offset >= 0);
  const firstLine = source.slice(0, offset).split("\n").length;
  assert.ok(finding.line >= firstLine && finding.line < firstLine + declaration.split("\n").length);
}
const primaryFailed = manifest.summary.failed + manifest.summary.timedOut + manifest.summary.blocked;
const clientFailed = clients.summary.failed + clients.summary.timedOut + clients.summary.blocked;
const assessed = manifest.summary.attempted - primaryFailed + clients.summary.attempted - clientFailed;
const sourceLinks = new Set(findings.map((finding) =>
  `${finding.sourceFile}:${finding.line}:${finding.column}:${finding.diagnosticVariant}`,
));
const validation = [
  "# Coverage and validation",
  "",
  `Pinned source: \`${manifest.sourceSha}\`. Discovered ${projects.length} ARM projects from ${manifest.inventory.configuredTypeSpecProjects} repository TypeSpec configurations, including ${projects.filter((project) => !project.root.includes("/resource-manager/")).length} ARM projects outside resource-manager folders.`,
  "",
  `Primary report: ${manifest.summary.attempted} main-bearing projects attempted, ${primaryFailed} failed/timed-out/blocked, and ${manifest.summary.skipped} client-only entrypoints skipped by the standard workflow.`,
  "",
  `Supplemental client-context report: ${clients.summary.attempted} aggregate entrypoints attempted, ${clientFailed} failed/timed-out/blocked, ${clients.summary.findings} context diagnostic(s). Combined successful compilation-context coverage: ${assessed}/${projects.length}. Aggregate contexts overlap imported services and are not disjoint API inventories.`,
  "",
  `The primary report contains ${manifest.summary.diagnostics} raw diagnostics and ${manifest.summary.findings} project-qualified findings in ${manifest.summary.affected} projects. These correspond to ${sourceLinks.size} distinct authored operation/location/variant identities across primary projects. Source links, stable IDs, report hashes, arithmetic, relative links, and exact discovery reconciliation were checked. Existing suppressions for this rule: ${suppressions.length}.`,
  "",
  "## Commands and outcomes",
  "",
  "- `mise exec node@26.13.0 pnpm@12.6.0 -- pnpm --dir eng\\tools\\typespec-arm-resource-data run check` — passed: build/type-check, lint, formatting, and common-tool regression tests with coverage. One existing runtime-dependent test was skipped; the LRO positive/negative fixture ran.",
  "- `node eng\\tools\\typespec-validation\\cmd\\tsv.js --all --dry-run` — passed: 624 repository project configurations discovered. This is inventory discovery, not a claim that full normal TSV validation passed.",
  `- \`node eng\\tools\\typespec-arm-resource-data\\cmd\\typespec-arm-resource-data.js --rule lro-response-mismatch --source-ref ${manifest.sourceSha} --tool-source-commit ${manifest.customTool.sourceCommit} --report-directory ${manifest.reportDirectory} --concurrency 4 --timeout 300\` — report generated; per-project outcomes are preserved in the manifest.`,
  `- \`node documentation\\typespec-arm-resource-data\\${manifest.reportDirectory}\\client-contexts.mjs\` — supplemental report generated using common workers, with 300-second timeout and one 600-second retry for timeouts.`,
  "- Released ARM package SHA-512 and installed rule byte comparison — passed; see package-provenance.json.",
  "- Locked package-version-set comparison — passed: no package versions added, removed, or upgraded; one report-tool workspace importer added.",
  "- Same-input API Management recompilation with the pinned source/tool commits — passed: all per-project output hashes were identical, with the full 507-project aggregate inventory retained.",
  "- Final rendering preserves Markdown hard breaks as `<br>` without trailing whitespace, then recomputes project/aggregate hashes and invokes the common report validator.",
  "- Normal all-rule validation, SDK generation, and emitted-API comparison — not run for this read-only diagnostic report. No API inputs changed and emitters were disabled. These checks are required for later service fixes and final enablement.",
  "",
  "## Reproduction",
  "",
  "Run the primary README command, then client-contexts.mjs, then this finalize.mjs wrapper. The wrappers use the common discovery, compiler-worker, report-generation, and report-validation APIs. Do not mix outputs from different source snapshots or package/tool hashes.",
  "",
  "## Limitations",
  "",
  primaryFailed + clientFailed > 0
    ? `Coverage is incomplete: ${primaryFailed} primary and ${clientFailed} supplemental failed/timed-out/blocked contexts remain. They are not clean results; follow the linked error reports.`
    : "Every discovered configuration was compiled through its main or supplemental client entrypoint; no failed, timed-out, or blocked compilation contexts remain.",
  "",
  "This is not an all-version projection audit or proof that unregistered/unrecognized LRO patterns satisfy the policy. Suggested fixes have not been applied to service specs or verified against service runtime contracts.",
  "",
].join("\n");
await writeFile(join(directory, "VALIDATION.md"), validation);
let readme = await readFile(join(directory, "README.md"), "utf8");
readme = readme.replace(/^- ARM package provenance: .*$/m, "- ARM package provenance: release integrity and installed rule bytes independently verified after evaluation; see [package provenance](package-provenance.json). The rule behavior commit is not claimed as the package build commit.");
const marker = "<!-- report-review-links -->";
if (readme.includes(marker)) readme = readme.slice(0, readme.indexOf(marker));
const introduction = "<!-- review-introduction -->";
readme = readme.replace(/<!-- review-introduction -->[\s\S]*?<!-- \/review-introduction -->/g, "");
const titleEnd = readme.indexOf("\n");
readme = readme.slice(0, titleEnd) + `\n\n${introduction}\n**${manifest.summary.findings} rule findings in ${manifest.summary.affected} specs; ${assessed}/${projects.length} configuration contexts compiled successfully.** Every finding has immutable source links, observed/expected types, and a suggested fix in its per-spec detail page.\n\n[Policy and staged rollout](POLICY.md) | [Coverage and validation](VALIDATION.md) | [Review blockers](REVIEW-BLOCKERS.md)\n\n**Review before fixing:** Cost Management's existing 200/204 response contract and Device Registry's intentional typed polling result need service/rule review; do not mechanically delete responses or result data. No service fixes or production ruleset enablement were applied.\n<!-- /review-introduction -->\n\n` + readme.slice(titleEnd).trim() + "\n";
readme += `\n${marker}\n\n## Review and next steps\n\n[Policy and staged rollout](POLICY.md) | [Coverage and validation](VALIDATION.md) | [Configuration and suppression inventory](configuration-inventory.json) | [Package provenance](package-provenance.json) | [Client-only aggregate contexts](../${clientDirectory}/README.md)\n\nCombined successful configuration coverage is ${assessed}/${projects.length}; primary findings are ${manifest.summary.findings} across ${manifest.summary.affected} projects. No spec fixes or ruleset enablement were applied.\n`;
readme = normalizeMarkdown(readme);
await writeFile(join(directory, "README.md"), readme);
manifest.aggregateOutputHashes.readmeMd = sha256(readme);
await writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
const clientReadmePath = join(root, "documentation", "typespec-arm-resource-data", clientDirectory, "README.md");
const clientReadme = normalizeMarkdown((await readFile(clientReadmePath, "utf8")).replace(
  /^- ARM package provenance: .*$/m,
  `- ARM package provenance: independently verified after evaluation; see [release-byte evidence](../${manifest.reportDirectory}/package-provenance.json).`,
));
await writeFile(clientReadmePath, clientReadme);
clients.aggregateOutputHashes.readmeMd = sha256(clientReadme);
await writeFile(clientPath, `${JSON.stringify(clients, null, 2)}\n`);
await validateGeneratedReport(root, manifest);
await validateGeneratedReport(root, clients);
console.log(JSON.stringify({ primary: manifest.summary, clients: clients.summary, assessed, projects: projects.length, suppressions: suppressions.length, uniqueSourceFindings: sourceLinks.size }, null, 2));
