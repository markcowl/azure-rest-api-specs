import { createHash } from "node:crypto";
import { execFileSync, spawn } from "node:child_process";
import { readFile, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { dirname, join, relative, resolve } from "node:path";
import { pathToFileURL } from "node:url";

function option(name) {
  const index = process.argv.indexOf(`--${name}`);
  if (index < 0 || !process.argv[index + 1])
    throw new Error(`Missing --${name}.`);
  return process.argv[index + 1];
}
const ruleCode =
  "@azure-tools/typespec-azure-resource-manager/use-operation-decorator";
const hash = (value) =>
  createHash("sha256").update(JSON.stringify(value)).digest("hex");

async function worker(request) {
  const root = resolve(request.root);
  const require = createRequire(join(request.analysisRoot, "package.json"));
  const load = (name) => import(pathToFileURL(require.resolve(name)).href);
  const compiler = await load("@typespec/compiler");
  const autorest = await load("@azure-tools/typespec-autorest");
  const project = resolve(root, request.projectRoot);
  const entrypoint = join(
    project,
    request.clientOnly ? "client.tsp" : "main.tsp",
  );
  const changed = new Set(request.changedFiles);
  const host = {
    ...compiler.NodeHost,
    async writeFile(path) {
      throw new Error(`Validation forbids emitter writes: ${path}`);
    },
  };
  const [configured, configDiagnostics] = await compiler.resolveCompilerOptions(
    host,
    {
      entrypoint,
      cwd: project,
    },
  );
  if (configDiagnostics.some((item) => item.severity === "error")) {
    throw new Error(
      compiler.formatDiagnostic(
        configDiagnostics.find((item) => item.severity === "error"),
      ),
    );
  }
  const options = {
    ...configured,
    noEmit: true,
    emit: [],
    linterRuleSetOverrides: undefined,
    linterRuleSet: { enable: { [ruleCode]: true } },
  };
  const baselineHost = {
    ...host,
    async readFile(path) {
      const file = relative(root, path).replaceAll("\\", "/");
      if (!changed.has(file)) return host.readFile(path);
      const text = execFileSync(
        "git",
        ["-C", root, "show", `${request.sourceSha}:${file}`],
        {
          encoding: "utf8",
          maxBuffer: 64 * 1024 * 1024,
        },
      );
      return compiler.createSourceFile(text, path);
    },
  };
  function diagnostics(items) {
    return items.map(({ code, severity, message }) => ({
      code: String(code),
      severity,
      message,
    }));
  }
  async function inspect(selectedHost) {
    const program = await compiler.compile(selectedHost, entrypoint, options);
    const compilerErrors = diagnostics(
      program.diagnostics.filter((item) => item.severity === "error"),
    );
    const targets = diagnostics(
      program.diagnostics.filter((item) => item.code === ruleCode),
    );
    const beforeEmit = program.diagnostics.length;
    const emitterOptions = autorest.resolveAutorestOptions(program, project, {
      ...(configured.options?.["@azure-tools/typespec-autorest"] ?? {}),
      "skip-example-copying": true,
      "service-yaml": "never",
    });
    const services = await autorest.getAllServicesAtAllVersions(
      program,
      emitterOptions,
    );
    const documents = services
      .flatMap((service) => (service.versioned ? service.versions : [service]))
      .map((record) => ({
        namespace: record.service?.type?.name,
        version: record.version ?? record.document.info?.version,
        feature: record.feature,
        sha256: hash(record.document),
      }));
    return {
      compilerErrors,
      targets,
      documents,
      emitterErrors: diagnostics(
        program.diagnostics
          .slice(beforeEmit)
          .filter((item) => item.severity === "error"),
      ),
    };
  }
  const baseline = await inspect(baselineHost);
  const candidate = await inspect(host);
  const result = {
    projectRoot: request.projectRoot,
    entrypoint: request.clientOnly ? "client.tsp" : "main.tsp",
    expectedBaselineDiagnostics: request.expectedBaselineDiagnostics,
    baselineDiagnostics: baseline.targets.length,
    remainingDiagnostics: candidate.targets,
    baselineCompilerErrors: baseline.compilerErrors,
    candidateCompilerErrors: candidate.compilerErrors,
    baselineEmitterErrors: baseline.emitterErrors,
    candidateEmitterErrors: candidate.emitterErrors,
    documents: candidate.documents,
    projectedOpenApiEqual:
      hash(baseline.documents) === hash(candidate.documents),
    nonemptyOpenApi:
      baseline.documents.length > 0 && candidate.documents.length > 0,
  };
  result.passed =
    result.baselineDiagnostics === result.expectedBaselineDiagnostics &&
    result.remainingDiagnostics.length === 0 &&
    result.baselineCompilerErrors.length === 0 &&
    result.candidateCompilerErrors.length === 0 &&
    result.baselineEmitterErrors.length === 0 &&
    result.candidateEmitterErrors.length === 0 &&
    result.projectedOpenApiEqual &&
    result.nonemptyOpenApi;
  return result;
}

if (process.argv.includes("--worker")) {
  let input = "";
  for await (const chunk of process.stdin) input += chunk;
  process.stdout.write(JSON.stringify(await worker(JSON.parse(input))));
} else {
  const root = resolve(option("root"));
  const analysisRoot = resolve(option("analysis-root"));
  const manifest = JSON.parse(await readFile(option("manifest"), "utf8"));
  const supplemental = JSON.parse(
    await readFile(option("supplemental"), "utf8"),
  );
  const inventory = JSON.parse(await readFile(option("inventory"), "utf8"));
  if (
    manifest.sourceSha !== inventory.sourceSha ||
    manifest.sourceSha !== supplemental.sourceSha
  ) {
    throw new Error("Source revisions differ.");
  }
  const successful = (status) =>
    status.startsWith("succeeded") || status === "zero-resource";
  if (
    manifest.projects.length !== manifest.inventory.discoveredArmProjects ||
    manifest.inventory.missingFromReportInventory.length ||
    manifest.inventory.reportOnlyProjects.length ||
    manifest.projects.some(
      (item) =>
        !successful(item.status) && item.status !== "skipped-client-only",
    ) ||
    supplemental.projects.some((item) => !successful(item.status)) ||
    supplemental.projects.length !==
      manifest.projects.filter((item) => item.status === "skipped-client-only")
        .length
  ) {
    throw new Error("Complete successful primary coverage is required.");
  }
  const requests = [
    ...manifest.projects.map((project) => ({ ...project, clientOnly: false })),
    ...supplemental.projects.map((project) => ({
      ...project,
      clientOnly: true,
    })),
  ]
    .filter((project) => project.targetDiagnostics.length > 0)
    .map((project) => ({
      root,
      analysisRoot,
      sourceSha: manifest.sourceSha,
      projectRoot: project.projectRoot,
      clientOnly: project.clientOnly,
      changedFiles: [
        ...new Set(inventory.records.map((item) => item.sourceFile)),
      ],
      expectedBaselineDiagnostics: project.targetDiagnostics.length,
    }));
  const output = resolve(option("output"));
  const results = [];
  let next = 0;
  let saving = Promise.resolve();
  async function run(request) {
    return new Promise((resolveResult, reject) => {
      const child = spawn(process.execPath, [process.argv[1], "--worker"], {
        stdio: ["pipe", "pipe", "pipe"],
        windowsHide: true,
      });
      let stdout = "";
      let stderr = "";
      let timedOut = false;
      const timer = setTimeout(() => {
        timedOut = true;
        child.kill();
      }, 900_000);
      child.stdout.on("data", (chunk) => (stdout += chunk));
      child.stderr.on("data", (chunk) => (stderr += chunk));
      child.on("error", reject);
      child.on("exit", (code) => {
        clearTimeout(timer);
        if (timedOut || code !== 0)
          return reject(
            new Error(`Worker ${code}, timeout=${timedOut}: ${stderr}`),
          );
        try {
          resolveResult(JSON.parse(stdout));
        } catch (error) {
          reject(error);
        }
      });
      child.stdin.end(JSON.stringify(request));
    });
  }
  async function consume() {
    while (next < requests.length) {
      const request = requests[next++];
      let result;
      try {
        result = await run(request);
      } catch (error) {
        result = {
          projectRoot: request.projectRoot,
          clientOnly: request.clientOnly,
          passed: false,
          error: String(error),
        };
      }
      results.push(result);
      console.log(
        `${result.passed ? "PASS" : "FAIL"} ${results.length}/${requests.length} ${request.projectRoot} (${request.clientOnly ? "client" : "main"})`,
      );
      saving = saving.then(() =>
        writeFile(
          output,
          JSON.stringify(
            {
              sourceSha: manifest.sourceSha,
              ruleCode,
              expectedProjects: requests.length,
              completedProjects: results.length,
              passed:
                results.length === requests.length &&
                results.every((item) => item.passed),
              projects: [...results].sort((a, b) =>
                `${a.projectRoot}/${a.entrypoint}`.localeCompare(
                  `${b.projectRoot}/${b.entrypoint}`,
                ),
              ),
            },
            null,
            2,
          ) + "\n",
        ),
      );
      await saving;
    }
  }
  await Promise.all(Array.from({ length: 4 }, consume));
  if (results.some((item) => !item.passed)) process.exitCode = 1;
}
