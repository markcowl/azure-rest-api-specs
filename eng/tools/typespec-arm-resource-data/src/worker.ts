import {
  compile,
  NodeHost,
  NoTarget,
  resolveCompilerOptions,
  resolveLinterDefinition,
  resolveModule,
  type CompilerOptions,
  type Diagnostic,
  type LinterDefinition,
  type LinterResolvedDefinition,
  type Program,
} from "@typespec/compiler";
import { readFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createProjectReadme } from "./aggregate.ts";
import { replaceDirectory } from "./io.ts";
import {
  collectRows,
  collectTargetDiagnostics,
  formatDiagnostics,
  operationsCsv,
  resourcesCsv,
  sha256,
  targetDiagnosticsJson,
} from "./report.ts";
import {
  defaultSourceRepository,
  type AnalysisConfiguration,
  type ArmLibraryProvenance,
  type DiagnosticSummary,
  type ProjectInventory,
  type ProjectResult,
  type TargetRuleDiagnostic,
} from "./types.ts";

type ResolveArmResources =
  typeof import("@azure-tools/typespec-azure-resource-manager").resolveArmResources;

async function loadResolveArmResources(): Promise<ResolveArmResources> {
  try {
    return (await import("@azure-tools/typespec-azure-resource-manager")).resolveArmResources;
  } catch (error) {
    if (!(error instanceof SyntaxError) || !error.message.includes("skipTrivia")) throw error;
    // PR 5976's package loads an unrelated codefix that requires a newer compiler AST export.
    const packageJson = fileURLToPath(
      import.meta.resolve("@azure-tools/typespec-azure-resource-manager/package.json"),
    );
    const resourceModule = pathToFileURL(
      join(dirname(packageJson), "dist", "src", "resource.js"),
    ).href;
    return (
      (await import(resourceModule)) as {
        resolveArmResources: ResolveArmResources;
      }
    ).resolveArmResources;
  }
}

async function validateConfiguredRuleset(
  program: Program,
  compilerOptions: CompilerOptions,
  projectDirectory: string,
): Promise<readonly Diagnostic[]> {
  if (!compilerOptions.linterRuleSet) return [];
  const compilerEntry = fileURLToPath(import.meta.resolve("@typespec/compiler"));
  const linterModule = (await import(
    pathToFileURL(join(dirname(compilerEntry), "core", "linter.js")).href
  )) as {
    builtInLinterLibraryName: string;
    createBuiltInLinterLibrary: () => { linter: LinterResolvedDefinition };
    createLinter: (
      program: Program,
      loadLibrary: (name: string) => Promise<{ linter: LinterResolvedDefinition } | undefined>,
      resolver: unknown,
    ) => {
      registerLinterLibrary: (name: string, library: { linter: LinterResolvedDefinition }) => void;
      extendRuleSet: (
        ruleset: NonNullable<CompilerOptions["linterRuleSet"]>,
        options: { baseDir: string; source?: { script: unknown; path: string[] } },
      ) => Promise<readonly Diagnostic[]>;
    };
  };
  const loadDiagnostics: Diagnostic[] = [];
  const linter = linterModule.createLinter(
    program,
    async (name) => {
      try {
        const resolved = await resolveModule(
          {
            realpath: (path) => program.host.realpath(path),
            stat: (path) => program.host.stat(path),
            readFile: async (path) => (await program.host.readFile(path)).text,
          },
          name,
          { baseDir: projectDirectory, conditions: ["import"] },
        );
        const entrypoint = resolved.type === "file" ? resolved.path : resolved.mainFile;
        const exports = (await program.host.getJsImport(entrypoint)) as {
          $linter?: LinterDefinition;
        };
        return exports.$linter
          ? { linter: resolveLinterDefinition(name, exports.$linter) }
          : undefined;
      } catch (error) {
        loadDiagnostics.push({
          code: "ruleset-library-load-failed",
          severity: "error",
          message: `Could not load configured linter library ${name}: ${error instanceof Error ? error.message : String(error)}`,
          target: NoTarget,
        });
        return undefined;
      }
    },
    (program as Program & { diagnosticCodeResolver?: unknown }).diagnosticCodeResolver,
  );
  linter.registerLinterLibrary(
    linterModule.builtInLinterLibraryName,
    linterModule.createBuiltInLinterLibrary(),
  );
  const configFile = (compilerOptions as CompilerOptions & { configFile?: { file?: unknown } })
    .configFile;
  const diagnostics = await linter.extendRuleSet(compilerOptions.linterRuleSet, {
    baseDir: program.projectRoot,
    ...(configFile?.file ? { source: { script: configFile.file, path: ["linter"] } } : {}),
  });
  return [...loadDiagnostics, ...diagnostics];
}

export interface WorkerRequest {
  repositoryRoot: string;
  sourceRepository?: string;
  project: ProjectInventory;
  sourceSha: string;
  sourceLockHash: string;
  reportLockHash: string;
  projectInputHash: string;
  toolVersion: string;
  toolSourceCommit: string;
  toolSourceHash: string;
  compilerVersion: string;
  armLibraryVersion: string;
  rulesetVersion: string;
  armLibraryProvenance?: ArmLibraryProvenance;
  analysis: AnalysisConfiguration;
  reportDirectory: string;
}

function statusJson(result: ProjectResult): string {
  return `${JSON.stringify(result, null, 2)}\n`;
}

function errorMarkdown(request: WorkerRequest, diagnostics: string[], error?: unknown): string {
  const command =
    `node eng/tools/typespec-arm-resource-data/cmd/typespec-arm-resource-data.js ` +
    `--project "${request.project.root}" --report-directory "${request.reportDirectory}" ` +
    `--rule "${request.analysis.ruleCode}"`;
  return [
    `# ARM resource report failure`,
    "",
    `- Project: \`${request.project.root}\``,
    `- Entrypoint: \`${request.project.main ?? "none"}\``,
    `- Source SHA: \`${request.sourceSha}\``,
    `- Rule: \`${request.analysis.ruleCode}\``,
    `- Reproduce: \`${command}\``,
    "",
    "## Diagnostics",
    "",
    "```text",
    ...(diagnostics.length > 0 ? diagnostics : ["No compiler diagnostics were reported."]),
    "```",
    ...(error
      ? [
          "",
          "## Error",
          "",
          "```text",
          error instanceof Error ? (error.stack ?? error.message) : JSON.stringify(error),
          "```",
        ]
      : []),
    "",
  ].join("\n");
}

function findingCounts(targetDiagnostics: TargetRuleDiagnostic[]) {
  return {
    findingCount: targetDiagnostics.length,
    affectedLogicalNames: [
      ...new Set(targetDiagnostics.map((diagnostic) => diagnostic.resourceName).filter(Boolean)),
    ].sort(),
    correlatedResourceCount: new Set(
      targetDiagnostics.flatMap((diagnostic) =>
        diagnostic.correlatedResources.map((resource) =>
          JSON.stringify([
            resource.resourceKey,
            resource.resourceType,
            resource.resourceName,
            resource.resourceDefinition,
            resource.resourceInstancePath,
          ]),
        ),
      ),
    ).size,
    matchedDiagnosticCount: targetDiagnostics.filter(
      (diagnostic) => diagnostic.correlationState === "matched",
    ).length,
    partialDiagnosticCount: targetDiagnostics.filter(
      (diagnostic) => diagnostic.correlationState === "partial",
    ).length,
    unmatchedDiagnosticCount: targetDiagnostics.filter(
      (diagnostic) => diagnostic.correlationState === "unmatched",
    ).length,
  };
}

export async function runWorker(request: WorkerRequest): Promise<ProjectResult> {
  const projectDirectory = resolve(request.repositoryRoot, request.project.root);
  const outputDirectory = join(projectDirectory, request.reportDirectory);
  const base = {
    service: request.project.service,
    projectRoot: request.project.root,
    entrypoint: request.project.main,
    classification: request.project.classification,
    sourceSha: request.sourceSha,
    sourceLockHash: request.sourceLockHash,
    reportLockHash: request.reportLockHash,
    projectInputHash: request.projectInputHash,
    toolVersion: request.toolVersion,
    toolSourceCommit: request.toolSourceCommit,
    toolSourceHash: request.toolSourceHash,
    compilerVersion: request.compilerVersion,
    armLibraryVersion: request.armLibraryVersion,
    rulesetVersion: request.rulesetVersion,
    ...(request.armLibraryProvenance ? { armLibraryProvenance: request.armLibraryProvenance } : {}),
    analysis: request.analysis,
    reportDirectory: request.reportDirectory,
  } as const;
  let phase: "compilation" | "analysis" = "compilation";
  try {
    if (!request.project.main) throw new Error("Project has no main.tsp entrypoint.");
    const entrypoint = resolve(request.repositoryRoot, request.project.main);
    const [compilerOptions, configDiagnostics] = await resolveCompilerOptions(NodeHost, {
      entrypoint,
      cwd: projectDirectory,
    });
    const analysisOptions: CompilerOptions & { linterRuleSetOverrides?: undefined } = {
      ...compilerOptions,
      emit: [],
      noEmit: true,
      linterRuleSetOverrides: undefined,
      linterRuleSet: {
        enable: { [request.analysis.ruleCode]: true },
      },
    };
    const program = await compile(NodeHost, entrypoint, analysisOptions);
    let ruleSetDiagnostics: readonly Diagnostic[] = [];
    const collect = (
      rows: { resources: never[]; operations: never[] } | ReturnType<typeof collectRows>,
    ) => {
      const allDiagnostics = [...configDiagnostics, ...ruleSetDiagnostics, ...program.diagnostics];
      const rawTargetDiagnostics = allDiagnostics.filter(
        (diagnostic) => diagnostic.code === request.analysis.ruleCode,
      );
      const targetDiagnostics = collectTargetDiagnostics(
        rawTargetDiagnostics,
        rows,
        request.project,
        request.repositoryRoot,
        request.sourceSha,
        request.analysis.ruleCode,
        program,
        request.sourceRepository ?? defaultSourceRepository,
      );
      const known = new Set(
        allDiagnostics.map((diagnostic) =>
          JSON.stringify([diagnostic.code, diagnostic.severity, diagnostic.message]),
        ),
      );
      const httpErrors = targetDiagnostics
        .flatMap((diagnostic) => diagnostic.operation?.httpDiagnostics ?? [])
        .filter(
          (diagnostic) =>
            diagnostic.severity === "error" &&
            !known.has(JSON.stringify([diagnostic.code, diagnostic.severity, diagnostic.message])),
        );
      const diagnosticSummary: DiagnosticSummary = {
        errors:
          allDiagnostics.filter((item) => item.severity === "error").length + httpErrors.length,
        warnings: allDiagnostics.filter((item) => item.severity === "warning").length,
        total: allDiagnostics.length + httpErrors.length,
      };
      return {
        rawTargetDiagnostics,
        targetDiagnostics,
        diagnosticSummary,
        diagnostics: [
          ...formatDiagnostics(allDiagnostics),
          ...httpErrors.map((diagnostic) => `${diagnostic.code}: ${diagnostic.message}`),
        ],
      };
    };
    phase = "analysis";
    try {
      ruleSetDiagnostics = await validateConfiguredRuleset(
        program,
        compilerOptions,
        projectDirectory,
      );
    } catch (error) {
      throw Object.assign(
        new Error(
          `Configured TypeSpec ruleset validation failed: ${error instanceof Error ? error.message : String(error)}`,
          { cause: error },
        ),
        collect({ resources: [], operations: [] }),
      );
    }
    if (
      [...configDiagnostics, ...ruleSetDiagnostics, ...program.diagnostics].some(
        (item) => item.severity === "error",
      )
    ) {
      phase = "compilation";
      throw Object.assign(
        new Error("TypeSpec compilation reported errors."),
        collect({ resources: [], operations: [] }),
      );
    }
    phase = "analysis";
    let rows: ReturnType<typeof collectRows>;
    try {
      const resolveArmResources = await loadResolveArmResources();
      const provider = resolveArmResources(program);
      rows = collectRows(
        program,
        provider.resources ?? [],
        request.repositoryRoot,
        request.sourceSha,
        request.sourceRepository ?? defaultSourceRepository,
      );
    } catch (error) {
      throw Object.assign(
        new Error(
          `ARM resource resolution failed: ${error instanceof Error ? error.message : String(error)}`,
          { cause: error },
        ),
        collect({ resources: [], operations: [] }),
      );
    }
    const { rawTargetDiagnostics, targetDiagnostics, diagnosticSummary, diagnostics } =
      collect(rows);
    if (diagnosticSummary.errors > 0) {
      phase = "compilation";
      throw Object.assign(new Error("TypeSpec compilation reported errors."), {
        rawTargetDiagnostics,
        targetDiagnostics,
        diagnosticSummary,
        diagnostics,
      });
    }
    const resources = resourcesCsv(rows.resources);
    const operations = operationsCsv(rows.operations);
    const diagnosticsJson = targetDiagnosticsJson(targetDiagnostics);
    const resultWithoutStatusHash: ProjectResult = {
      ...base,
      status:
        targetDiagnostics.length > 0
          ? "succeeded-findings"
          : rows.resources.length === 0
            ? "zero-resource"
            : "succeeded-clean",
      resourceCount: rows.resources.length,
      operationCount: rows.operations.length,
      diagnosticCount: rawTargetDiagnostics.length,
      ...findingCounts(targetDiagnostics),
      targetDiagnostics,
      diagnostics: diagnosticSummary,
      outputHashes: {
        resourcesCsv: sha256(resources),
        operationsCsv: sha256(operations),
        diagnosticsJson: sha256(diagnosticsJson),
        readmeMd: undefined,
        statusJson: "",
      },
    };
    const readme =
      targetDiagnostics.length > 0 ? createProjectReadme(resultWithoutStatusHash) : undefined;
    if (readme) resultWithoutStatusHash.outputHashes.readmeMd = sha256(readme);
    resultWithoutStatusHash.outputHashes.statusJson = sha256(statusJson(resultWithoutStatusHash));
    await replaceDirectory(outputDirectory, {
      "resources.csv": resources,
      "operations.csv": operations,
      "diagnostics.json": diagnosticsJson,
      ...(readme ? { "README.md": readme } : {}),
      "status.json": statusJson(resultWithoutStatusHash),
    });
    return resultWithoutStatusHash;
  } catch (error) {
    return writeWorkerFailure(request, error, phase);
  }
}

export async function writeWorkerFailure(
  request: WorkerRequest,
  error: unknown,
  phase: "compilation" | "analysis" = "analysis",
): Promise<ProjectResult> {
  const diagnostics =
    error && typeof error === "object" && "diagnostics" in error && Array.isArray(error.diagnostics)
      ? (error.diagnostics as string[])
      : [];
  const targetDiagnostics =
    error &&
    typeof error === "object" &&
    "targetDiagnostics" in error &&
    Array.isArray(error.targetDiagnostics)
      ? (error.targetDiagnostics as TargetRuleDiagnostic[])
      : [];
  const rawTargetCount =
    error &&
    typeof error === "object" &&
    "rawTargetDiagnostics" in error &&
    Array.isArray(error.rawTargetDiagnostics)
      ? error.rawTargetDiagnostics.length
      : targetDiagnostics.length;
  const reportedSummary =
    error && typeof error === "object" && "diagnosticSummary" in error
      ? (error.diagnosticSummary as DiagnosticSummary)
      : { errors: 1, warnings: 0, total: 1 };
  const diagnosticSummary =
    reportedSummary.errors > 0
      ? reportedSummary
      : { ...reportedSummary, errors: 1, total: reportedSummary.total + 1 };
  const markdown = errorMarkdown(request, diagnostics, error);
  const result: ProjectResult = {
    service: request.project.service,
    projectRoot: request.project.root,
    entrypoint: request.project.main,
    classification: request.project.classification,
    sourceSha: request.sourceSha,
    sourceLockHash: request.sourceLockHash,
    reportLockHash: request.reportLockHash,
    projectInputHash: request.projectInputHash,
    toolVersion: request.toolVersion,
    toolSourceCommit: request.toolSourceCommit,
    toolSourceHash: request.toolSourceHash,
    compilerVersion: request.compilerVersion,
    armLibraryVersion: request.armLibraryVersion,
    rulesetVersion: request.rulesetVersion,
    ...(request.armLibraryProvenance ? { armLibraryProvenance: request.armLibraryProvenance } : {}),
    analysis: request.analysis,
    reportDirectory: request.reportDirectory,
    status:
      error instanceof Error && error.message.startsWith("Project timed out")
        ? "timed-out"
        : phase === "compilation"
          ? "failed-compilation"
          : "failed-analysis",
    resourceCount: 0,
    operationCount: 0,
    diagnosticCount: rawTargetCount,
    ...findingCounts(targetDiagnostics),
    targetDiagnostics,
    diagnostics: diagnosticSummary,
    outputHashes: {
      statusJson: "",
      errorsMd: sha256(markdown),
    },
    error: error instanceof Error ? error.message : String(error),
  };
  const diagnosticsJson =
    targetDiagnostics.length > 0 ? targetDiagnosticsJson(targetDiagnostics) : undefined;
  const readme = targetDiagnostics.length > 0 ? createProjectReadme(result) : undefined;
  if (diagnosticsJson) result.outputHashes.diagnosticsJson = sha256(diagnosticsJson);
  if (readme) result.outputHashes.readmeMd = sha256(readme);
  result.outputHashes.statusJson = sha256(statusJson(result));
  await replaceDirectory(
    resolve(request.repositoryRoot, request.project.root, request.reportDirectory),
    {
      "status.json": statusJson(result),
      "errors.md": markdown,
      ...(diagnosticsJson ? { "diagnostics.json": diagnosticsJson } : {}),
      ...(readme ? { "README.md": readme } : {}),
    },
  );
  return result;
}

export async function readWorkerRequest(path: string): Promise<WorkerRequest> {
  return JSON.parse(await readFile(path, "utf8")) as WorkerRequest;
}
