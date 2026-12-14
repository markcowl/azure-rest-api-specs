import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import {
  mkdtemp,
  mkdir,
  readFile,
  rm,
  symlink,
  writeFile,
} from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

const scripts = dirname(fileURLToPath(import.meta.url));
const analysis = process.env.OPERATION_ANALYSIS_ROOT;
assert.ok(
  analysis,
  "Set OPERATION_ANALYSIS_ROOT to the pinned analysis checkout.",
);
const code =
  "@azure-tools/typespec-azure-resource-manager/use-operation-decorator";
const report = "Report_20261211_use-operation-decorator";
const sourceFile = "specification/test/routes.tsp";
const source = `namespace Test;
interface Widgets {
  #suppress "other-rule" "Keep this existing directive."
  @get
  op read(): string;
}
`;

async function fixture(t, text = source) {
  const root = await mkdtemp(join(tmpdir(), "operation-suppression-test-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  await mkdir(join(root, "specification/test"), { recursive: true });
  await mkdir(join(root, "documentation/typespec-arm-resource-data", report), {
    recursive: true,
  });
  await writeFile(join(root, sourceFile), text);
  await writeFile(join(root, "package.json"), '{"private":true}\n');
  await symlink(
    join(analysis, "node_modules"),
    join(root, "node_modules"),
    "junction",
  );
  const git = (...args) =>
    execFileSync("git", ["-C", root, ...args], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"],
    });
  git("init", "--quiet");
  git("add", "specification");
  git(
    "-c",
    "user.name=Test",
    "-c",
    "user.email=test@example.invalid",
    "commit",
    "--quiet",
    "-m",
    "Fixture",
  );
  const sourceSha = git("rev-parse", "HEAD").trim();
  const finding = {
    code,
    severity: "warning",
    findingId: "test-1",
    sourceFile,
    line: text.slice(0, text.indexOf("read")).split("\n").length,
    column:
      text
        .slice(text.lastIndexOf("\n", text.indexOf("read")) + 1)
        .indexOf("read") + 1,
    operation: {
      name: "read",
      qualifiedName: "Test.Widgets.read",
      verb: "get",
    },
    diagnosticVariant: "missing-resource-decorator",
  };
  const manifest = {
    sourceSha,
    inventory: { discoveredArmProjects: 1 },
    projects: [{ status: "succeeded-findings", targetDiagnostics: [finding] }],
  };
  const save = () =>
    writeFile(
      join(
        root,
        "documentation/typespec-arm-resource-data",
        report,
        "manifest.json",
      ),
      JSON.stringify(manifest),
    );
  await save();
  const run = (script, args) =>
    spawnSync(process.execPath, [join(scripts, script), ...args], {
      encoding: "utf8",
    });
  const inventory = join(root, "inventory.json");
  const suppress = (...args) =>
    run("operation-rule-followup.mjs", [
      "--mode",
      "suppress",
      "--root",
      root,
      "--candidate",
      root,
      "--output",
      inventory,
      ...args,
    ]);
  const verify = (...args) =>
    run("verify-operation-suppressions.mjs", [
      "--root",
      root,
      "--analysis-root",
      analysis,
      "--inventory",
      inventory,
      "--output",
      join(root, "verification.json"),
      ...args,
    ]);
  return { root, manifest, finding, save, suppress, verify, inventory, git };
}

test("records an explicit upstream comparison without relabeling the report source or permitting API edits", async (t) => {
  const f = await fixture(t);
  const applied = f.suppress("--apply");
  assert.equal(applied.status, 0, applied.stderr);
  const changed = await readFile(join(f.root, sourceFile), "utf8");
  const upstream = (text) =>
    text.replace(
      "Keep this existing directive.",
      "Reviewed upstream justification.",
    );
  await writeFile(join(f.root, sourceFile), upstream(source));
  f.git("add", sourceFile);
  f.git(
    "-c",
    "user.name=Test",
    "-c",
    "user.email=test@example.invalid",
    "commit",
    "--quiet",
    "-m",
    "Upstream directive",
  );
  const comparisonSha = f.git("rev-parse", "HEAD").trim();
  await writeFile(join(f.root, sourceFile), upstream(changed));
  assert.notEqual(f.verify().status, 0);
  const verified = f.verify("--comparison-ref", comparisonSha);
  assert.equal(verified.status, 0, verified.stderr);
  const evidence = JSON.parse(
    await readFile(join(f.root, "verification.json"), "utf8"),
  );
  assert.equal(evidence.sourceSha, f.manifest.sourceSha);
  assert.equal(evidence.comparisonSourceSha, comparisonSha);
  await writeFile(
    join(f.root, sourceFile),
    upstream(changed).replace("@get", "@post"),
  );
  assert.notEqual(f.verify("--comparison-ref", comparisonSha).status, 0);
});

test("deduplicates operation diagnostics, preserves existing directives, and rejects API changes", async (t) => {
  const f = await fixture(t);
  f.manifest.projects[0].targetDiagnostics.push({
    ...f.finding,
    findingId: "test-2",
    diagnosticVariant: "invalid-operation-type",
  });
  await f.save();
  let result = f.suppress();
  assert.equal(result.status, 0, result.stderr);
  assert.equal(await readFile(join(f.root, sourceFile), "utf8"), source);
  result = f.suppress("--apply");
  assert.equal(result.status, 0, result.stderr);
  const inventory = JSON.parse(await readFile(f.inventory, "utf8"));
  assert.equal(inventory.rawDiagnostics, 2);
  assert.equal(inventory.uniqueOperations, 1);
  const changed = await readFile(join(f.root, sourceFile), "utf8");
  assert.equal(changed.split(`#suppress "${code}"`).length - 1, 1);
  assert.ok(
    changed.includes('#suppress "other-rule" "Keep this existing directive."'),
  );
  result = f.verify();
  assert.equal(result.status, 0, result.stderr);
  await writeFile(join(f.root, sourceFile), changed.replace("@get", "@post"));
  result = f.verify();
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /Changes beyond generated suppressions/);
});

test("suppresses model-as-resource findings only when that rule is selected", async (t) => {
  const f = await fixture(t);
  const marCode =
    "@azure-tools/typespec-azure-resource-manager/model-as-resource";
  const args = ["--rule", "model-as-resource", "--report", report];
  assert.notEqual(f.suppress(...args).status, 0);
  f.manifest.projects[0].targetDiagnostics[0].code = marCode;
  await f.save();
  assert.notEqual(f.suppress().status, 0);
  const applied = f.suppress(...args, "--apply");
  assert.equal(applied.status, 0, applied.stderr);
  const changed = await readFile(join(f.root, sourceFile), "utf8");
  assert.ok(
    changed.includes(
      `#suppress "${marCode}" "Back compat: Preserve the published resource-shaped GET operation Test.Widgets.read`,
    ),
  );
  assert.ok(!changed.includes(`#suppress "${code}"`));
  const verified = f.verify();
  assert.equal(verified.status, 0, verified.stderr);
});

test("rejects mismatched operation targets and multi-declaration lines", async (t) => {
  const f = await fixture(t);
  f.finding.operation.name = "different";
  await f.save();
  let result = f.suppress("--apply");
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /No exact operation target/);
  assert.equal(await readFile(join(f.root, sourceFile), "utf8"), source);
  const compact = await fixture(
    t,
    "namespace Test; interface Widgets { @get op read(): string; }\n",
  );
  result = compact.suppress("--apply");
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /multiple declarations/);
});

test("preflights every file before writing any suppression", async (t) => {
  const f = await fixture(t);
  const laterFile = "specification/test/z-routes.tsp";
  f.manifest.projects[0].targetDiagnostics.push({
    ...f.finding,
    sourceFile: laterFile,
  });
  await f.save();
  const result = f.suppress("--apply");
  assert.notEqual(result.status, 0);
  assert.equal(await readFile(join(f.root, sourceFile), "utf8"), source);
});

test("rejects a suppression moved to a same-named operation in another interface", async (t) => {
  const text = source + "interface Other {\n  op read(): string;\n}\n";
  const f = await fixture(t, text);
  const applied = f.suppress("--apply");
  assert.equal(applied.status, 0, applied.stderr);
  const changed = await readFile(join(f.root, sourceFile), "utf8");
  const directive = changed
    .split("\n")
    .find((line) => line.includes(`#suppress "${code}"`));
  assert.ok(directive);
  const moved = changed
    .replace(directive + "\n", "")
    .replace("interface Other {\n", "interface Other {\n" + directive + "\n");
  await writeFile(join(f.root, sourceFile), moved);
  const result = f.verify();
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /Unexpected operation suppression target/);
});

test("refuses to apply an incomplete report", async (t) => {
  const f = await fixture(t);
  f.manifest.inventory.discoveredArmProjects = 2;
  await f.save();
  const result = f.suppress("--apply");
  assert.notEqual(result.status, 0);
  assert.match(
    result.stderr,
    /Complete successful primary and supplemental coverage/,
  );
  assert.equal(await readFile(join(f.root, sourceFile), "utf8"), source);
});

test("finalization requires complete successful evidence, retains failed attempts, and omits private logs", async (t) => {
  const f = await fixture(t);
  const sha = f.manifest.sourceSha;
  f.manifest.projects[0].projectRoot = "specification/test";
  await f.save();
  const directory = join(
    f.root,
    "documentation/typespec-arm-resource-data",
    report,
  );
  const document = { namespace: "Test", version: "v1", sha256: "a".repeat(64) };
  const successful = {
    projectRoot: "specification/test",
    entrypoint: "main.tsp",
    expectedBaselineDiagnostics: 1,
    baselineDiagnostics: 1,
    remainingDiagnostics: [],
    baselineCompilerErrors: [],
    candidateCompilerErrors: [],
    baselineEmitterErrors: [],
    candidateEmitterErrors: [],
    documents: [document],
    projectedOpenApiEqual: true,
    nonemptyOpenApi: true,
    passed: true,
    cli: {
      exitCode: 0,
      documentHashesMatchInMemoryCandidate: true,
      documents: [{ file: "openapi.json", sha256: document.sha256 }],
      log: `${f.root}: private local compiler log`,
    },
  };
  const original = {
    sourceSha: sha,
    comparisonSourceSha: sha,
    candidateHeadSha: sha,
    expectedProjects: 1,
    completedProjects: 1,
    projects: [{ ...successful, passed: false }],
  };
  const checked = {
    sourceFile,
    justification: "Back compat: Test.",
    location: { line: 1 },
  };
  for (const [path, data] of [
    [
      join(directory, "client-supplement.json"),
      { sourceSha: sha, projects: [] },
    ],
    [
      join(f.root, "operation-suppressions-applied.json"),
      {
        sourceSha: sha,
        uniqueOperations: 1,
        records: [{ sourceFile, reason: checked.justification }],
      },
    ],
    [join(f.root, "operation-suppression-validation-upstream.json"), original],
    [
      join(f.root, "operation-normal-suppression-diff-owning-projects.json"),
      {
        baseRevision: sha,
        headRevision: sha,
        counts: { new: 1, removed: 0, changed: 0 },
        checkedSuppressions: { requiresApproval: true, counts: { new: 1 } },
        newSuppressions: [checked],
        removedSuppressions: [],
        changedSuppressions: [],
      },
    ],
    [
      join(f.root, "operation-suppression-source-equivalence-upstream.json"),
      {
        sourceSha: sha,
        comparisonSourceSha: sha,
        suppressions: 1,
        files: 1,
        checks: [
          {
            sourceFile,
            operationScoped: true,
            syntaxValid: true,
            formattedSourceWithoutNewDirectivesMatchesBaseline: true,
          },
        ],
      },
    ],
    [join(f.root, "retry.json"), successful],
  ])
    await writeFile(path, JSON.stringify(data));
  const run = (...args) =>
    spawnSync(
      process.execPath,
      [
        join(scripts, "finalize-operation-suppression-validation.mjs"),
        "--artifacts",
        f.root,
        "--root",
        f.root,
        "--report-directory",
        directory,
        "--tool-source-commit",
        sha,
        ...args,
      ],
      { encoding: "utf8" },
    );
  assert.notEqual(run().status, 0);
  const result = run("--retry", join(f.root, "retry.json"));
  assert.equal(result.status, 0, result.stderr);
  const output = join(directory, "suppression-validation.json");
  const text = await readFile(output, "utf8");
  const evidence = JSON.parse(text);
  assert.equal(evidence.passed, true);
  assert.equal(evidence.revalidated[0].initial.passed, false);
  assert.equal(evidence.projects[0].cli.log, undefined);
  assert.equal(
    evidence.projects[0].cli.logEvidence.bytes,
    Buffer.byteLength(successful.cli.log),
  );
  original.projects = [];
  await writeFile(
    join(f.root, "operation-suppression-validation-upstream.json"),
    JSON.stringify(original),
  );
  assert.notEqual(run("--retry", join(f.root, "retry.json")).status, 0);
  assert.equal(await readFile(output, "utf8"), text);
});
