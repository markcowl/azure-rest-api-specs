import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { parseArgs } from "node:util";
import type { CategoryWorkerRequest } from "./category-worker.ts";
import {
  runReports,
  writeBicepParity,
  writeOperationCategories,
  writeOperationSummary,
} from "./runner.ts";
import { readWorkerRequest, runWorker } from "./worker.ts";

const usage = `Usage: typespec-arm-resource-data [options]

Options:
  --project <path>       Include projects whose repository-relative path contains this value.
  --service <name>       Include one service directory. May be repeated.
  --concurrency <count>  Maximum concurrent project workers (default: 4).
  --timeout <seconds>    Per-project timeout in seconds (default: 300).
  --resume               Reuse outputs whose source, inputs, dependencies, tool, and hashes match.
  --operation-summary    Write a compact SUMMARY.md from an existing operation-rule report.
  --operation-categories Classify an existing operation-rule report and write grouped findings.
  --bicep-parity <path>  Compare an existing arm-resource-action-attachment report with a local
                         copy of a Bicep parity report directory and enrich its READMEs.
  --bicep-parity-url <url>
                         Pinned GitHub URL of that Bicep parity report directory (required
                         with --bicep-parity).
  --rule <code>          Fully-qualified rule code or supported short name
                         (default: no-resource-name-conflict).
                         Also supports provider-or-resource-operation and
                         use-operation-decorator, model-as-resource, and
                         arm-resource-action-attachment.
  --source-ref <ref>     Git ref used for source links and metadata (default: HEAD).
  --source-repository <owner/repo>
                         GitHub repository used for source links and metadata
                         (default: Azure/azure-rest-api-specs).
  --tool-source-commit <ref>
                         Git ref containing the report tool used for generation (default: HEAD).
  --arm-library-package-url <url>
                         Immutable URL for an overridden ARM library package.
  --arm-library-package-version <version>
                         Version declared by the overridden ARM library package.
  --arm-library-package-integrity <sri>
                         SHA-512 SRI integrity of the overridden ARM library package.
  --arm-library-package-sha256 <hash>
                         SHA-256 of the local or published ARM library package.
  --arm-library-source-commit <sha>
                         Declared source commit of a locally built ARM library package.
  --arm-library-pr <number>
                         Pull request that produced the overridden ARM library package.
  --arm-library-pr-head-sha <sha>
                         Exact pull request head commit that produced the package.
  --report-directory <name>
                         Per-project report directory (default: resource-data).
  --root <path>          Repository root (default: current directory).
  --help                 Show this help.
`;

async function handleWorkerMessage(message: {
  id: number;
  input: string;
  output: string;
}): Promise<void> {
  try {
    const result = await runWorker(await readWorkerRequest(message.input));
    await writeFile(message.output, JSON.stringify(result));
    process.send!({ id: message.id, ok: true });
  } catch (error) {
    process.send!({ id: message.id, ok: false, error: String(error) });
  }
}

export async function main(): Promise<void> {
  const args = process.argv.slice(2);
  if (args[0] === "--internal-worker") {
    const request = await readWorkerRequest(args[1]);
    const result = await runWorker(request);
    await writeFile(args[2], JSON.stringify(result));
    return;
  }
  if (args[0] === "--internal-worker-server") {
    // Long-lived worker: load the compiler once and compile one project per IPC message.
    process.on("message", (message: { id: number; input: string; output: string }) => {
      void handleWorkerMessage(message);
    });
    return;
  }
  if (args[0] === "--internal-category-worker") {
    const { runCategoryWorker } = await import("./category-worker.ts");
    const request = JSON.parse(await readFile(args[1], "utf8")) as CategoryWorkerRequest;
    const result = await runCategoryWorker(request);
    await writeFile(args[2], JSON.stringify(result));
    return;
  }
  const parsed = parseArgs({
    args,
    options: {
      project: { type: "string", multiple: true, default: [] },
      service: { type: "string", multiple: true, default: [] },
      concurrency: { type: "string", default: "4" },
      timeout: { type: "string", default: "300" },
      resume: { type: "boolean", default: false },
      "operation-summary": { type: "boolean", default: false },
      "operation-categories": { type: "boolean", default: false },
      "bicep-parity": { type: "string" },
      "bicep-parity-url": { type: "string" },
      rule: { type: "string" },
      "source-ref": { type: "string", default: "HEAD" },
      "source-repository": { type: "string", default: "Azure/azure-rest-api-specs" },
      "tool-source-commit": { type: "string", default: "HEAD" },
      "arm-library-package-url": { type: "string" },
      "arm-library-package-version": { type: "string" },
      "arm-library-package-integrity": { type: "string" },
      "arm-library-package-sha256": { type: "string" },
      "arm-library-source-commit": { type: "string" },
      "arm-library-pr": { type: "string" },
      "arm-library-pr-head-sha": { type: "string" },
      "report-directory": { type: "string", default: "resource-data" },
      root: { type: "string", default: process.cwd() },
      help: { type: "boolean", short: "h", default: false },
    },
    strict: true,
  });
  if (parsed.values.help) {
    console.log(usage);
    return;
  }
  if (parsed.values["operation-summary"] && parsed.values["operation-categories"]) {
    throw new Error("--operation-summary and --operation-categories cannot be combined.");
  }
  if (parsed.values["bicep-parity"] !== undefined || parsed.values["bicep-parity-url"]) {
    if (
      !parsed.values["bicep-parity"] ||
      !parsed.values["bicep-parity-url"] ||
      parsed.values["operation-summary"] ||
      parsed.values["operation-categories"]
    ) {
      throw new Error(
        "--bicep-parity and --bicep-parity-url must be used together, without other report modes.",
      );
    }
    await writeBicepParity(
      resolve(parsed.values.root),
      parsed.values["report-directory"],
      parsed.values["bicep-parity"],
      parsed.values["bicep-parity-url"],
    );
    return;
  }
  if (parsed.values["operation-summary"]) {
    await writeOperationSummary(resolve(parsed.values.root), parsed.values["report-directory"]);
    return;
  }
  const concurrency = Number(parsed.values.concurrency);
  const timeoutSeconds = Number(parsed.values.timeout);
  if (!Number.isSafeInteger(concurrency) || concurrency < 1) {
    throw new Error("--concurrency must be a positive integer.");
  }
  if (!Number.isFinite(timeoutSeconds) || timeoutSeconds <= 0) {
    throw new Error("--timeout must be a positive number of seconds.");
  }
  if (parsed.values["operation-categories"]) {
    const report = await writeOperationCategories(
      resolve(parsed.values.root),
      parsed.values["report-directory"],
      {
        concurrency,
        timeoutMs: timeoutSeconds * 1000,
        resume: parsed.values.resume,
        toolSourceCommit: parsed.values["tool-source-commit"],
      },
    );
    if (report.projects.some((project) => project.semanticCheck === "failed")) {
      process.exitCode = 1;
    }
    return;
  }
  const publishedValues = [
    parsed.values["arm-library-package-url"],
    parsed.values["arm-library-package-version"],
    parsed.values["arm-library-package-integrity"],
    parsed.values["arm-library-package-sha256"],
    parsed.values["arm-library-pr"],
    parsed.values["arm-library-pr-head-sha"],
  ];
  const published = [
    parsed.values["arm-library-package-url"],
    parsed.values["arm-library-package-integrity"],
    parsed.values["arm-library-pr"],
    parsed.values["arm-library-pr-head-sha"],
  ].some((value) => value !== undefined);
  const local =
    !published &&
    (parsed.values["arm-library-package-version"] !== undefined ||
      parsed.values["arm-library-package-sha256"] !== undefined);
  if (published && !publishedValues.every(Boolean)) {
    throw new Error(
      "Published package provenance requires URL, version, integrity, SHA-256, PR, and PR head SHA.",
    );
  }
  if (
    local &&
    ![
      parsed.values["arm-library-package-version"],
      parsed.values["arm-library-package-sha256"],
      parsed.values["arm-library-source-commit"],
    ].every(Boolean)
  ) {
    throw new Error(
      "Local package provenance requires --arm-library-package-version, --arm-library-package-sha256, and --arm-library-source-commit.",
    );
  }
  const pullRequest = Number(parsed.values["arm-library-pr"]);
  const manifest = await runReports({
    repositoryRoot: resolve(parsed.values.root),
    sourceRef: parsed.values["source-ref"],
    sourceRepository: parsed.values["source-repository"],
    toolSourceCommit: parsed.values["tool-source-commit"],
    services: parsed.values.service,
    projects: parsed.values.project,
    concurrency,
    timeoutMs: timeoutSeconds * 1000,
    resume: parsed.values.resume,
    rule: parsed.values.rule,
    reportDirectory: parsed.values["report-directory"],
    armLibrarySourceCommit: parsed.values["arm-library-source-commit"],
    armLibraryProvenance: published
      ? {
          packageUrl: parsed.values["arm-library-package-url"]!,
          packageVersion: parsed.values["arm-library-package-version"]!,
          packageIntegrity: parsed.values["arm-library-package-integrity"]!,
          packageSha256: parsed.values["arm-library-package-sha256"]!,
          pullRequest,
          prHeadSha: parsed.values["arm-library-pr-head-sha"]!,
        }
      : local
        ? {
            kind: "local-package",
            packageVersion: parsed.values["arm-library-package-version"]!,
            packageSha256: parsed.values["arm-library-package-sha256"]!,
            sourceCommit: parsed.values["arm-library-source-commit"]!,
          }
        : undefined,
  });
  if (
    manifest.projects.some(
      (project) =>
        project.status === "failed-compilation" ||
        project.status === "failed-analysis" ||
        project.status === "timed-out" ||
        project.status === "blocked-rule-unavailable",
    )
  ) {
    process.exitCode = 1;
  }
}
