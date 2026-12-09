import { execFileSync } from "node:child_process";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { createReadme, createSummary } from "../../../eng/tools/typespec-arm-resource-data/src/aggregate.ts";
import { sha256 } from "../../../eng/tools/typespec-arm-resource-data/src/report.ts";
import { runChild, validateGeneratedReport } from "../../../eng/tools/typespec-arm-resource-data/src/runner.ts";

const directory = dirname(fileURLToPath(import.meta.url));
const root = resolve(directory, "../../..");
const primary = JSON.parse(await readFile(join(directory, "manifest.json"), "utf8"));
const reportDirectory = `${primary.reportDirectory}_client-contexts`;
const output = join(root, "documentation", "typespec-arm-resource-data", reportDirectory);
await mkdir(output, { recursive: true });
const results = [];
for (const project of primary.projects.filter((project) => project.status === "skipped-client-only")) {
  const client = `${project.projectRoot}/client.tsp`;
  const inputTree = execFileSync("git", ["ls-tree", "-r", primary.sourceSha, "--", project.projectRoot], {
    cwd: root,
    maxBuffer: 20 * 1024 * 1024,
  });
  const request = {
    ...project,
    repositoryRoot: root,
    reportDirectory,
    projectInputHash: sha256(inputTree),
    project: {
      service: project.service,
      root: project.projectRoot,
      tspconfig: `${project.projectRoot}/tspconfig.yaml`,
      classification: "client-only",
      main: client,
      client,
    },
  };
  let result;
  try {
    result = await runChild(request, 300000);
  } catch (error) {
    if (!(error instanceof Error) || !error.message.includes("timed out")) throw error;
    result = await runChild(request, 600000);
  }
  results.push(result);
  await writeFile(join(output, "checkpoint.json"), `${JSON.stringify(results, null, 2)}\n`);
  console.log(`${result.status.padEnd(24)} ${project.projectRoot}`);
}
const manifest = {
  ...primary,
  generationTimestamp: new Date().toISOString(),
  reportId: reportDirectory,
  reportDirectory,
  inventory: {
    configuredTypeSpecProjects: primary.inventory.configuredTypeSpecProjects,
    configuredArmProjects: results.length,
    discoveredArmProjects: results.length,
    missingFromReportInventory: [],
    reportOnlyProjects: [],
    explanation: "Supplemental evaluation of client-only aggregate entrypoints using the same common isolated compiler workers and selected rule. These contexts import services also represented in the primary report; their diagnostics are context evidence, not additional independent service violations. Input hashes cover the pinned Git subtree. The primary report retains its original skipped-client-only records.",
  },
  summary: createSummary(results),
  projects: results,
};
const readme = createReadme(manifest, reportDirectory);
manifest.aggregateOutputHashes = { readmeMd: sha256(readme) };
await writeFile(join(output, "README.md"), readme);
await writeFile(join(output, "manifest.json"), `${JSON.stringify(manifest, null, 2)}\n`);
await validateGeneratedReport(root, manifest);
console.log(JSON.stringify(manifest.summary));
