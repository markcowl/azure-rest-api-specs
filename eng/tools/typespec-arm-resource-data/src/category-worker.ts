import { getArmResources, resolveArmResources } from "@azure-tools/typespec-azure-resource-manager";
import {
  compile,
  getTypeName,
  NodeHost,
  NoTarget,
  resolveCompilerOptions,
  type CompilerOptions,
  type Model,
  type Operation,
} from "@typespec/compiler";
import { getParentResource } from "@typespec/rest";
import { resolve } from "node:path";
import {
  assessResponse,
  classifyProject,
  operationsNeedingResponse,
  type CategoryProject,
  type ResponseAssessment,
} from "./categories.ts";
import {
  collectRows,
  collectTargetDiagnostics,
  operationsCsv,
  resourcesCsv,
  sha256,
} from "./report.ts";
import {
  defaultSourceRepository,
  providerOrResourceRuleCode,
  type ProjectInventory,
  type ProjectResult,
} from "./types.ts";

export interface CategoryWorkerRequest {
  repositoryRoot: string;
  sourceRepository?: string;
  project: ProjectResult;
}

export async function runCategoryWorker(request: CategoryWorkerRequest): Promise<CategoryProject> {
  const { project, repositoryRoot } = request;
  if (!project.entrypoint) throw new Error("Project has no TypeSpec entrypoint.");
  const projectDirectory = resolve(repositoryRoot, project.projectRoot);
  const entrypoint = resolve(repositoryRoot, project.entrypoint);
  const [compilerOptions, configDiagnostics] = await resolveCompilerOptions(NodeHost, {
    entrypoint,
    cwd: projectDirectory,
  });
  const options: CompilerOptions & { linterRuleSetOverrides?: undefined } = {
    ...compilerOptions,
    emit: [],
    noEmit: true,
    linterRuleSetOverrides: undefined,
    linterRuleSet: { enable: { [providerOrResourceRuleCode]: true } },
  };
  const program = await compile(NodeHost, entrypoint, options);
  const errors = [...configDiagnostics, ...program.diagnostics].filter(
    (diagnostic) => diagnostic.severity === "error",
  );
  if (errors.length > 0) {
    throw new Error(
      `TypeSpec compilation failed: ${errors.map((error) => `${error.code}: ${error.message}`).join("; ")}`,
    );
  }
  const resolved = resolveArmResources(program).resources ?? [];
  const sourceRepository = request.sourceRepository ?? defaultSourceRepository;
  const rows = collectRows(program, resolved, repositoryRoot, project.sourceSha, sourceRepository);
  if (
    sha256(resourcesCsv(rows.resources)) !== project.outputHashes.resourcesCsv ||
    sha256(operationsCsv(rows.operations)) !== project.outputHashes.operationsCsv
  ) {
    throw new Error(
      "Recompiled resource or operation metadata does not match the original report.",
    );
  }
  const inventory: ProjectInventory = {
    service: project.service,
    root: project.projectRoot,
    tspconfig: `${project.projectRoot}/tspconfig.yaml`,
    classification: project.classification,
    main: project.entrypoint,
    client: null,
  };
  const liveDiagnostics = collectTargetDiagnostics(
    program.diagnostics.filter((diagnostic) => diagnostic.code === providerOrResourceRuleCode),
    rows,
    inventory,
    repositoryRoot,
    project.sourceSha,
    providerOrResourceRuleCode,
    program,
    sourceRepository,
  );
  const originalIds = project.targetDiagnostics.map((finding) => finding.findingId).sort();
  const liveIds = liveDiagnostics.map((finding) => finding.findingId).sort();
  if (JSON.stringify(originalIds) !== JSON.stringify(liveIds)) {
    throw new Error("Recompiled rule diagnostics do not match the original report.");
  }
  const registry = new Map(
    getArmResources(program).map((resource) => [resource.typespecType, resource]),
  );
  const resources = rows.resources.filter((resource) => {
    let model = rows.resourceModels.get(resource);
    const segments: string[] = [];
    const visited = new Set<Model>();
    while (model) {
      if (visited.has(model)) return false;
      visited.add(model);
      const info = registry.get(model);
      if (!info?.collectionName) return false;
      segments.unshift(info.collectionName.toLowerCase());
      const parent = getParentResource(program, model);
      const parentInfo = parent && registry.get(parent);
      if (parent && !parentInfo) return false;
      model =
        parentInfo?.armProviderNamespace.toLowerCase() === info.armProviderNamespace.toLowerCase()
          ? parent
          : undefined;
    }
    const actual = resource.resourceType
      .split("/")
      .slice(1)
      .map((segment) => segment.toLowerCase());
    return segments.length > 0 && actual.slice(-segments.length).join("/") === segments.join("/");
  });
  const names = operationsNeedingResponse(project, resources, rows.operations);
  const operations = new Set<Operation>(rows.operationAssociations.keys());
  for (const diagnostic of program.diagnostics) {
    if (
      diagnostic.code === providerOrResourceRuleCode &&
      diagnostic.target !== NoTarget &&
      "kind" in diagnostic.target &&
      diagnostic.target.kind === "Operation"
    ) {
      operations.add(diagnostic.target);
    }
  }
  const registeredModels = new Set<Model>(registry.keys());
  const responses = new Map<string, ResponseAssessment>();
  for (const operation of operations) {
    const name = getTypeName(operation);
    if (names.has(name)) responses.set(name, assessResponse(program, operation, registeredModels));
  }
  return classifyProject(project, resources, rows.operations, responses, "succeeded");
}
