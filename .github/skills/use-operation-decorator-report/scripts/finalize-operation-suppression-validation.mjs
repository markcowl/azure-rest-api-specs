import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";

function option(name) {
  const index = process.argv.indexOf(`--${name}`);
  assert.ok(index >= 0 && process.argv[index + 1], `Missing --${name}.`);
  return process.argv[index + 1];
}
const artifacts = resolve(option("artifacts"));
const root = resolve(option("root"));
const report = resolve(option("report-directory"));
const inputs = {};
const sha256 = (value) => createHash("sha256").update(value).digest("hex");
async function load(path) {
  const bytes = await readFile(path);
  inputs[path.replaceAll(artifacts, "<artifacts>")] = sha256(bytes);
  return JSON.parse(bytes.toString("utf8").replace(/^\uFEFF/, ""));
}
const manifest = await load(join(report, "manifest.json"));
const supplemental = await load(join(report, "client-supplement.json"));
const inventory = await load(
  join(artifacts, "operation-suppressions-applied.json"),
);
const original = await load(
  join(artifacts, "operation-suppression-validation-upstream.json"),
);
const normal = await load(
  join(artifacts, "operation-normal-suppression-diff-owning-projects.json"),
);
const source = await load(
  join(artifacts, "operation-suppression-source-equivalence-upstream.json"),
);
const key = (item) => `${item.projectRoot}/${item.entrypoint}`;
const expected = new Map(
  [
    ...manifest.projects.map((item) => ({ ...item, entrypoint: "main.tsp" })),
    ...supplemental.projects.map((item) => ({
      ...item,
      entrypoint: "client.tsp",
    })),
  ]
    .filter((item) => item.targetDiagnostics.length > 0)
    .map((item) => [key(item), item.targetDiagnostics.length]),
);
assert.equal(original.expectedProjects, expected.size);
assert.equal(original.completedProjects, expected.size);
assert.equal(original.projects.length, expected.size);
assert.equal(original.sourceSha, manifest.sourceSha);
assert.equal(inventory.sourceSha, manifest.sourceSha);
assert.equal(supplemental.sourceSha, manifest.sourceSha);
assert.equal(source.sourceSha, manifest.sourceSha);
assert.equal(source.comparisonSourceSha, normal.baseRevision);
assert.equal(original.comparisonSourceSha, normal.baseRevision);
assert.equal(original.candidateHeadSha, normal.headRevision);
assert.equal(
  execFileSync("git", ["-C", root, "rev-parse", "HEAD"], {
    encoding: "utf8",
  }).trim(),
  normal.headRevision,
);
const projects = new Map(original.projects.map((item) => [key(item), item]));
assert.equal(projects.size, expected.size, "Duplicate project results.");
const revalidated = [];
for (let index = 2; index < process.argv.length; index++) {
  if (process.argv[index] !== "--retry") continue;
  const retry = await load(resolve(process.argv[++index]));
  const initial = projects.get(key(retry));
  assert.ok(initial && !initial.passed, `Unexpected retry: ${key(retry)}`);
  assert.ok(retry.passed, `Retry did not pass: ${key(retry)}`);
  revalidated.push({
    projectRoot: retry.projectRoot,
    entrypoint: retry.entrypoint,
    initial,
  });
  projects.set(key(retry), retry);
}
for (const [identity, item] of projects) {
  assert.ok(expected.has(identity), `Unexpected consumer: ${identity}`);
  assert.equal(item.baselineDiagnostics, expected.get(identity), identity);
  assert.equal(
    item.expectedBaselineDiagnostics,
    expected.get(identity),
    identity,
  );
  for (const field of [
    "remainingDiagnostics",
    "baselineCompilerErrors",
    "candidateCompilerErrors",
    "baselineEmitterErrors",
    "candidateEmitterErrors",
  ])
    assert.equal(item[field].length, 0, `${identity}: ${field}`);
  assert.ok(
    item.passed && item.projectedOpenApiEqual && item.nonemptyOpenApi,
    identity,
  );
  assert.equal(item.cli.exitCode, 0, identity);
  assert.ok(item.cli.documentHashesMatchInMemoryCandidate, identity);
  assert.ok(item.documents.length > 0, identity);
  assert.deepEqual(
    item.documents.map((document) => document.sha256).sort(),
    item.cli.documents.map((document) => document.sha256).sort(),
    identity,
  );
}
const identities = new Set(
  inventory.records.map((item) => `${item.sourceFile}\0${item.reason}`),
);
assert.equal(identities.size, inventory.uniqueOperations);
assert.equal(normal.newSuppressions.length, identities.size);
assert.equal(normal.counts.new, identities.size);
assert.equal(normal.counts.removed, 0);
assert.equal(normal.counts.changed, 0);
assert.ok(normal.checkedSuppressions.requiresApproval);
assert.equal(normal.checkedSuppressions.counts.new, identities.size);
for (const item of normal.newSuppressions)
  assert.ok(
    identities.delete(`${item.sourceFile}\0${item.justification}`),
    "Unexpected suppression identity.",
  );
assert.equal(identities.size, 0);
assert.equal(source.suppressions, inventory.uniqueOperations);
assert.equal(
  source.files,
  new Set(inventory.records.map((item) => item.sourceFile)).size,
);
assert.equal(source.checks.length, source.files);
assert.ok(
  source.checks.every(
    (item) =>
      item.operationScoped &&
      item.syntaxValid &&
      item.formattedSourceWithoutNewDirectivesMatchesBaseline,
  ),
);
function publicEvidence(value) {
  if (Array.isArray(value)) return value.map(publicEvidence);
  if (typeof value === "string")
    return value
      .replaceAll(artifacts, "<artifacts>")
      .replaceAll(artifacts.replaceAll("\\", "/"), "<artifacts>");
  if (value === null || typeof value !== "object") return value;
  const result = {};
  for (const [name, item] of Object.entries(value)) {
    if (name === "debugPrefix") continue;
    if (
      ["log", "stdout", "stderr"].includes(name) &&
      typeof item === "string"
    ) {
      result[`${name}Evidence`] = {
        sha256: sha256(item),
        bytes: Buffer.byteLength(item),
        retainedLocally: true,
      };
    } else result[name] = publicEvidence(item);
  }
  return result;
}
const sourceLink = (file, line = 1) =>
  `https://github.com/markcowl/azure-rest-api-specs/blob/${normal.headRevision}/${file}#L${line}`;
const completed = [...projects.values()].sort((a, b) =>
  key(a).localeCompare(key(b)),
);
const output = {
  sourceSha: manifest.sourceSha,
  comparisonSourceSha: normal.baseRevision,
  candidateHeadSha: normal.headRevision,
  validationToolSourceCommit: option("tool-source-commit"),
  expectedProjects: expected.size,
  completedProjects: completed.length,
  passed: true,
  baselineDiagnosticInstances: completed.reduce(
    (sum, item) => sum + item.baselineDiagnostics,
    0,
  ),
  remainingDiagnosticInstances: 0,
  projectedDocuments: completed.reduce(
    (sum, item) => sum + item.documents.length,
    0,
  ),
  inputSha256: inputs,
  revalidated,
  projects: completed.map((item) => ({
    ...item,
    sourceUrl: sourceLink(key(item)),
  })),
};
const suppressionDiff = {
  baseRevision: normal.baseRevision,
  headRevision: normal.headRevision,
  specPaths: normal.specPaths,
  checkRules: normal.checkRules,
  requiresApproval: normal.checkedSuppressions.requiresApproval,
  counts: normal.counts,
  newSuppressions: normal.newSuppressions.map((item) => ({
    ...item,
    sourceUrl: sourceLink(item.sourceFile, item.location.line),
  })),
  removedSuppressions: normal.removedSuppressions,
  changedSuppressions: normal.changedSuppressions,
  note: "All new directives are retained; unchanged directive records are omitted but their original counts are preserved.",
};
for (const [file, value] of [
  ["suppression-validation.json", output],
  ["suppression-diff.json", suppressionDiff],
  ["suppression-source-equivalence.json", source],
])
  await writeFile(
    join(report, file),
    `${JSON.stringify(publicEvidence(value), null, 2)}\n`,
  );
console.log(
  `Verified ${completed.length} consumers, ${output.projectedDocuments} projected documents, and ${normal.counts.new} new operation suppressions.`,
);
