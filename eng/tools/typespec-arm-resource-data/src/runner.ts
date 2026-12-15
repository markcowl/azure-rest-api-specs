import { findTypeSpecProjects } from "@azure-tools/specs-shared/typespec-projects";
import { execFile, spawn, type ChildProcess } from "node:child_process";
import { createHash } from "node:crypto";
import {
  mkdir,
  readFile,
  readdir,
  rm,
  stat,
  writeFile,
} from "node:fs/promises";
import { dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import {
  createOperationExecutiveSummary,
  createProjectReadme,
  createReadme,
  createSummary,
  operationSummaryMarker,
} from "./aggregate.ts";
import {
  correlateBicepParity,
  type BicepFolder,
  type BicepGap,
  type BicepParityInputs,
} from "./bicep-parity.ts";
import {
  classifyProject,
  createCategorizedSummary,
  createCategoryProjectReadme,
  needsSemanticCheck,
  operationRowsFromCsv,
  resourceRowsFromCsv,
  type CategoryProject,
  type CategoryReport,
} from "./categories.ts";
import type { CategoryWorkerRequest } from "./category-worker.ts";
import { discoverProjects, filterProjects } from "./discovery.ts";
import { atomicWriteFile, hashFiles, replaceDirectory } from "./io.ts";
import { sha256 } from "./report.ts";
import {
  actionAttachmentRuleCode,
  getRuleDefinition,
  providerOrResourceRuleCode,
  referenceToolCommit,
  type AnalysisConfiguration,
  type ArmLibraryProvenance,
  type InventoryReconciliation,
  type Manifest,
  type ProjectInventory,
  type ProjectResult,
  type RuleDefinition,
  type TargetRuleMetadata,
} from "./types.ts";
import type { WorkerRequest } from "./worker.ts";

const execFileAsync = promisify(execFile);
const reportToolPackage = "@azure-tools/typespec-arm-resource-data-report";

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export interface RunOptions {
  repositoryRoot: string;
  sourceRef?: string;
  toolSourceCommit?: string;
  services: string[];
  projects: string[];
  concurrency: number;
  timeoutMs: number;
  resume: boolean;
  reportDirectory?: string;
  armLibraryProvenance?: ArmLibraryProvenance;
  armLibrarySourceCommit?: string;
  rule?: string;
}

export function validateReportDirectoryName(value: string): string {
  if (
    value.length === 0 ||
    value === "." ||
    value === ".." ||
    value.includes("/") ||
    value.includes("\\") ||
    !/^[A-Za-z0-9][A-Za-z0-9._-]*$/.test(value)
  ) {
    throw new Error(
      "--report-directory must be a single portable directory name without path separators.",
    );
  }
  return value;
}

export function validateArmLibraryProvenance(
  value: ArmLibraryProvenance,
): ArmLibraryProvenance {
  if ("kind" in value) {
    if (value.kind !== "local-package")
      throw new Error("Unknown ARM library provenance kind.");
    if (value.packageVersion.trim().length === 0) {
      throw new Error("--arm-library-package-version must not be empty.");
    }
    if (!/^[0-9a-f]{64}$/i.test(value.packageSha256)) {
      throw new Error(
        "--arm-library-package-sha256 must be a 64-character SHA-256 hash.",
      );
    }
    return {
      kind: "local-package",
      packageVersion: value.packageVersion,
      packageSha256: value.packageSha256.toLowerCase(),
      sourceCommit: validateSourceCommit(value.sourceCommit),
    };
  }
  let packageUrl: URL;
  try {
    packageUrl = new URL(value.packageUrl);
  } catch {
    throw new Error("--arm-library-package-url must be an absolute URL.");
  }
  if (packageUrl.protocol !== "https:") {
    throw new Error("--arm-library-package-url must use HTTPS.");
  }
  if (value.packageVersion.trim().length === 0) {
    throw new Error("--arm-library-package-version must not be empty.");
  }
  if (!/^sha512-[A-Za-z0-9+/]+={0,2}$/.test(value.packageIntegrity)) {
    throw new Error(
      "--arm-library-package-integrity must be a SHA-512 SRI value.",
    );
  }
  if (!/^[0-9a-f]{64}$/i.test(value.packageSha256)) {
    throw new Error(
      "--arm-library-package-sha256 must be a 64-character SHA-256 hash.",
    );
  }
  if (!Number.isSafeInteger(value.pullRequest) || value.pullRequest < 1) {
    throw new Error("--arm-library-pr must be a positive integer.");
  }
  if (!/^[0-9a-f]{40}$/i.test(value.prHeadSha)) {
    throw new Error(
      "--arm-library-pr-head-sha must be a 40-character Git commit SHA.",
    );
  }
  return {
    packageUrl: packageUrl.href,
    packageVersion: value.packageVersion,
    packageIntegrity: value.packageIntegrity,
    packageSha256: value.packageSha256.toLowerCase(),
    pullRequest: value.pullRequest,
    prHeadSha: value.prHeadSha.toLowerCase(),
  };
}

function validateSourceCommit(value: string): string {
  if (!/^[0-9a-f]{40}$/i.test(value)) {
    throw new Error(
      "--arm-library-source-commit must be a 40-character Git commit SHA.",
    );
  }
  return value.toLowerCase();
}

function analysisConfiguration(
  rule: RuleDefinition,
  provenance: ArmLibraryProvenance | undefined,
  sourceCommit: string | undefined,
): AnalysisConfiguration {
  const declaredCommit = sourceCommit
    ? validateSourceCommit(sourceCommit)
    : undefined;
  const provenanceCommit = provenance
    ? "kind" in provenance
      ? provenance.sourceCommit
      : provenance.prHeadSha
    : undefined;
  if (
    declaredCommit &&
    provenanceCommit &&
    declaredCommit !== provenanceCommit
  ) {
    throw new Error(
      "The declared ARM source commit does not match package provenance.",
    );
  }
  if (!rule.verifiedBehaviorCommit && !provenance && !declaredCommit) {
    throw new Error(
      `The ${rule.shortName} rule requires an explicit ARM library source commit or package provenance.`,
    );
  }
  return {
    ruleCode: rule.code,
    ruleSourceCommit:
      provenanceCommit ?? declaredCommit ?? rule.verifiedBehaviorCommit,
    sourceCommitEvidence: provenance
      ? "kind" in provenance
        ? "local-package-declared"
        : "pr-package-declared"
      : declaredCommit
        ? "user-declared"
        : "rule-baseline",
    operationCorrelationMode: rule.operationCorrelationMode,
    linterConfiguration: "selected-rule-only",
    configuredRulesetValidation: "without-running-rules",
  };
}

async function reportToolSourceHash(): Promise<string> {
  const toolRoot = fileURLToPath(new URL("..", import.meta.url));
  const sourceFiles = await readdir(join(toolRoot, "src"), {
    withFileTypes: true,
  });
  const commandFiles = await readdir(join(toolRoot, "cmd"), {
    withFileTypes: true,
  });
  return hashFiles(
    [
      join(toolRoot, "package.json"),
      ...sourceFiles
        .filter((entry) => entry.isFile())
        .map((entry) => join(toolRoot, "src", entry.name)),
      ...commandFiles
        .filter((entry) => entry.isFile())
        .map((entry) => join(toolRoot, "cmd", entry.name)),
    ],
    toolRoot,
  );
}

function projectOutputDirectory(
  repositoryRoot: string,
  projectRoot: string,
  reportDirectory: string,
) {
  return resolve(repositoryRoot, projectRoot, reportDirectory);
}

function aggregateOutputDirectory(
  repositoryRoot: string,
  reportDirectory: string,
) {
  const base = join(
    repositoryRoot,
    "documentation",
    "typespec-arm-resource-data",
  );
  return reportDirectory === "resource-data"
    ? base
    : join(base, reportDirectory);
}

async function packageVersion(
  repositoryRoot: string,
  packageName: string,
): Promise<string> {
  const installedPath = join(
    repositoryRoot,
    "node_modules",
    ...packageName.split("/"),
    "package.json",
  );
  try {
    return (
      JSON.parse(await readFile(installedPath, "utf8")) as { version: string }
    ).version;
  } catch (error) {
    if (
      packageName !== reportToolPackage ||
      !(error instanceof Error && "code" in error && error.code === "ENOENT")
    ) {
      throw error;
    }
    const workspacePath = join(
      repositoryRoot,
      "eng",
      "tools",
      "typespec-arm-resource-data",
      "package.json",
    );
    return (
      JSON.parse(await readFile(workspacePath, "utf8")) as { version: string }
    ).version;
  }
}

async function gitSha(repositoryRoot: string, ref: string): Promise<string> {
  return (
    await execFileAsync("git", ["rev-parse", ref], { cwd: repositoryRoot })
  ).stdout.trim();
}

async function gitTimestamp(
  repositoryRoot: string,
  ref: string,
): Promise<string> {
  return (
    await execFileAsync("git", ["show", "-s", "--format=%cI", ref], {
      cwd: repositoryRoot,
    })
  ).stdout.trim();
}

async function gitFile(
  repositoryRoot: string,
  ref: string,
  path: string,
): Promise<Buffer> {
  return new Promise<Buffer>((resolvePromise, reject) => {
    execFile(
      "git",
      ["show", `${ref}:${path}`],
      { cwd: repositoryRoot, encoding: "buffer", maxBuffer: 100 * 1024 * 1024 },
      (error, stdout) => {
        if (error)
          reject(new Error(`git show ${ref}:${path} failed`, { cause: error }));
        else resolvePromise(stdout);
      },
    );
  });
}

async function pnpmVersion(repositoryRoot: string): Promise<string> {
  const command =
    process.platform === "win32" ? (process.env.ComSpec ?? "cmd.exe") : "pnpm";
  const args =
    process.platform === "win32"
      ? ["/d", "/s", "/c", "pnpm --version"]
      : ["--version"];
  return (
    await execFileAsync(command, args, { cwd: repositoryRoot })
  ).stdout.trim();
}

async function inspectTargetRule(
  armLibraryVersion: string,
  definition: RuleDefinition,
): Promise<TargetRuleMetadata | undefined> {
  const module =
    (await import("@azure-tools/typespec-azure-resource-manager")) as {
      $linter?: {
        rules?: { name: string; severity: string; url?: string }[];
        ruleSets?: Record<string, { enable?: Record<string, boolean> }>;
      };
    };
  const rule = module.$linter?.rules?.find(
    (candidate) => candidate.name === definition.shortName,
  );
  if (!rule) return undefined;
  return {
    code: definition.code,
    shortName: definition.shortName,
    documentationUrl: rule.url ?? definition.documentationUrl,
    severity: rule.severity,
    enabledByDefault:
      module.$linter?.ruleSets?.all?.enable?.[definition.code] === true,
    installedPackage: `@azure-tools/typespec-azure-resource-manager@${armLibraryVersion}`,
    verifiedBehaviorCommit: definition.verifiedBehaviorCommit,
  };
}

async function projectInputHash(
  repositoryRoot: string,
  sourceSha: string,
  project: ProjectInventory,
  reportDirectory: string,
): Promise<string> {
  const { stdout } = await execFileAsync(
    "git",
    ["ls-tree", "-r", sourceSha, "--", project.root],
    {
      cwd: repositoryRoot,
      maxBuffer: 10 * 1024 * 1024,
    },
  );
  const entries = stdout
    .split(/\r?\n/)
    .filter(Boolean)
    .map((line) => {
      const [metadata, rawPath] = line.split("\t", 2);
      const path = rawPath.replaceAll("\\", "/");
      const blob = metadata.split(" ")[2];
      return { path, blob };
    })
    .filter(
      ({ path }) =>
        path.endsWith(".tsp") ||
        path.endsWith(".yaml") ||
        path.endsWith(".json"),
    )
    .filter(
      ({ path }) =>
        !path.startsWith(`${project.root}/resource-data/`) &&
        !path.startsWith(`${project.root}/${reportDirectory}/`) &&
        !new RegExp(`^${escapeRegExp(project.root)}/[^/]+/status\\.json$`).test(
          path,
        ),
    )
    .sort((left, right) => left.path.localeCompare(right.path));
  const hash = createHash("sha256");
  for (const entry of entries) {
    hash.update(entry.path);
    hash.update("\0");
    hash.update(entry.blob);
    hash.update("\0");
  }
  return hash.digest("hex");
}

async function validateStoredResult(
  repositoryRoot: string,
  result: ProjectResult,
  reportDirectory: string,
): Promise<boolean> {
  const output = projectOutputDirectory(
    repositoryRoot,
    result.projectRoot,
    reportDirectory,
  );
  try {
    const persisted = JSON.parse(
      await readFile(join(output, "status.json"), "utf8"),
    ) as ProjectResult;
    if (JSON.stringify(persisted) !== JSON.stringify(result)) return false;
    const successful =
      result.status === "succeeded-findings" ||
      result.status === "succeeded-clean" ||
      result.status === "zero-resource";
    const required = successful
      ? [
          "resourcesCsv",
          "operationsCsv",
          "diagnosticsJson",
          ...(result.findingCount > 0 ? ["readmeMd"] : []),
        ]
      : result.status === "failed-compilation" ||
          result.status === "failed-analysis" ||
          result.status === "timed-out"
        ? [
            "errorsMd",
            ...(result.findingCount > 0 ? ["readmeMd", "diagnosticsJson"] : []),
          ]
        : [];
    if (
      required.some(
        (key) => !result.outputHashes[key as keyof typeof result.outputHashes],
      )
    ) {
      return false;
    }
    const checks: [string, string | undefined][] = [
      ["resources.csv", result.outputHashes.resourcesCsv],
      ["operations.csv", result.outputHashes.operationsCsv],
      ["diagnostics.json", result.outputHashes.diagnosticsJson],
      ["README.md", result.outputHashes.readmeMd],
      ["errors.md", result.outputHashes.errorsMd],
    ];
    for (const [name, hash] of checks) {
      if (hash && sha256(await readFile(join(output, name))) !== hash)
        return false;
    }
    const statusForHash = structuredClone(result);
    statusForHash.outputHashes.statusJson = "";
    return (
      sha256(`${JSON.stringify(statusForHash, null, 2)}\n`) ===
      result.outputHashes.statusJson
    );
  } catch {
    return false;
  }
}

export async function canResume(
  repositoryRoot: string,
  request: WorkerRequest,
): Promise<ProjectResult | undefined> {
  const output = projectOutputDirectory(
    repositoryRoot,
    request.project.root,
    request.reportDirectory,
  );
  try {
    const result = JSON.parse(
      await readFile(join(output, "status.json"), "utf8"),
    ) as ProjectResult;
    if (
      !["succeeded-findings", "succeeded-clean", "zero-resource"].includes(
        result.status,
      ) ||
      result.sourceSha !== request.sourceSha ||
      result.toolVersion !== request.toolVersion ||
      result.toolSourceCommit !== request.toolSourceCommit ||
      result.toolSourceHash !== request.toolSourceHash ||
      result.sourceLockHash !== request.sourceLockHash ||
      result.reportLockHash !== request.reportLockHash ||
      result.projectInputHash !== request.projectInputHash ||
      result.compilerVersion !== request.compilerVersion ||
      result.armLibraryVersion !== request.armLibraryVersion ||
      result.rulesetVersion !== request.rulesetVersion ||
      JSON.stringify(result.analysis) !== JSON.stringify(request.analysis) ||
      JSON.stringify(result.armLibraryProvenance) !==
        JSON.stringify(request.armLibraryProvenance) ||
      result.reportDirectory !== request.reportDirectory
    ) {
      return undefined;
    }
    if (
      result.outputHashes.readmeMd &&
      sha256(createProjectReadme(result)) !== result.outputHashes.readmeMd
    ) {
      return undefined;
    }
    return (await validateStoredResult(
      repositoryRoot,
      result,
      request.reportDirectory,
    ))
      ? result
      : undefined;
  } catch {
    return undefined;
  }
}

export async function runChild(
  request: WorkerRequest,
  timeoutMs: number,
  command = fileURLToPath(
    new URL("../cmd/typespec-arm-resource-data.js", import.meta.url),
  ),
): Promise<ProjectResult> {
  if (persistentWorkers.enabled) {
    return runPersistentWorker(request, timeoutMs, command);
  }
  return runWorkerProcess(
    request.repositoryRoot,
    `${request.project.root}\0${request.reportDirectory}`,
    request,
    timeoutMs,
    "--internal-worker",
    command,
  );
}

interface PersistentWorker {
  child: ChildProcess;
  uses: number;
  pending?: {
    id: number;
    resolve: () => void;
    reject: (error: Error) => void;
  };
}

// Reusing processes avoids reloading the compiler and libraries for every project.
const persistentWorkers = {
  enabled: false,
  maxUses: 40,
  idle: [] as PersistentWorker[],
  all: new Set<PersistentWorker>(),
  nextId: 0,
};

export function enablePersistentWorkers(maxUses = 40): void {
  persistentWorkers.enabled = true;
  persistentWorkers.maxUses = maxUses;
}

export function shutdownPersistentWorkers(): void {
  for (const worker of persistentWorkers.all) worker.child.kill();
  persistentWorkers.all.clear();
  persistentWorkers.idle = [];
}

function startPersistentWorker(
  repositoryRoot: string,
  command: string,
): PersistentWorker {
  const child = spawn(process.execPath, [command, "--internal-worker-server"], {
    cwd: repositoryRoot,
    stdio: ["ignore", "inherit", "inherit", "ipc"],
  });
  const worker: PersistentWorker = { child, uses: 0 };
  persistentWorkers.all.add(worker);
  child.on(
    "message",
    (message: { id: number; ok: boolean; error?: string }) => {
      const pending = worker.pending;
      if (!pending || pending.id !== message.id) return;
      worker.pending = undefined;
      if (message.ok) pending.resolve();
      else pending.reject(new Error(message.error ?? "Worker failed"));
    },
  );
  child.once("exit", (code) => {
    persistentWorkers.all.delete(worker);
    persistentWorkers.idle = persistentWorkers.idle.filter(
      (item) => item !== worker,
    );
    worker.pending?.reject(new Error(`Worker exited with code ${code}`));
    worker.pending = undefined;
  });
  return worker;
}

async function runPersistentWorker(
  request: WorkerRequest,
  timeoutMs: number,
  command: string,
): Promise<ProjectResult> {
  const repositoryRoot = request.repositoryRoot;
  const scratch = join(
    repositoryRoot,
    "node_modules",
    ".cache",
    "typespec-arm-resource-data",
  );
  await mkdir(scratch, { recursive: true });
  const id = createHash("sha256")
    .update(`${request.project.root}\0${request.reportDirectory}`)
    .digest("hex")
    .slice(0, 16);
  const input = join(scratch, `${id}.request.json`);
  const output = join(scratch, `${id}.result.json`);
  await writeFile(input, JSON.stringify(request));
  const worker =
    persistentWorkers.idle.pop() ??
    startPersistentWorker(repositoryRoot, command);
  worker.uses++;
  try {
    await new Promise<void>((resolvePromise, reject) => {
      const messageId = persistentWorkers.nextId++;
      const timer = setTimeout(() => {
        worker.pending = undefined;
        worker.child.kill("SIGKILL");
        reject(new Error(`Project timed out after ${timeoutMs}ms`));
      }, timeoutMs);
      worker.pending = {
        id: messageId,
        resolve: () => {
          clearTimeout(timer);
          resolvePromise();
        },
        reject: (error) => {
          clearTimeout(timer);
          reject(error);
        },
      };
      worker.child.send({ id: messageId, input, output });
    });
    const result = JSON.parse(await readFile(output, "utf8")) as ProjectResult;
    if (worker.uses >= persistentWorkers.maxUses) worker.child.kill();
    else persistentWorkers.idle.push(worker);
    return result;
  } catch (error) {
    worker.child.kill();
    throw error;
  } finally {
    await rm(input, { force: true });
    await rm(output, { force: true });
  }
}

async function runWorkerProcess<T>(
  repositoryRoot: string,
  cacheKey: string,
  request: unknown,
  timeoutMs: number,
  mode: string,
  command = fileURLToPath(
    new URL("../cmd/typespec-arm-resource-data.js", import.meta.url),
  ),
): Promise<T> {
  const scratch = join(
    repositoryRoot,
    "node_modules",
    ".cache",
    "typespec-arm-resource-data",
  );
  await mkdir(scratch, { recursive: true });
  const id = createHash("sha256").update(cacheKey).digest("hex").slice(0, 16);
  const input = join(scratch, `${id}.request.json`);
  const output = join(scratch, `${id}.result.json`);
  await writeFile(input, JSON.stringify(request));
  try {
    await new Promise<void>((resolvePromise, reject) => {
      let timedOut = false;
      const child = spawn(process.execPath, [command, mode, input, output], {
        cwd: repositoryRoot,
        stdio: ["ignore", "inherit", "inherit"],
      });
      const timer = setTimeout(() => {
        timedOut = true;
        child.kill("SIGKILL");
      }, timeoutMs);
      child.once("error", (error) => {
        clearTimeout(timer);
        reject(error);
      });
      child.once("close", (code) => {
        clearTimeout(timer);
        if (timedOut) {
          reject(new Error(`Project timed out after ${timeoutMs}ms`));
        } else if (code === 0) {
          resolvePromise();
        } else {
          reject(new Error(`Worker exited with code ${code}`));
        }
      });
    });
    return JSON.parse(await readFile(output, "utf8")) as T;
  } finally {
    await rm(input, { force: true });
    await rm(output, { force: true });
  }
}

async function runPool<T, R>(
  items: T[],
  concurrency: number,
  execute: (item: T) => Promise<R>,
): Promise<R[]> {
  const results: R[] = [];
  let next = 0;
  async function worker() {
    while (next < items.length) {
      const index = next++;
      results[index] = await execute(items[index]);
    }
  }
  await Promise.all(
    Array.from({ length: Math.min(concurrency, items.length) }, worker),
  );
  return results;
}

function emptyResult(
  project: ProjectInventory,
  status: ProjectResult["status"],
  base: Omit<
    ProjectResult,
    | "service"
    | "projectRoot"
    | "entrypoint"
    | "classification"
    | "status"
    | "resourceCount"
    | "operationCount"
    | "diagnosticCount"
    | "findingCount"
    | "affectedLogicalNames"
    | "correlatedResourceCount"
    | "matchedDiagnosticCount"
    | "partialDiagnosticCount"
    | "unmatchedDiagnosticCount"
    | "targetDiagnostics"
    | "diagnostics"
    | "outputHashes"
  >,
): ProjectResult {
  return {
    service: project.service,
    projectRoot: project.root,
    entrypoint: project.main ?? project.client,
    classification: project.classification,
    status,
    resourceCount: 0,
    operationCount: 0,
    diagnosticCount: 0,
    findingCount: 0,
    affectedLogicalNames: [],
    correlatedResourceCount: 0,
    matchedDiagnosticCount: 0,
    partialDiagnosticCount: 0,
    unmatchedDiagnosticCount: 0,
    targetDiagnostics: [],
    ...base,
    diagnostics: { errors: 0, warnings: 0, total: 0 },
    outputHashes: { statusJson: "" },
  };
}

async function writeStatusOnly(
  repositoryRoot: string,
  result: ProjectResult,
  reportDirectory: string,
): Promise<void> {
  const contentForHash = structuredClone(result);
  contentForHash.outputHashes.statusJson = "";
  result.outputHashes.statusJson = sha256(
    `${JSON.stringify(contentForHash, null, 2)}\n`,
  );
  await replaceDirectory(
    projectOutputDirectory(repositoryRoot, result.projectRoot, reportDirectory),
    { "status.json": `${JSON.stringify(result, null, 2)}\n` },
  );
}

async function reconcileInventory(
  repositoryRoot: string,
  inventory: ProjectInventory[],
): Promise<InventoryReconciliation> {
  const configured = await findTypeSpecProjects(
    join(repositoryRoot, "specification"),
  );
  const configuredRelative = configured.map((path) =>
    relative(repositoryRoot, path).split(sep).join("/"),
  );
  const configuredArm = configuredRelative.filter((path) =>
    path.includes("/resource-manager/"),
  );
  const discovered = new Set(inventory.map((project) => project.root));
  const configuredSet = new Set(configuredArm);
  const missing = configuredArm.filter((path) => !discovered.has(path));
  const reportOnly = [...discovered]
    .filter((path) => !configuredSet.has(path))
    .sort();
  return {
    configuredTypeSpecProjects: configuredRelative.length,
    configuredArmProjects: configuredArm.length,
    discoveredArmProjects: inventory.length,
    missingFromReportInventory: missing,
    reportOnlyProjects: reportOnly,
    explanation:
      missing.length === 0 && reportOnly.length === 0
        ? "The configured ARM validation inventory and the Git-backed report inventory match."
        : `Inventory differences are explicit. Missing report projects (${missing.length}) either ` +
          `lack a tracked tspconfig.yaml/main.tsp/client.tsp combination or use a non-YAML config ` +
          `recognized by validation; report-only projects (${reportOnly.length}) are tracked by Git ` +
          "but were not returned by the filesystem validation inventory.",
  };
}

function assertManifestArithmetic(manifest: Manifest): void {
  const expected = createSummary(manifest.projects);
  if (JSON.stringify(expected) !== JSON.stringify(manifest.summary)) {
    throw new Error(
      "Manifest summary arithmetic does not match project records.",
    );
  }
  if (
    new Set(manifest.projects.map((project) => project.projectRoot)).size !==
    manifest.projects.length
  ) {
    throw new Error("Manifest contains duplicate project roots.");
  }
}

function assertPinnedSourceLinks(manifest: Manifest): void {
  const urls = manifest.projects.flatMap((project) =>
    project.targetDiagnostics.flatMap((diagnostic) => [
      diagnostic.sourceUrl,
      diagnostic.triggerOperation?.definition ?? "",
      diagnostic.triggerOperation?.interfaceDefinition ?? "",
      ...diagnostic.correlatedResources.flatMap((resource) => [
        resource.resourceDefinition,
        resource.authoredSource,
        ...resource.operations.map(
          (operation) => operation.operationDefinition,
        ),
      ]),
    ]),
  );
  const prefix = `https://github.com/Azure/azure-rest-api-specs/blob/${manifest.sourceSha}/`;
  for (const url of urls.filter(Boolean)) {
    if (!url.startsWith(prefix)) {
      throw new Error(
        `Source link is not pinned to ${manifest.sourceSha}: ${url}`,
      );
    }
  }
}

export async function validateGeneratedReport(
  repositoryRoot: string,
  manifest: Manifest,
): Promise<void> {
  assertManifestArithmetic(manifest);
  assertPinnedSourceLinks(manifest);
  for (const project of manifest.projects) {
    if (
      !(await validateStoredResult(
        repositoryRoot,
        project,
        manifest.reportDirectory,
      ))
    ) {
      throw new Error(
        `Generated output validation failed for ${project.projectRoot}.`,
      );
    }
    if (!project.outputHashes.readmeMd) continue;
    const projectDirectory = projectOutputDirectory(
      repositoryRoot,
      project.projectRoot,
      manifest.reportDirectory,
    );
    const projectReadme = await readFile(
      join(projectDirectory, "README.md"),
      "utf8",
    );
    for (const match of projectReadme.matchAll(/\]\(([^)]+)\)/g)) {
      const target = match[1];
      if (/^[a-z]+:/i.test(target) || target.startsWith("#")) continue;
      const resolved = resolve(projectDirectory, target.split("#", 1)[0]);
      if (!(await stat(resolved)).isFile()) {
        throw new Error(`Project README link does not resolve: ${target}`);
      }
    }
  }
  const aggregateDirectory = aggregateOutputDirectory(
    repositoryRoot,
    manifest.reportDirectory,
  );
  const readme = await readFile(join(aggregateDirectory, "README.md"), "utf8");
  if (sha256(readme) !== manifest.aggregateOutputHashes.readmeMd) {
    throw new Error("Aggregate README hash does not match the manifest.");
  }
  for (const match of readme.matchAll(/\]\(([^)]+)\)/g)) {
    const target = match[1];
    if (/^[a-z]+:/i.test(target) || target.startsWith("#")) continue;
    const resolved = resolve(aggregateDirectory, target.split("#", 1)[0]);
    if (!(await stat(resolved)).isFile()) {
      throw new Error(`Aggregate README link does not resolve: ${target}`);
    }
  }
}

export async function writeOperationSummary(
  repositoryRoot: string,
  reportDirectory: string,
): Promise<void> {
  const root = resolve(repositoryRoot);
  const report = validateReportDirectoryName(reportDirectory);
  const directory = aggregateOutputDirectory(root, report);
  const manifest = JSON.parse(
    await readFile(join(directory, "manifest.json"), "utf8"),
  ) as Manifest;
  if (manifest.reportDirectory !== report || manifest.reportId !== report) {
    throw new Error(
      "Report manifest does not match the requested report directory.",
    );
  }
  const summary = createOperationExecutiveSummary(manifest);
  await validateGeneratedReport(root, manifest);
  await atomicWriteFile(join(directory, "SUMMARY.md"), summary);
}

export async function readBicepParityInputs(
  directory: string,
  reportUrl: string,
): Promise<BicepParityInputs> {
  if (
    !/^https:\/\/github\.com\/[^/]+\/[^/]+\/(blob|tree)\/[^/]+\/.+[^/]$/.test(
      reportUrl,
    )
  ) {
    throw new Error(
      "--bicep-parity-url must be an https GitHub URL of the Bicep report directory.",
    );
  }
  const files = ["manifest.json", "poro-gaps.json", "findings.json"] as const;
  const contents = await Promise.all(
    files.map((file) => readFile(join(directory, file), "utf8")),
  );
  const [bicepManifest, poroGaps, bicepFindings] = contents.map(
    (content): unknown => JSON.parse(content),
  ) as [
    { date?: string; specsCommit?: string; bicepTypesCommit?: string },
    { gaps?: BicepGap[] },
    { folders?: BicepFolder[] },
  ];
  if (
    !bicepManifest.date ||
    !/^[0-9a-f]{40}$/.test(bicepManifest.specsCommit ?? "") ||
    !/^[0-9a-f]{40}$/.test(bicepManifest.bicepTypesCommit ?? "") ||
    !Array.isArray(poroGaps.gaps) ||
    !Array.isArray(bicepFindings.folders)
  ) {
    throw new Error(
      `${directory} does not contain a supported Bicep parity report.`,
    );
  }
  return {
    reportUrl,
    reportDate: bicepManifest.date,
    specsCommit: bicepManifest.specsCommit!,
    bicepTypesCommit: bicepManifest.bicepTypesCommit!,
    inputHashes: Object.fromEntries(
      files.map((file, index) => [file, sha256(contents[index])]),
    ),
    gaps: poroGaps.gaps,
    folders: bicepFindings.folders,
  };
}

export async function writeBicepParity(
  repositoryRoot: string,
  reportDirectory: string,
  bicepDirectory: string,
  bicepReportUrl: string,
): Promise<Manifest> {
  const root = resolve(repositoryRoot);
  const report = validateReportDirectoryName(reportDirectory);
  const directory = aggregateOutputDirectory(root, report);
  const manifest = JSON.parse(
    await readFile(join(directory, "manifest.json"), "utf8"),
  ) as Manifest;
  if (
    manifest.reportDirectory !== report ||
    manifest.reportId !== report ||
    manifest.analysis.ruleCode !== actionAttachmentRuleCode
  ) {
    throw new Error(
      "Bicep parity enrichment requires an arm-resource-action-attachment report.",
    );
  }
  delete manifest.bicepParity;
  const inputs = await readBicepParityInputs(
    resolve(bicepDirectory),
    bicepReportUrl,
  );
  const operationsByProject = new Map<
    string,
    ReturnType<typeof operationRowsFromCsv>
  >();
  for (const project of manifest.projects) {
    if (!project.outputHashes.operationsCsv) continue;
    const output = projectOutputDirectory(root, project.projectRoot, report);
    const csv = await readFile(join(output, "operations.csv"), "utf8");
    if (sha256(csv) !== project.outputHashes.operationsCsv) {
      throw new Error(
        `operations.csv hash does not match for ${project.projectRoot}.`,
      );
    }
    operationsByProject.set(project.projectRoot, operationRowsFromCsv(csv));
  }
  const parity = correlateBicepParity(manifest, operationsByProject, inputs);
  for (const project of manifest.projects) {
    if (!project.outputHashes.readmeMd) continue;
    const output = projectOutputDirectory(root, project.projectRoot, report);
    const readme = createProjectReadme(project, parity);
    project.outputHashes.readmeMd = sha256(readme);
    project.outputHashes.statusJson = "";
    project.outputHashes.statusJson = sha256(
      `${JSON.stringify(project, null, 2)}\n`,
    );
    await atomicWriteFile(join(output, "README.md"), readme);
    await atomicWriteFile(
      join(output, "status.json"),
      `${JSON.stringify(project, null, 2)}\n`,
    );
  }
  manifest.bicepParity = parity;
  const readme = createReadme(manifest, report);
  manifest.aggregateOutputHashes.readmeMd = sha256(readme);
  await atomicWriteFile(join(directory, "README.md"), readme);
  await atomicWriteFile(
    join(directory, "manifest.json"),
    `${JSON.stringify(manifest, null, 2)}\n`,
  );
  await validateGeneratedReport(root, manifest);
  return manifest;
}

export async function writeOperationCategories(
  repositoryRoot: string,
  reportDirectory: string,
  options: {
    concurrency: number;
    timeoutMs: number;
    resume: boolean;
    toolSourceCommit: string;
  },
): Promise<CategoryReport> {
  const root = resolve(repositoryRoot);
  const report = validateReportDirectoryName(reportDirectory);
  const directory = aggregateOutputDirectory(root, report);
  const manifestContent = await readFile(
    join(directory, "manifest.json"),
    "utf8",
  );
  const manifest = JSON.parse(manifestContent) as Manifest;
  if (
    manifest.reportDirectory !== report ||
    manifest.reportId !== report ||
    manifest.analysis.ruleCode !== providerOrResourceRuleCode
  ) {
    throw new Error(
      "The requested directory does not contain an operation-rule report.",
    );
  }
  await validateGeneratedReport(root, manifest);
  const [compilerVersion, armVersion, lock, toolSourceHash, toolSourceCommit] =
    await Promise.all([
      packageVersion(root, "@typespec/compiler"),
      packageVersion(root, "@azure-tools/typespec-azure-resource-manager"),
      readFile(join(root, "pnpm-lock.yaml")),
      reportToolSourceHash(),
      gitSha(root, options.toolSourceCommit),
    ]);
  if (
    compilerVersion !== manifest.compilerVersion ||
    armVersion !== manifest.armLibraryVersion ||
    sha256(lock) !== manifest.reportLockHash
  ) {
    throw new Error(
      "Installed compiler, ARM library, or lockfile does not match the original report.",
    );
  }
  if (
    !(await inspectTargetRule(
      armVersion,
      getRuleDefinition(providerOrResourceRuleCode),
    ))
  ) {
    throw new Error(
      "The installed ARM library does not contain the original operation rule.",
    );
  }
  const { stdout: changed } = await execFileAsync(
    "git",
    ["diff", "--name-only", "-z", manifest.sourceSha, "--", "specification"],
    { cwd: root, maxBuffer: 100 * 1024 * 1024 },
  );
  const { stdout: untracked } = await execFileAsync(
    "git",
    ["ls-files", "--others", "--exclude-standard", "-z", "--", "specification"],
    { cwd: root, maxBuffer: 100 * 1024 * 1024 },
  );
  const changedInputs = [
    ...changed.split("\0"),
    ...untracked.split("\0"),
  ].filter(
    (path) =>
      /\.(tsp|ya?ml|json)$/i.test(path) && !path.split("/").includes(report),
  );
  if (changedInputs.length > 0) {
    throw new Error(
      `TypeSpec inputs differ from the original source: ${changedInputs.slice(0, 10).join(", ")}`,
    );
  }
  const inputs = await runPool(
    manifest.projects,
    Math.min(options.concurrency, 8),
    async (project) => {
      if (
        !project.outputHashes.resourcesCsv ||
        !project.outputHashes.operationsCsv
      ) {
        return { project, resources: [], operations: [], targeted: false };
      }
      const output = projectOutputDirectory(root, project.projectRoot, report);
      const [resources, operations] = await Promise.all([
        readFile(join(output, "resources.csv"), "utf8").then(
          resourceRowsFromCsv,
        ),
        readFile(join(output, "operations.csv"), "utf8").then(
          operationRowsFromCsv,
        ),
      ]);
      return {
        project,
        resources,
        operations,
        targeted: needsSemanticCheck(project, resources, operations),
      };
    },
  );
  const scratch = join(
    root,
    "node_modules",
    ".cache",
    "typespec-arm-resource-data",
    "categories",
  );
  await mkdir(scratch, { recursive: true });
  const categorized = await runPool(
    inputs,
    options.concurrency,
    async (input) => {
      const { project } = input;
      if (!input.targeted) {
        return classifyProject(project, [], [], new Map(), "not-targeted");
      }
      const cacheId = sha256(
        JSON.stringify([
          project.projectRoot,
          project.sourceSha,
          project.projectInputHash,
          project.outputHashes,
          manifest.reportLockHash,
          compilerVersion,
          armVersion,
          toolSourceHash,
        ]),
      );
      const cacheFile = join(scratch, `${cacheId}.json`);
      if (options.resume) {
        try {
          const cached = JSON.parse(
            await readFile(cacheFile, "utf8"),
          ) as CategoryProject;
          if (
            cached.projectRoot === project.projectRoot &&
            cached.semanticCheck === "succeeded"
          ) {
            console.log(`category-cached           ${project.projectRoot}`);
            return cached;
          }
        } catch (error) {
          if (!(
            error instanceof Error &&
            "code" in error &&
            error.code === "ENOENT"
          ))
            throw error;
        }
      }
      try {
        const request: CategoryWorkerRequest = {
          repositoryRoot: root,
          project,
        };
        const result = await runWorkerProcess<CategoryProject>(
          root,
          `${project.projectRoot}\0${report}\0category`,
          request,
          options.timeoutMs,
          "--internal-category-worker",
        );
        await atomicWriteFile(cacheFile, JSON.stringify(result));
        console.log(`category-assessed         ${project.projectRoot}`);
        return result;
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        console.error(
          `category-failed           ${project.projectRoot}: ${message}`,
        );
        return classifyProject(project, [], [], new Map(), "failed", message);
      }
    },
  );
  const categoryReport: CategoryReport = {
    schemaVersion: 1,
    sourceSha: manifest.sourceSha,
    originalManifestSha256: sha256(manifestContent),
    toolSourceCommit,
    toolSourceHash,
    generationTimestamp: new Date().toISOString(),
    projects: categorized,
  };
  const projects = new Map(
    manifest.projects.map((project) => [project.projectRoot, project]),
  );
  for (const result of categorized) {
    if (result.findings.length === 0) continue;
    const project = projects.get(result.projectRoot);
    if (!project)
      throw new Error(`Unknown categorized project ${result.projectRoot}.`);
    const markdown = createCategoryProjectReadme(project, result);
    result.outputHash = sha256(markdown);
    await atomicWriteFile(
      join(
        projectOutputDirectory(root, project.projectRoot, report),
        "CATEGORIES.md",
      ),
      markdown,
    );
  }
  const summary = createCategorizedSummary(manifest, categoryReport);
  await atomicWriteFile(
    join(directory, "categories.json"),
    `${JSON.stringify(categoryReport, null, 2)}\n`,
  );
  await atomicWriteFile(join(directory, "SUMMARY.md"), summary);
  await validateGeneratedReport(root, manifest);
  return categoryReport;
}

export async function runReports(options: RunOptions): Promise<Manifest> {
  const repositoryRoot = resolve(options.repositoryRoot);
  const reportDirectory = validateReportDirectoryName(
    options.reportDirectory ?? "resource-data",
  );
  const ruleDefinition = getRuleDefinition(options.rule);
  const armLibraryProvenance = options.armLibraryProvenance
    ? validateArmLibraryProvenance(options.armLibraryProvenance)
    : undefined;
  const analysis = analysisConfiguration(
    ruleDefinition,
    armLibraryProvenance,
    options.armLibrarySourceCommit,
  );
  const sourceRef = options.sourceRef ?? "HEAD";
  const toolSourceRef = options.toolSourceCommit ?? "HEAD";
  const [
    sourceSha,
    sourceTimestamp,
    toolSourceCommit,
    compilerVersion,
    armLibraryVersion,
    rulesetVersion,
    toolVersion,
    toolSourceHash,
    reportLock,
    sourceLock,
    installedPnpmVersion,
  ] = await Promise.all([
    gitSha(repositoryRoot, sourceRef),
    gitTimestamp(repositoryRoot, sourceRef),
    gitSha(repositoryRoot, toolSourceRef),
    packageVersion(repositoryRoot, "@typespec/compiler"),
    packageVersion(
      repositoryRoot,
      "@azure-tools/typespec-azure-resource-manager",
    ),
    packageVersion(
      repositoryRoot,
      "@azure-tools/typespec-azure-rulesets-original",
    ),
    packageVersion(repositoryRoot, reportToolPackage),
    reportToolSourceHash(),
    readFile(join(repositoryRoot, "pnpm-lock.yaml")),
    gitFile(repositoryRoot, sourceRef, "pnpm-lock.yaml"),
    pnpmVersion(repositoryRoot),
  ]);
  if (
    armLibraryProvenance &&
    armLibraryVersion !== armLibraryProvenance.packageVersion
  ) {
    throw new Error(
      `Installed ARM library version ${armLibraryVersion} does not match provenance version ${armLibraryProvenance.packageVersion}.`,
    );
  }
  const sourceLockHash = sha256(sourceLock);
  const reportLockHash = sha256(reportLock);
  const targetRule = await inspectTargetRule(armLibraryVersion, ruleDefinition);
  const discoveredInventory = await discoverProjects(repositoryRoot);
  const inventory = filterProjects(
    discoveredInventory,
    options.services,
    options.projects,
  );
  const inventoryReconciliation = await reconcileInventory(
    repositoryRoot,
    discoveredInventory,
  );
  const discoveredByRoot = new Map(
    discoveredInventory.map((project) => [
      project.root,
      project.classification,
    ]),
  );
  const aggregateDirectory = aggregateOutputDirectory(
    repositoryRoot,
    reportDirectory,
  );
  const manifestPath = join(aggregateDirectory, "manifest.json");
  const generationTimestamp = new Date().toISOString();
  let previousProjects: ProjectResult[] = [];
  try {
    const previous = JSON.parse(
      await readFile(manifestPath, "utf8"),
    ) as Manifest;
    if (
      previous.schemaVersion === 9 &&
      previous.sourceSha === sourceSha &&
      previous.sourceLockHash === sourceLockHash &&
      previous.reportLockHash === reportLockHash &&
      previous.customTool.sourceCommit === toolSourceCommit &&
      previous.customTool.sourceHash === toolSourceHash &&
      previous.customTool.packageVersion === toolVersion &&
      previous.compilerVersion === compilerVersion &&
      previous.armLibraryVersion === armLibraryVersion &&
      previous.rulesetVersion === rulesetVersion &&
      JSON.stringify(previous.analysis) === JSON.stringify(analysis) &&
      JSON.stringify(previous.armLibraryProvenance) ===
        JSON.stringify(armLibraryProvenance)
    ) {
      previousProjects = previous.projects;
    }
  } catch {
    // No compatible prior manifest to merge.
  }
  const base = {
    reportDirectory,
    sourceSha,
    sourceLockHash,
    reportLockHash,
    projectInputHash: "",
    toolVersion,
    toolSourceCommit,
    toolSourceHash,
    compilerVersion,
    armLibraryVersion,
    rulesetVersion,
    ...(armLibraryProvenance ? { armLibraryProvenance } : {}),
    analysis,
  };
  const serviceFilters = new Set(
    options.services.map((value) => value.toLowerCase()),
  );
  const projectFilters = options.projects.map((value) =>
    value.replaceAll("\\", "/"),
  );
  const isInRequestedScope = (result: ProjectResult) =>
    (serviceFilters.size === 0 ||
      serviceFilters.has(result.service.toLowerCase())) &&
    (projectFilters.length === 0 ||
      projectFilters.some((filter) => result.projectRoot.includes(filter)));
  const skipped = inventory
    .filter((project) => project.classification === "client-only")
    .map((project) => emptyResult(project, "skipped-client-only", base));
  await Promise.all(
    skipped.map((result) =>
      writeStatusOnly(repositoryRoot, result, reportDirectory),
    ),
  );
  const blocked =
    targetRule === undefined
      ? inventory
          .filter((project) => project.classification === "main-bearing")
          .map((project) =>
            emptyResult(project, "blocked-rule-unavailable", {
              ...base,
              error: `Installed ARM package ${armLibraryVersion} does not expose ${ruleDefinition.code}.`,
            }),
          )
      : [];
  await Promise.all(
    blocked.map((result) =>
      writeStatusOnly(repositoryRoot, result, reportDirectory),
    ),
  );
  const requests =
    targetRule === undefined
      ? []
      : await runPool(
          inventory.filter(
            (project) => project.classification === "main-bearing",
          ),
          options.concurrency,
          async (project): Promise<WorkerRequest> => ({
            repositoryRoot,
            project,
            sourceSha,
            sourceLockHash,
            reportLockHash,
            projectInputHash: await projectInputHash(
              repositoryRoot,
              sourceSha,
              project,
              reportDirectory,
            ),
            toolVersion,
            toolSourceCommit,
            toolSourceHash,
            compilerVersion,
            armLibraryVersion,
            rulesetVersion,
            ...(armLibraryProvenance ? { armLibraryProvenance } : {}),
            analysis,
            reportDirectory,
          }),
        );
  const reusablePrevious = await Promise.all(
    previousProjects
      .filter(
        (result) =>
          !isInRequestedScope(result) &&
          discoveredByRoot.get(result.projectRoot) === result.classification,
      )
      .map(async (result) =>
        (await validateStoredResult(repositoryRoot, result, reportDirectory))
          ? result
          : undefined,
      ),
  );
  const completed = new Map(
    reusablePrevious
      .filter((result): result is ProjectResult => result !== undefined)
      .map((result) => [result.projectRoot, result]),
  );
  for (const result of [...skipped, ...blocked])
    completed.set(result.projectRoot, result);
  const createManifest = (): Manifest => {
    const projects = [...completed.values()].sort((left, right) =>
      left.projectRoot.localeCompare(right.projectRoot),
    );
    return {
      schemaVersion: 9,
      repository: "Azure/azure-rest-api-specs",
      sourceSha,
      sourceTimestamp,
      generationTimestamp,
      reportId: reportDirectory,
      sourceLockHash,
      reportLockHash,
      customTool: {
        packageName: reportToolPackage,
        packageVersion: toolVersion,
        referenceCommit: referenceToolCommit,
        sourceCommit: toolSourceCommit,
        sourceHash: toolSourceHash,
      },
      nodeVersion: process.version,
      pnpmVersion: installedPnpmVersion,
      compilerVersion,
      armLibraryVersion,
      rulesetVersion,
      ...(armLibraryProvenance ? { armLibraryProvenance } : {}),
      analysis,
      targetRule:
        targetRule ??
        ({
          code: ruleDefinition.code,
          shortName: ruleDefinition.shortName,
          documentationUrl: ruleDefinition.documentationUrl,
          severity: "unknown",
          enabledByDefault: false,
          installedPackage: `@azure-tools/typespec-azure-resource-manager@${armLibraryVersion}`,
          verifiedBehaviorCommit: ruleDefinition.verifiedBehaviorCommit,
        } satisfies TargetRuleMetadata),
      reportDirectory,
      inventory: inventoryReconciliation,
      summary: createSummary(projects),
      aggregateOutputHashes: { readmeMd: "" },
      projects,
    };
  };
  await atomicWriteFile(
    manifestPath,
    `${JSON.stringify(createManifest(), null, 2)}\n`,
  );
  let checkpointWrite = Promise.resolve();
  enablePersistentWorkers();
  try {
    await runPool(requests, options.concurrency, async (request) => {
      let result = options.resume
        ? await canResume(repositoryRoot, request)
        : undefined;
      if (!result) {
        try {
          result = await runChild(request, options.timeoutMs);
        } catch (error) {
          if (
            error instanceof Error &&
            error.message.startsWith("Project timed out")
          ) {
            try {
              result = await runChild(request, options.timeoutMs * 2);
            } catch (retryError) {
              const { writeWorkerFailure } = await import("./worker.ts");
              result = await writeWorkerFailure(request, retryError);
            }
          } else {
            const { writeWorkerFailure } = await import("./worker.ts");
            result = await writeWorkerFailure(request, error);
          }
        }
      }
      completed.set(result.projectRoot, result);
      checkpointWrite = checkpointWrite.then(() =>
        atomicWriteFile(
          manifestPath,
          `${JSON.stringify(createManifest(), null, 2)}\n`,
        ),
      );
      await checkpointWrite;
      console.log(`${result.status.padEnd(24)} ${result.projectRoot}`);
      return result;
    });
  } finally {
    shutdownPersistentWorkers();
  }
  const manifest = createManifest();
  assertManifestArithmetic(manifest);
  const readme = createReadme(manifest, reportDirectory);
  manifest.aggregateOutputHashes.readmeMd = sha256(readme);
  await atomicWriteFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
  await atomicWriteFile(join(dirname(manifestPath), "README.md"), readme);
  await validateGeneratedReport(repositoryRoot, manifest);
  const summaryPath = join(dirname(manifestPath), "SUMMARY.md");
  if (ruleDefinition.code === providerOrResourceRuleCode) {
    await atomicWriteFile(
      summaryPath,
      createOperationExecutiveSummary(manifest),
    );
  } else {
    try {
      if (
        (await readFile(summaryPath, "utf8")).startsWith(operationSummaryMarker)
      ) {
        await rm(summaryPath);
      }
    } catch (error) {
      if (!(
        error instanceof Error &&
        "code" in error &&
        error.code === "ENOENT"
      ))
        throw error;
    }
  }
  return manifest;
}
