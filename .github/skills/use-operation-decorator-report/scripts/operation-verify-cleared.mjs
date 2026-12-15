import { createHash } from "node:crypto";
import { execFileSync, spawn } from "node:child_process";
import { readFile, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const ruleCode =
  "@azure-tools/typespec-azure-resource-manager/use-operation-decorator";
const hash = (value) => createHash("sha256").update(value).digest("hex");
function option(name) {
  const index = process.argv.indexOf(`--${name}`);
  if (index < 0 || !process.argv[index + 1])
    throw new Error(`Missing --${name}`);
  return process.argv[index + 1];
}

if (process.argv.includes("--worker")) {
  let input = "";
  for await (const chunk of process.stdin) input += chunk;
  const request = JSON.parse(input);
  const require = createRequire(join(request.analysisRoot, "package.json"));
  const compiler = await import(
    pathToFileURL(require.resolve("@typespec/compiler")).href
  );
  const project = join(request.root, request.projectRoot);
  const entrypoint = join(project, request.entrypoint);
  const host = {
    ...compiler.NodeHost,
    async writeFile(path) {
      throw new Error(`No-emit verification forbids writes: ${path}`);
    },
  };
  const [configured, configDiagnostics] = await compiler.resolveCompilerOptions(
    host,
    { entrypoint, cwd: project },
  );
  const program = await compiler.compile(host, entrypoint, {
    ...configured,
    noEmit: true,
    emit: [],
    linterRuleSetOverrides: undefined,
    linterRuleSet: { enable: { [ruleCode]: true } },
  });
  const diagnostics = [...configDiagnostics, ...program.diagnostics]
    .filter((item) => item.severity === "error" || item.code === ruleCode)
    .map(({ code, severity, message }) => ({ code, severity, message }));
  process.stdout.write(
    JSON.stringify({
      projectRoot: request.projectRoot,
      entrypoint: request.entrypoint,
      diagnostics,
      passed: diagnostics.length === 0,
    }),
  );
} else {
  const root = resolve(option("root"));
  const analysisRoot = resolve(option("analysis-root"));
  const manifest = JSON.parse(await readFile(option("manifest"), "utf8"));
  const supplemental = JSON.parse(await readFile(option("supplemental"), "utf8"));
  if (manifest.sourceSha !== supplemental.sourceSha)
    throw new Error("Primary and supplemental source revisions differ.");
  const requests = [
    ...manifest.projects.map((project) => ({
      ...project,
      entrypoint: "main.tsp",
    })),
    ...supplemental.projects.map((project) => ({
      ...project,
      entrypoint: "client.tsp",
    })),
  ]
    .filter((project) => project.targetDiagnostics.length > 0)
    .map(({ projectRoot, entrypoint }) => ({
      root,
      analysisRoot,
      projectRoot,
      entrypoint,
    }));
  const output = resolve(option("output"));
  const candidateHeadSha = execFileSync("git", ["-C", root, "rev-parse", "HEAD"], {
    encoding: "utf8",
  }).trim();
  const verifierSha256 = hash(await readFile(process.argv[1]));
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
      const timeout = setTimeout(() => child.kill(), 600_000);
      child.stdout.on("data", (chunk) => (stdout += chunk));
      child.stderr.on("data", (chunk) => (stderr += chunk));
      child.on("error", reject);
      child.on("exit", (code) => {
        clearTimeout(timeout);
        if (code !== 0)
          return reject(new Error(`Worker exited ${code}: ${stderr}`));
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
        result = { ...request, passed: false, error: String(error) };
      }
      results.push(result);
      console.log(
        `${result.passed ? "PASS" : "FAIL"} ${results.length}/${requests.length} ${request.projectRoot} (${request.entrypoint})`,
      );
      saving = saving.then(() =>
        writeFile(
          output,
          JSON.stringify(
            {
              reportSourceSha: manifest.sourceSha,
              candidateHeadSha,
              verifierSha256,
              ruleCode,
              expectedProjects: requests.length,
              completedProjects: results.length,
              passed:
                results.length === requests.length &&
                results.every((item) => item.passed),
              projects: [...results],
            },
            null,
            2,
          ) + "\n",
        ),
      );
      await saving;
    }
  }
  await Promise.all([consume(), consume()]);
  if (results.some((item) => !item.passed)) process.exitCode = 1;
}
