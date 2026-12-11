import { createHash } from "node:crypto";
import { readFile, stat, writeFile } from "node:fs/promises";
import { join, relative, resolve } from "node:path";
import { pathToFileURL } from "node:url";

function option(name) {
  const index = process.argv.indexOf(`--${name}`);
  if (index < 0 || !process.argv[index + 1])
    throw new Error(`Missing --${name}.`);
  return process.argv[index + 1];
}
const root = resolve(option("root"));
const artifacts = resolve(option("artifacts"));
const reportId = option("report");
const directory = join(
  root,
  "documentation/typespec-arm-resource-data",
  reportId,
);
const manifest = JSON.parse(
  await readFile(join(directory, "manifest.json"), "utf8"),
);
const supplement = JSON.parse(
  await readFile(join(artifacts, "operation-client-supplement.json"), "utf8"),
);
const inventory = JSON.parse(
  await readFile(join(artifacts, "operation-suppressions-dryrun.json"), "utf8"),
);
const prototypes = JSON.parse(
  await readFile(join(artifacts, "operation-fix-prototypes.json"), "utf8"),
);
const provenance = JSON.parse(
  await readFile(
    join(artifacts, "operation-toolchain-provenance.json"),
    "utf8",
  ),
);
const sha256 = (value) => createHash("sha256").update(value).digest("hex");
const link = (path) => relative(directory, path).replaceAll("\\", "/");
const successful = (status) =>
  status.startsWith("succeeded") || status === "zero-resource";
if (
  manifest.projects.length !== manifest.inventory.discoveredArmProjects ||
  manifest.inventory.missingFromReportInventory.length ||
  manifest.inventory.reportOnlyProjects.length ||
  manifest.projects.some(
    (item) => !successful(item.status) && item.status !== "skipped-client-only",
  ) ||
  supplement.projects.some((item) => !successful(item.status)) ||
  supplement.projects.length !==
    manifest.projects.filter((item) => item.status === "skipped-client-only")
      .length
) {
  throw new Error("Complete primary and supplemental coverage is required.");
}
if (
  manifest.sourceSha !== supplement.sourceSha ||
  manifest.sourceSha !== inventory.sourceSha
) {
  throw new Error("Report and suppression inventory source revisions differ.");
}
const { validateGeneratedReport } = await import(
  pathToFileURL(
    join(root, "eng/tools/typespec-arm-resource-data/src/runner.ts"),
  ).href
);
await validateGeneratedReport(root, manifest);
const supplementalHashes = [];
for (const project of supplement.projects) {
  const output = join(root, project.projectRoot, `Supplemental_${reportId}`);
  for (const [file, key] of [
    ["resources.csv", "resourcesCsv"],
    ["operations.csv", "operationsCsv"],
    ["diagnostics.json", "diagnosticsJson"],
    ["README.md", "readmeMd"],
  ]) {
    const expected = project.outputHashes[key];
    if (!expected) {
      if (file !== "README.md")
        throw new Error(
          `Missing required supplemental hash: ${project.projectRoot}/${file}`,
        );
      continue;
    }
    const actual = sha256(await readFile(join(output, file)));
    if (actual !== expected)
      throw new Error(
        `Supplemental output changed: ${project.projectRoot}/${file}`,
      );
    supplementalHashes.push({ path: link(join(output, file)), sha256: actual });
  }
  const status = structuredClone(project);
  status.outputHashes.statusJson = "";
  if (
    sha256(JSON.stringify(status, null, 2) + "\n") !==
    project.outputHashes.statusJson
  ) {
    throw new Error(
      `Supplemental status hash mismatch: ${project.projectRoot}`,
    );
  }
}
const primary = manifest.projects.flatMap((item) => item.targetDiagnostics);
const supplemental = supplement.projects.flatMap(
  (item) => item.targetDiagnostics,
);
if (inventory.rawDiagnostics !== primary.length + supplemental.length) {
  throw new Error(
    "Suppression inventory does not reconcile all diagnostic instances.",
  );
}
for (const finding of [...primary, ...supplemental]) {
  if (
    !finding.sourceUrl?.startsWith(
      `https://github.com/Azure/azure-rest-api-specs/blob/${manifest.sourceSha}/`,
    )
  ) {
    throw new Error(
      `Finding lacks an immutable source link: ${finding.findingId}`,
    );
  }
}
const variants = [
  "missing-resource-decorator",
  "missing-provider-decorator",
  "invalid-provider-verb",
  "invalid-operation-type",
];
const count = (items, variant) =>
  items.filter((item) => item.diagnosticVariant === variant).length;
const sampleSource = `https://github.com/Azure/azure-rest-api-specs/blob/${manifest.sourceSha}/specification/advisor/resource-manager/Microsoft.Advisor/Advisor/routes.tsp`;
const guide = [
  "# Operation decorator migration report",
  "",
  `**${inventory.uniqueOperations} authored operations in ${inventory.files} files need review.** ` +
    `The primary scan compiled ${manifest.summary.attempted} main-bearing projects; ` +
    `a separate pass compiled all ${supplement.projects.length} legacy client-only aggregators. ` +
    `Together these cover all ${manifest.inventory.discoveredArmProjects} discovered ARM projects with no failed or timed-out compilation.`,
  "",
  `The primary scan reported ${primary.length} diagnostic instances and the supplemental pass reported ${supplemental.length}. ` +
    "Aggregator imports and multiple diagnostic variants can repeat the same authored operation; the operation count above is deduplicated using parsed declaration locations, not project counts.",
  "",
  "## Findings and proposed fixes",
  "",
  "[Full primary project index and finding details](README.md) · " +
    "[Supplemental client-only coverage](CLIENT-COVERAGE.md) · " +
    "[Concrete fix experiments](FIX-PROTOTYPES.md) · " +
    "[Machine-readable operation inventory](operation-inventory.json)",
  "",
  "Each finding detail retains its exact diagnostic, immutable authored-source link, semantic correlation result, and conditional remediation. " +
    "Unmatched resource correlations are retained: a route or operation name alone is not proof of the correct resource association.",
  "",
  "| Primary instances | Supplemental instances | Diagnostic |",
  "| ---: | ---: | --- |",
  ...variants.map(
    (variant) =>
      `| ${count(primary, variant)} | ${count(supplemental, variant)} | ${variant} |`,
  ),
  "",
  "Recommended remediation order:",
  "",
  `1. **Register the correct resource operation.** For example, [Advisor configuration PUT](${sampleSource}#L39) can be annotated with ` +
    "`@armResourceCreateOrUpdate(ConfigData)`, and its list operation with `@armResourceList(ConfigData)`, only after confirming the resource model and scope. " +
    "The experiments clear the lint warning and preserve generated OpenAPI, but ConfigData remains unregistered; this is not a complete resource-model migration.",
  `2. **Register genuine provider operations without changing the verb.** For [Advisor generation-status polling](${sampleSource}#L138), ` +
    "`@armResourceCollectionAction` clears the warning with identical projected documents. Provider classification still needs service-owner confirmation. " +
    "The pinned release does not expose a public `@providerOperation` decorator; do not propose an unavailable decorator as an immediately usable fix.",
  '3. **Correct generic operation metadata.** Use the kind matching the published verb; HEAD requires `operationType: "checkExistence"`. ' +
    "Review every generic decorator on the operation, including one alongside an otherwise valid public decorator.",
  "4. **Review provider verb conflicts as contract decisions.** The rule permits GET/POST provider operations. " +
    "Do not automatically convert an existing PUT/PATCH/DELETE/HEAD API to GET/POST or relabel a resource operation as provider just to silence lint.",
  "",
  "Six representative Advisor edits cleared their target diagnostic with zero compiler/emitter errors, unchanged HTTP fingerprints for 39 authored operations, " +
    "and identical complete OpenAPI hashes across five versions. A provider-decorated PUT negative control correctly retained a diagnostic. " +
    "These experiments do not establish resource-registration correctness or SDK equivalence; consult the full conditions in the linked evidence before applying a fix.",
  "",
  "## Rule and toolchain provenance",
  "",
  `- Source snapshot: [Azure/azure-rest-api-specs ${manifest.sourceSha}](https://github.com/Azure/azure-rest-api-specs/commit/${manifest.sourceSha}).`,
  "- Rule PR: [Azure/typespec-azure#5895](https://github.com/Azure/typespec-azure/pull/5895), targeting `release/december-2026`; " +
    "the exact analyzed implementation is [a679959957692c8dcd7244e9ee177b2fcd9c8603](https://github.com/Azure/typespec-azure/commit/a679959957692c8dcd7244e9ee177b2fcd9c8603).",
  `- Shared report tool: [${manifest.customTool.sourceCommit}](https://github.com/markcowl/azure-rest-api-specs/commit/${manifest.customTool.sourceCommit}), version ${manifest.customTool.packageVersion}.`,
  "- The rule was explicitly enabled: ARM `all` now disables it by default. This is measured compiler lint output, not a text search for missing decorators.",
  "- Analysis uses the exact locally packed ARM/Azure.Core 0.75.0 and compatible compiler/HTTP/OpenAPI 1.19.0, REST/versioning/streams 0.89.0. " +
    "The source snapshot declares ARM 0.74.0/compiler 1.18.0. Analysis-only dependency overrides and lock changes are not service changes and must not enter the suppression PR.",
  `- Source lock SHA-256: \`${manifest.sourceLockHash}\`. Analysis lock SHA-256: \`${manifest.reportLockHash}\`.`,
  "- [Package provenance](toolchain-provenance.json) verifies installed package bytes against all eight pinned tarballs and records their hashes and source commits; no mutable preview package was substituted.",
  "",
  "## Scope and limitations",
  "",
  "The nine default client-only skips are covered by explicit supplemental compilation, not represented as primary successes. " +
    "Every main-bearing client.tsp was also checked for a direct main.tsp import; none required a separate alternate-entrypoint pass.",
  "",
  "Coverage is the pinned rule's implementation scope. Operations deliberately ignored by that implementation, including certain standalone/global and template operations, " +
    "are not proven theoretically compliant. This is a snapshot assessment, not a claim about later upstream revisions.",
  "",
  "A separate suppression-only PR preserves current contracts while owners evaluate migrations. Narrow declaration-level suppressions are debt tracking, not evidence that these conditional fixes have been adopted.",
  "",
  "## Reproduction",
  "",
  "Use the [shared regeneration skill](https://github.com/markcowl/azure-rest-api-specs/blob/reusable-arm-tools/.github/skills/use-operation-decorator-report/SKILL.md) " +
    "and its scripts in an isolated checkout of the source snapshot. Restore the report tool from its exact commit above and reproduce the pinned package graph before running. " +
    "The primary manifest records tool/source hashes and per-project input/output hashes.",
  "",
  "```text",
  `node eng/tools/typespec-arm-resource-data/cmd/typespec-arm-resource-data.js --rule use-operation-decorator --report-directory ${reportId} ` +
    `--source-ref ${manifest.sourceSha} --tool-source-commit ${manifest.customTool.sourceCommit} ` +
    "--arm-library-package-version 0.75.0 --arm-library-package-sha256 c205b3432beb609eeffbdd650625e094b82bade32288ff3197d4e1a0d91ff76b " +
    "--arm-library-source-commit a679959957692c8dcd7244e9ee177b2fcd9c8603 --concurrency 4 --timeout 300",
  "```",
  "",
].join("\n");
const coverage = [
  "# Supplemental client-only coverage",
  "",
  "These are explicitly compiled client.tsp entrypoints. Their authored operations may also occur in primary child-project findings. " +
    "The primary manifest deliberately retains its original default-skip records.",
  "",
  "| Diagnostic instances | Project details |",
  "| ---: | --- |",
  ...supplement.projects.map((project) => {
    const file = join(
      root,
      project.projectRoot,
      `Supplemental_${reportId}`,
      project.outputHashes.readmeMd ? "README.md" : "diagnostics.json",
    );
    return `| ${project.targetDiagnostics.length} | [${project.projectRoot}](${link(file)}) |`;
  }),
  "",
  "[Raw supplemental result and provenance](client-supplement.json)",
  "",
].join("\n");
const { candidateRoot, ...publicInventory } = inventory;
await writeFile(join(directory, "REVIEW-GUIDE.md"), guide);
await writeFile(join(directory, "CLIENT-COVERAGE.md"), coverage);
await writeFile(
  join(directory, "client-supplement.json"),
  JSON.stringify(supplement, null, 2) + "\n",
);
await writeFile(
  join(directory, "operation-inventory.json"),
  JSON.stringify(publicInventory, null, 2) + "\n",
);
await writeFile(
  join(directory, "toolchain-provenance.json"),
  JSON.stringify(provenance, null, 2) + "\n",
);
await writeFile(
  join(directory, "FIX-PROTOTYPES.md"),
  await readFile(join(artifacts, "operation-fix-prototypes.md")),
);
await writeFile(
  join(directory, "fix-prototypes.json"),
  JSON.stringify(prototypes, null, 2) + "\n",
);
const supplementalFiles = [
  "REVIEW-GUIDE.md",
  "CLIENT-COVERAGE.md",
  "client-supplement.json",
  "operation-inventory.json",
  "toolchain-provenance.json",
  "FIX-PROTOTYPES.md",
  "fix-prototypes.json",
];
for (const file of supplementalFiles) {
  if (!file.endsWith(".md")) continue;
  const text = await readFile(join(directory, file), "utf8");
  for (const match of text.matchAll(/\]\(([^)]+)\)/g)) {
    const target = match[1];
    if (/^[a-z]+:/i.test(target) || target.startsWith("#")) continue;
    if (!(await stat(resolve(directory, target.split("#")[0]))).isFile()) {
      throw new Error(`Broken supplement link in ${file}: ${target}`);
    }
  }
}
await writeFile(
  join(directory, "supplement-output-hashes.json"),
  JSON.stringify(
    {
      sourceSha: manifest.sourceSha,
      explanation:
        "Additional review evidence; original generated manifest and aggregate hashes are unchanged.",
      files: [
        ...(await Promise.all(
          supplementalFiles.map(async (file) => ({
            path: file,
            sha256: sha256(await readFile(join(directory, file))),
          })),
        )),
        ...supplementalHashes,
      ],
    },
    null,
    2,
  ) + "\n",
);
console.log(
  `Finalized report: ${inventory.uniqueOperations} operations, ${inventory.files} files, ${primary.length + supplemental.length} diagnostic instances.`,
);
