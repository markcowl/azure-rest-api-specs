import { createHash } from "node:crypto";
import { execFileSync, spawn } from "node:child_process";
import { readFile, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

function option(name, fallback) {
  const index = process.argv.indexOf(`--${name}`);
  return index < 0 ? fallback : process.argv[index + 1];
}

const ruleName = option("rule", "use-operation-decorator");
const ruleCode = `@azure-tools/typespec-azure-resource-manager/${ruleName}`;
const suppressionReasons = {
  "use-operation-decorator": (verb, qualifiedName) =>
    `Back compat: Preserve the published ${verb} operation ${qualifiedName} and its existing wire contract while ARM operation registration is migrated.`,
  "model-as-resource": (verb, qualifiedName) =>
    `Back compat: Preserve the published resource-shaped ${verb} operation ${qualifiedName} and its existing wire contract while ARM resource operation registration is migrated.`,
};
if (!suppressionReasons[ruleName])
  throw new Error(`Unsupported --rule ${ruleName}.`);

const root = resolve(option("root", "."));
const mode = option("mode", "supplement");
const reportId = option("report", `Report_20261211_${ruleName}`);
const output = resolve(option("output", "operation-followup.json"));
const hash = (value) => createHash("sha256").update(value).digest("hex");
const git = (...args) =>
  execFileSync("git", ["-C", root, ...args], {
    encoding: "utf8",
    maxBuffer: 64 * 1024 * 1024,
  });

async function worker() {
  let input = "";
  for await (const chunk of process.stdin) input += chunk;
  const request = JSON.parse(input);
  const { runWorker } = await import(
    pathToFileURL(
      join(root, "eng/tools/typespec-arm-resource-data/src/worker.ts"),
    ).href
  );
  const result = await runWorker(request);
  await writeFile(output, `${JSON.stringify(result, null, 2)}\n`);
}

async function runIsolated(request, timeout) {
  return new Promise((resolveResult, reject) => {
    const child = spawn(
      process.execPath,
      [
        process.argv[1],
        "--mode",
        "worker",
        "--root",
        root,
        "--output",
        output + ".worker.json",
      ],
      { stdio: ["pipe", "pipe", "pipe"], windowsHide: true },
    );
    let errors = "";
    child.stderr.on("data", (chunk) => (errors += chunk));
    child.stdout.on("data", (chunk) => process.stdout.write(chunk));
    let timedOut = false;
    const timer = setTimeout(() => {
      timedOut = true;
      child.kill();
    }, timeout);
    child.on("error", reject);
    child.on("exit", async (code) => {
      clearTimeout(timer);
      if (timedOut)
        return reject(new Error(`Worker timed out after ${timeout / 1000}s.`));
      if (code !== 0)
        return reject(new Error(`Worker exited ${code}: ${errors}`));
      try {
        resolveResult(
          JSON.parse(await readFile(output + ".worker.json", "utf8")),
        );
      } catch (error) {
        reject(error);
      }
    });
    child.stdin.end(JSON.stringify(request));
  });
}

async function supplement() {
  const manifest = JSON.parse(
    await readFile(
      join(
        root,
        "documentation/typespec-arm-resource-data",
        reportId,
        "manifest.json",
      ),
    ),
  );
  const template = manifest.projects.find((project) =>
    project.status.startsWith("succeeded"),
  );
  if (!template)
    throw new Error(
      "A successfully compiled project is required for provenance.",
    );
  const results = [];
  for (const project of manifest.projects.filter(
    (item) => item.status === "skipped-client-only",
  )) {
    const entrypoint = `${project.projectRoot}/client.tsp`;
    const inputs = git("ls-files", "-z", "--", project.projectRoot)
      .split("\0")
      .filter(
        (path) => path.endsWith(".tsp") || path.endsWith("tspconfig.yaml"),
      )
      .sort();
    const inputHashes = await Promise.all(
      inputs.map(async (path) => [
        path,
        hash(await readFile(join(root, path))),
      ]),
    );
    const request = {
      repositoryRoot: root,
      project: {
        root: project.projectRoot,
        service: project.service,
        classification: "client-only",
        tspconfig: `${project.projectRoot}/tspconfig.yaml`,
        main: entrypoint,
        client: entrypoint,
      },
      sourceSha: manifest.sourceSha,
      sourceLockHash: manifest.sourceLockHash,
      reportLockHash: manifest.reportLockHash,
      projectInputHash: hash(JSON.stringify(inputHashes)),
      toolVersion: manifest.customTool.packageVersion,
      toolSourceCommit: manifest.customTool.sourceCommit,
      toolSourceHash: manifest.customTool.sourceHash,
      compilerVersion: manifest.compilerVersion,
      armLibraryVersion: manifest.armLibraryVersion,
      rulesetVersion: manifest.rulesetVersion,
      armLibraryProvenance: manifest.armLibraryProvenance,
      analysis: manifest.analysis,
      reportDirectory: `Supplemental_${reportId}`,
    };
    let result;
    let firstError;
    try {
      result = await runIsolated(request, 300_000);
    } catch (error) {
      firstError = String(error);
      try {
        result = await runIsolated(request, 600_000);
      } catch (retryError) {
        result = {
          projectRoot: project.projectRoot,
          entrypoint,
          status: "failed-supplemental-worker",
          error: String(retryError),
          targetDiagnostics: [],
        };
      }
    }
    if (firstError) result.firstAttemptError = firstError;
    results.push(result);
    console.log(
      `${result.status}: ${project.projectRoot} (${result.targetDiagnostics.length})`,
    );
    await writeFile(
      output,
      `${JSON.stringify(
        {
          schemaVersion: 1,
          sourceSha: manifest.sourceSha,
          mainReport: reportId,
          customTool: manifest.customTool,
          analysis: manifest.analysis,
          armLibraryProvenance: manifest.armLibraryProvenance,
          explanation:
            "Explicit supplemental client.tsp compilation; default discovery still records these aggregators as skipped. Authored operations may overlap main-bearing child projects.",
          projects: results,
        },
        null,
        2,
      )}\n`,
    );
  }
}

async function suppress() {
  const candidate = resolve(option("candidate"));
  const manifest = JSON.parse(
    await readFile(
      join(
        root,
        "documentation/typespec-arm-resource-data",
        reportId,
        "manifest.json",
      ),
    ),
  );
  const supplementalPath = option("supplemental");
  const supplemental = supplementalPath
    ? JSON.parse(await readFile(supplementalPath, "utf8"))
    : { projects: [] };
  if (supplemental.sourceSha && supplemental.sourceSha !== manifest.sourceSha) {
    throw new Error("Supplemental source differs from main report.");
  }
  if (process.argv.includes("--apply")) {
    const successful = (status) =>
      status.startsWith("succeeded") || status === "zero-resource";
    if (
      manifest.projects.length !== manifest.inventory?.discoveredArmProjects ||
      manifest.projects.some(
        (item) =>
          !successful(item.status) && item.status !== "skipped-client-only",
      ) ||
      supplemental.projects.some((item) => !successful(item.status)) ||
      (!process.argv.includes("--skip-client-only") &&
        supplemental.projects.length !==
          manifest.projects.filter(
            (item) => item.status === "skipped-client-only",
          ).length)
    ) {
      throw new Error(
        "Complete successful primary and supplemental coverage is required before --apply.",
      );
    }
  }
  const require = createRequire(join(root, "package.json"));
  const compiler = await import(
    pathToFileURL(require.resolve("@typespec/compiler")).href
  );
  const ast = await import(
    pathToFileURL(
      join(dirname(require.resolve("@typespec/compiler")), "ast/index.js"),
    ).href
  );
  const findings = [...manifest.projects, ...supplemental.projects].flatMap(
    (project) => project.targetDiagnostics,
  );
  const byFile = new Map();
  for (const finding of findings) {
    if (finding.code !== ruleCode || finding.severity !== "warning") {
      throw new Error(
        `Unexpected diagnostic ${finding.code} (${finding.severity}).`,
      );
    }
    if (
      !finding.sourceFile.startsWith("specification/") ||
      !finding.sourceFile.endsWith(".tsp")
    ) {
      throw new Error(
        `Diagnostic outside service TypeSpec: ${finding.sourceFile}`,
      );
    }
    const list = byFile.get(finding.sourceFile) ?? [];
    list.push(finding);
    byFile.set(finding.sourceFile, list);
  }
  const records = [];
  const updates = new Map();
  for (const [file, diagnostics] of [...byFile].sort(([left], [right]) =>
    left.localeCompare(right),
  )) {
    const original = git("show", `${manifest.sourceSha}:${file}`);
    const candidatePath = join(candidate, file);
    const current = await readFile(candidatePath, "utf8");
    if (current !== original)
      throw new Error(`Candidate source differs from baseline: ${file}`);
    const sourceFile = compiler.createSourceFile(original, file);
    const script = ast.parse(sourceFile);
    if (script.parseDiagnostics.length) throw new Error(`Cannot parse ${file}`);
    const operations = [];
    const visit = (node) => {
      if (node.kind === ast.SyntaxKind.OperationStatement)
        operations.push(node);
      ast.visitChildren(node, visit);
    };
    visit(script);
    const edits = new Map();
    for (const finding of diagnostics) {
      const offset =
        sourceFile.getLineStarts()[finding.line - 1] + finding.column - 1;
      const operation = operations.find(
        (node) =>
          node.pos <= offset &&
          offset < node.end &&
          node.id.sv === finding.operation?.name,
      );
      if (!operation)
        throw new Error(
          `No exact operation target for ${finding.findingId} in ${file}`,
        );
      const position = Math.min(
        operation.pos,
        ...operation.decorators.map((node) => node.pos),
        ...operation.directives.map((node) => node.pos),
      );
      const lineStart = original.lastIndexOf("\n", position - 1) + 1;
      const indentation = original.slice(lineStart, position);
      if (indentation.trim()) {
        throw new Error(
          `Target has multiple declarations or leading tokens on one line: ${file}`,
        );
      }
      const qualifiedName = finding.operation.qualifiedName;
      const verb = (
        finding.operation.verb ??
        finding.diagnosticVerb ??
        "existing"
      ).toUpperCase();
      const reason = suppressionReasons[ruleName](verb, qualifiedName);
      const key = `${file}:${operation.id.pos}`;
      const record = edits.get(position) ?? {
        key,
        sourceFile: file,
        sourceLine: finding.line,
        qualifiedName,
        verb,
        reason,
        findingIds: [],
        diagnosticVariants: [],
        text: `#suppress "${ruleCode}" ${JSON.stringify(reason)}\n${indentation}`,
      };
      record.findingIds.push(finding.findingId);
      record.diagnosticVariants.push(finding.diagnosticVariant);
      edits.set(position, record);
    }
    let updated = original;
    for (const [position, edit] of [...edits].sort(
      ([left], [right]) => right - left,
    )) {
      updated =
        updated.slice(0, position) + edit.text + updated.slice(position);
    }
    updates.set(candidatePath, updated);
    records.push(
      ...[...edits.values()].map(({ text, ...record }) => ({
        ...record,
        findingIds: [...new Set(record.findingIds)].sort(),
        diagnosticVariants: [...new Set(record.diagnosticVariants)].sort(),
        beforeSha256: hash(original),
        afterSha256: hash(updated),
      })),
    );
  }
  if (process.argv.includes("--apply")) {
    for (const [path, content] of updates) await writeFile(path, content);
  }
  const summary = {
    sourceSha: manifest.sourceSha,
    ruleCode,
    candidateRoot: candidate,
    applied: process.argv.includes("--apply"),
    rawDiagnostics: findings.length,
    uniqueOperations: records.length,
    files: byFile.size,
    records,
  };
  await writeFile(output, `${JSON.stringify(summary, null, 2)}\n`);
  console.log(
    JSON.stringify({
      files: byFile.size,
      operations: records.length,
      raw: findings.length,
    }),
  );
}

if (mode === "worker") await worker();
else if (mode === "supplement") await supplement();
else if (mode === "suppress") await suppress();
else throw new Error(`Unknown mode: ${mode}`);
