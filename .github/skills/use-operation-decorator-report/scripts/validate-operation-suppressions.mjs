import { createHash } from "node:crypto";
import { execFileSync, spawn } from "node:child_process";
import { mkdtemp, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { dirname, isAbsolute, join, relative, resolve } from "node:path";
import { pathToFileURL } from "node:url";

function option(name) {
  const index = process.argv.indexOf(`--${name}`);
  if (index < 0 || !process.argv[index + 1])
    throw new Error(`Missing --${name}.`);
  return process.argv[index + 1];
}
const defaultRuleCode =
  "@azure-tools/typespec-azure-resource-manager/use-operation-decorator";
// Set from the worker request or the applied inventory before use.
let ruleCode = defaultRuleCode;
function canonical(value) {
  if (Array.isArray(value)) return value.map(canonical);
  if (value !== null && typeof value === "object") {
    return Object.fromEntries(
      Object.keys(value)
        .sort()
        .map((key) => [key, canonical(value[key])]),
    );
  }
  return value;
}
const hash = (value) =>
  createHash("sha256")
    .update(JSON.stringify(canonical(value)))
    .digest("hex");

async function worker(request) {
  ruleCode = request.ruleCode ?? defaultRuleCode;
  const output = await mkdtemp(join(request.artifacts, "operation-compile-"));
  try {
    return await validateWorker(request, output);
  } finally {
    await rm(output, { recursive: true, force: true });
  }
}

async function validateWorker(request, emitterOutput) {
  const validatorSourceSha256 = createHash("sha256")
    .update(await readFile(process.argv[1]))
    .digest("hex");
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
      overrides: {
        outputDir: emitterOutput,
        options: {
          "@azure-tools/typespec-autorest": {
            "emitter-output-dir": emitterOutput,
          },
        },
      },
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
  const configuredOutputFile =
    configured.options?.["@azure-tools/typespec-autorest"]?.["output-file"];
  if (
    configuredOutputFile !== undefined &&
    typeof configuredOutputFile !== "string"
  ) {
    throw new Error("AutoRest output-file must be a string.");
  }
  const relativeOutputFile =
    configuredOutputFile !== undefined && isAbsolute(configuredOutputFile)
      ? relative(emitterOutput, configuredOutputFile)
      : configuredOutputFile;
  if (
    configuredOutputFile !== undefined &&
    isAbsolute(configuredOutputFile) &&
    (relativeOutputFile === ".." ||
      relativeOutputFile.replaceAll("\\", "/").startsWith("../") ||
      isAbsolute(relativeOutputFile))
  ) {
    throw new Error(
      "Resolved AutoRest output-file escapes the disposable folder.",
    );
  }
  const outputFile = relativeOutputFile
    ?.replaceAll("\\", "/")
    .replace(/^(?:\.\.?\/)+/, "");
  if (
    outputFile !== undefined &&
    (!outputFile ||
      isAbsolute(outputFile) ||
      outputFile.split("/").includes(".."))
  )
    throw new Error("AutoRest output-file contains nested parent traversal.");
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
    const outputFileOverride =
      outputFile !== undefined &&
      compiler.listServices(program).length > 1 &&
      !outputFile.includes("{service-name}")
        ? `{service-name}/${outputFile}`
        : outputFile;
    const emitterOptions = autorest.resolveAutorestOptions(
      program,
      emitterOutput,
      {
        ...(configured.options?.["@azure-tools/typespec-autorest"] ?? {}),
        ...(outputFileOverride === undefined
          ? {}
          : { "output-file": outputFileOverride }),
        "skip-example-copying": true,
        "service-yaml": "never",
      },
    );
    const services = await autorest.getAllServicesAtAllVersions(
      program,
      emitterOptions,
    );
    const documents = services
      .flatMap((service) => (service.versioned ? service.versions : [service]))
      .map((record) => {
        if (
          record.feature !== undefined &&
          record.context.proxy !== undefined
        ) {
          record.context.proxy.setCurrentFeature(record.feature);
        }
        return {
          namespace: record.service?.type?.name,
          version: record.version ?? record.document.info?.version,
          feature: record.feature,
          sha256: hash(autorest.sortOpenAPIDocument(record.document)),
          contents: autorest.sortOpenAPIDocument(record.document),
        };
      });
    return {
      outputFileOverride,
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
  const outputFileOverride = candidate.outputFileOverride;
  const result = {
    validatorSourceSha256,
    projectRoot: request.projectRoot,
    entrypoint: request.clientOnly ? "client.tsp" : "main.tsp",
    expectedBaselineDiagnostics: request.expectedBaselineDiagnostics,
    baselineDiagnostics: baseline.targets.length,
    remainingDiagnostics: candidate.targets,
    baselineCompilerErrors: baseline.compilerErrors,
    candidateCompilerErrors: candidate.compilerErrors,
    baselineEmitterErrors: baseline.emitterErrors,
    candidateEmitterErrors: candidate.emitterErrors,
    documents: candidate.documents.map(({ contents, ...metadata }) => metadata),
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
  if (result.passed) {
    const output = emitterOutput;
    const args = [
      join(request.analysisRoot, "node_modules/@typespec/compiler/cmd/tsp.js"),
      "compile",
      entrypoint,
      "--emit",
      "@azure-tools/typespec-autorest",
      "--output-dir",
      output,
      "--option",
      `@azure-tools/typespec-autorest.emitter-output-dir=${output}`,
      "--option",
      "@azure-tools/typespec-autorest.skip-example-copying=true",
      "--option",
      "@azure-tools/typespec-autorest.service-yaml=never",
      ...(outputFileOverride === undefined
        ? []
        : [
            "--option",
            `@azure-tools/typespec-autorest.output-file=${outputFileOverride}`,
          ]),
    ];
    try {
      const log = execFileSync(process.execPath, args, {
        cwd: project,
        encoding: "utf8",
        timeout: 300_000,
        maxBuffer: 32 * 1024 * 1024,
        windowsHide: true,
      });
      const files = (await readdir(output, { recursive: true }))
        .filter((file) => file.endsWith(".json"))
        .sort();
      const documents = await Promise.all(
        files.map(async (file) => ({
          file: file.replaceAll("\\", "/"),
          sha256: hash(JSON.parse(await readFile(join(output, file), "utf8"))),
        })),
      );
      const expectedHashes = candidate.documents
        .map((item) => item.sha256)
        .sort();
      const actualHashes = documents.map((item) => item.sha256).sort();
      result.cli = {
        command:
          "tsp compile <entrypoint> --emit @azure-tools/typespec-autorest --output-dir <disposable> --option @azure-tools/typespec-autorest.emitter-output-dir=<disposable> --option @azure-tools/typespec-autorest.skip-example-copying=true --option @azure-tools/typespec-autorest.service-yaml=never",
        exitCode: 0,
        outputFileOverride,
        log,
        documents,
        documentHashesMatchInMemoryCandidate:
          JSON.stringify(expectedHashes) === JSON.stringify(actualHashes),
      };
      result.passed =
        documents.length > 0 && result.cli.documentHashesMatchInMemoryCandidate;
      if (
        !result.cli.documentHashesMatchInMemoryCandidate &&
        files.length > 0
      ) {
        const debugPrefix = join(
          request.artifacts,
          `operation-compile-debug-${hash(request.projectRoot).slice(0, 12)}`,
        );
        await writeFile(
          debugPrefix + "-expected.json",
          JSON.stringify(candidate.documents[0].contents, null, 2),
        );
        await writeFile(
          debugPrefix + "-actual.json",
          await readFile(join(output, files[0])),
        );
        result.cli.debugPrefix = debugPrefix;
      }
    } catch (error) {
      result.cli = {
        exitCode: error.status ?? null,
        error: String(error),
        stdout: error.stdout?.toString(),
        stderr: error.stderr?.toString(),
      };
      result.passed = false;
    }
  }
  return result;
}

if (process.argv.includes("--worker-server")) {
  // Long-lived worker: load the compiler once and validate one project per IPC message.
  process.on("message", async ({ id, request }) => {
    try {
      process.send({ id, ok: true, result: await worker(request) });
    } catch (error) {
      process.send({ id, ok: false, error: String(error?.stack ?? error) });
    }
  });
} else if (process.argv.includes("--worker")) {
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
  ruleCode = inventory.ruleCode ?? defaultRuleCode;
  const comparisonSourceSha = execFileSync(
    "git",
    [
      "-C",
      root,
      "rev-parse",
      "--verify",
      `${process.argv.includes("--comparison-ref") ? option("comparison-ref") : manifest.sourceSha}^{commit}`,
    ],
    { encoding: "utf8" },
  ).trim();
  const candidateHeadSha = execFileSync(
    "git",
    ["-C", root, "rev-parse", "HEAD"],
    { encoding: "utf8" },
  ).trim();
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
      artifacts: dirname(resolve(option("output"))),
      analysisRoot,
      sourceSha: comparisonSourceSha,
      ruleCode,
      projectRoot: project.projectRoot,
      clientOnly: project.clientOnly,
      changedFiles: [
        ...new Set(inventory.records.map((item) => item.sourceFile)),
      ],
      expectedBaselineDiagnostics: project.targetDiagnostics.length,
    }));
  const output = resolve(option("output"));
  const require = createRequire(join(analysisRoot, "package.json"));
  const { parse: parseYaml } = createRequire(
    require.resolve("@typespec/compiler"),
  )("yaml");
  const exampleInputs = new Map();
  const exampleDirectories = new Set();
  console.log(
    `Resolving example inputs for ${requests.length} affected consumers.`,
  );
  for (const request of requests) {
    const project = join(root, request.projectRoot);
    const configured = parseYaml(
      await readFile(join(project, "tspconfig.yaml"), "utf8"),
    );
    if (configured.extends)
      throw new Error(
        `Resolve inherited example configuration explicitly: ${request.projectRoot}`,
      );
    const emitter =
      configured.options?.["@azure-tools/typespec-autorest"] ?? {};
    const examples = String(
      emitter["examples-dir"] ??
        emitter["examples-directory"] ??
        join(project, "examples"),
    )
      .replaceAll("{project-root}", project)
      .split("{version")[0];
    const prefix = relative(root, resolve(project, examples)).replaceAll(
      "\\",
      "/",
    );
    if (!prefix.startsWith("specification/") || prefix.includes(":"))
      throw new Error(`Examples outside candidate: ${examples}`);
    const paths = execFileSync(
      "git",
      ["-C", root, "ls-tree", "-r", comparisonSourceSha, "--", prefix],
      {
        encoding: "utf8",
        maxBuffer: 64 * 1024 * 1024,
      },
    )
      .trim()
      .split(/\r?\n/)
      .filter(Boolean);
    if (paths.length) exampleDirectories.add(prefix);
    for (const entry of paths) {
      const match = /^(100644|100755) blob ([a-f0-9]+)\t(.+)$/.exec(entry);
      if (!match) throw new Error(`Unsupported example input: ${entry}`);
      exampleInputs.set(match[3], match[2]);
    }
  }
  const blobHash = (bytes, expected) =>
    createHash(expected.length === 64 ? "sha256" : "sha1")
      .update(`blob ${bytes.length}\0`)
      .update(bytes)
      .digest("hex");
  const exampleFiles = [...exampleInputs.keys()].sort();
  async function verifyExampleInputs(requirePresent) {
    let cursor = 0;
    async function consumeInput() {
      while (cursor < exampleFiles.length) {
        const file = exampleFiles[cursor++];
        let bytes;
        try {
          bytes = await readFile(join(root, file));
        } catch (error) {
          if (error.code === "ENOENT" && !requirePresent) continue;
          throw error;
        }
        const expected = exampleInputs.get(file);
        if (blobHash(bytes, expected) !== expected)
          throw new Error(
            `Example input differs from comparison source: ${file}`,
          );
      }
    }
    await Promise.all(Array.from({ length: 16 }, consumeInput));
  }
  await verifyExampleInputs(false);
  console.log(
    `Restoring ${exampleFiles.length} tracked inputs from ${exampleDirectories.size} example directories.`,
  );
  if (exampleFiles.length) {
    const archiveDirectory = await mkdtemp(
      join(dirname(output), "operation-examples-"),
    );
    try {
      const archive = join(archiveDirectory, "examples.tar");
      execFileSync("git", [
        "-C",
        root,
        "archive",
        "--format=tar",
        "--output",
        archive,
        comparisonSourceSha,
        "--",
        ...[...exampleDirectories].sort(),
      ]);
      const extractionRoot =
        process.platform === "win32" ? `\\\\?\\${root}` : root;
      execFileSync("tar", ["-xf", archive, "-C", extractionRoot]);
      await verifyExampleInputs(true);
    } finally {
      await rm(archiveDirectory, { recursive: true, force: true });
    }
  }
  console.log(
    `Restored ${exampleFiles.length} tracked example inputs from the pinned source.`,
  );
  const results = [];
  let next = 0;
  let saving = Promise.resolve();
  const idleWorkers = [];
  let nextMessageId = 0;
  function startWorker() {
    const child = spawn(
      process.execPath,
      [process.argv[1], "--worker-server"],
      {
        stdio: ["ignore", "ignore", "pipe", "ipc"],
        windowsHide: true,
      },
    );
    const state = { child, uses: 0, stderr: "", pending: undefined };
    child.stderr.on("data", (chunk) => {
      state.stderr = (state.stderr + chunk).slice(-20_000);
    });
    child.on("message", (message) => {
      const pending = state.pending;
      if (!pending || pending.id !== message.id) return;
      state.pending = undefined;
      if (message.ok) pending.resolve(message.result);
      else pending.reject(new Error(message.error));
    });
    child.on("exit", (code) => {
      state.pending?.reject(
        new Error(`Worker ${code}, timeout=false: ${state.stderr}`),
      );
      state.pending = undefined;
    });
    return state;
  }
  async function run(request) {
    const state = idleWorkers.pop() ?? startWorker();
    state.uses++;
    try {
      const result = await new Promise((resolveResult, reject) => {
        const id = nextMessageId++;
        const timer = setTimeout(() => {
          state.pending = undefined;
          reject(new Error(`Worker timeout=true: ${state.stderr}`));
        }, 900_000);
        state.pending = {
          id,
          resolve: (value) => {
            clearTimeout(timer);
            resolveResult(value);
          },
          reject: (error) => {
            clearTimeout(timer);
            reject(error);
          },
        };
        state.child.send({ id, request });
      });
      if (state.uses >= 20) state.child.kill();
      else idleWorkers.push(state);
      return result;
    } catch (error) {
      state.child.kill();
      throw error;
    }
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
              comparisonSourceSha,
              candidateHeadSha,
              restoredExampleInputs: exampleFiles.length,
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
  for (const state of idleWorkers) state.child.kill();
  if (results.some((item) => !item.passed)) process.exitCode = 1;
}
