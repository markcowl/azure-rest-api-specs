/**
 * Child-process worker: compiles one TypeSpec project from the analyzed specs
 * checkout and writes the resolved ARM metadata for every declared API version.
 *
 * Usage: node src/extract-worker.ts <specsRoot> <projectDir> <outFile>
 */
import { readFile, writeFile } from "node:fs/promises";
import { join, relative, resolve } from "node:path";
import { pathToFileURL } from "node:url";

async function importFrom(root: string, name: string): Promise<any> {
  const packageDir = join(root, "node_modules", ...name.split("/"));
  const manifest = JSON.parse(await readFile(join(packageDir, "package.json"), "utf8"));
  let entry: unknown = manifest.exports?.["."] ?? manifest.main;
  while (entry && typeof entry === "object") {
    const conditions = entry as Record<string, unknown>;
    entry = conditions.import ?? conditions.default ?? conditions.node;
  }
  return import(pathToFileURL(join(packageDir, String(entry))).href);
}

export interface ExtractedProperty {
  name: string;
  optional: boolean;
}

export interface ExtractedModel {
  name: string;
  properties: ExtractedProperty[];
  propertiesBag: string[];
}

export interface ExtractedOperation {
  kind: string;
  name: string;
  verb: string;
  path: string;
  requestModel?: string;
  responseModel?: string;
  request?: ExtractedModel;
  /** Spec-relative `path#Lline` of the operation declaration. */
  source?: string;
  interface?: string;
}

export interface ExtractedResource {
  provider: string;
  types: string[];
  resourceType: string;
  resourceName: string;
  kind: string;
  instancePath: string;
  singleton?: string[];
  model: ExtractedModel;
  nameLiterals: string[];
  operations: ExtractedOperation[];
  /** Spec-relative `path#Lline` of the resource model declaration. */
  source?: string;
}

export interface ExtractedVersion {
  version: string;
  services: string[];
  resources: ExtractedResource[];
  providerOperations: ExtractedOperation[];
  error?: string;
}

export interface ExtractedProject {
  projectDir: string;
  compilerErrors: string[];
  warningCount: number;
  serviceVersions: Record<string, string[]>;
  providers: string[];
  versions: ExtractedVersion[];
  /** Every HTTP operation in the (unprojected) program, to detect operations resolveArmResources drops. */
  httpOperations: {
    verb: string;
    path: string;
    name: string;
    interface?: string;
    source?: string;
    responseModel?: string;
    responseModelSource?: string;
  }[];
  error?: string;
  durationMs: number;
}

async function main(): Promise<void> {
  const [specsRoot, projectArgument, outFile] = process.argv.slice(2);
  const started = Date.now();
  const projectDir = resolve(specsRoot, projectArgument);
  const result: ExtractedProject = {
    projectDir: relative(specsRoot, projectDir).replaceAll("\\", "/"),
    compilerErrors: [],
    warningCount: 0,
    serviceVersions: {},
    providers: [],
    versions: [],
    httpOperations: [],
    durationMs: 0,
  };
  try {
    const compiler = await importFrom(specsRoot, "@typespec/compiler");
    const http = await importFrom(specsRoot, "@typespec/http");
    const versioning = await importFrom(specsRoot, "@typespec/versioning");
    const arm = await importFrom(specsRoot, "@azure-tools/typespec-azure-resource-manager");
    const entrypoint = join(projectDir, "main.tsp");
    const [options] = await compiler.resolveCompilerOptions(compiler.NodeHost, {
      entrypoint,
      cwd: projectDir,
    });
    const program = await compiler.compile(compiler.NodeHost, entrypoint, {
      ...options,
      emit: [],
      noEmit: true,
      linterRuleSet: undefined,
    });
    for (const diagnostic of program.diagnostics) {
      if (diagnostic.severity === "error") {
        result.compilerErrors.push(`${diagnostic.code}: ${diagnostic.message}`);
      } else result.warningCount++;
    }
    if (result.compilerErrors.length > 0) throw new Error("TypeSpec compilation reported errors.");

    const encodedName = (property: any): string => {
      try {
        return compiler.resolveEncodedName(program, property, "application/json");
      } catch {
        return property.name;
      }
    };
    const describeModel = (type: any): ExtractedModel | undefined => {
      if (!type || type.kind !== "Model") return undefined;
      const properties: ExtractedProperty[] = [];
      for (const property of compiler.walkPropertiesInherited(type)) {
        properties.push({ name: encodedName(property), optional: property.optional });
      }
      const bag = properties.find((property) => property.name === "properties");
      let propertiesBag: string[] = [];
      if (bag) {
        const bagProperty = [...compiler.walkPropertiesInherited(type)].find(
          (property: any) => encodedName(property) === "properties",
        );
        const bagType = bagProperty?.type;
        if (bagType?.kind === "Model") {
          propertiesBag = [...compiler.walkPropertiesInherited(bagType)]
            .map((property: any) => encodedName(property))
            .sort();
        }
      }
      return {
        name: compiler.getTypeName(type),
        properties: properties.sort((a, b) => a.name.localeCompare(b.name)),
        propertiesBag,
      };
    };
    const responseModel = (operation: any): string | undefined => {
      for (const response of operation.httpOperation.responses ?? []) {
        const codes = response.statusCodes;
        const success =
          typeof codes === "number"
            ? codes >= 200 && codes < 300
            : codes !== "*" && codes.start < 300 && codes.end >= 200;
        if (!success) continue;
        for (const content of response.responses ?? []) {
          if (content.body?.type) return compiler.getTypeName(content.body.type);
        }
      }
      return undefined;
    };
    const specsAbs = resolve(specsRoot);
    // Location of the first declaration (type, then its interface/namespace) that lives in the specs repo, not a library.
    const sourceOf = (...types: any[]): string | undefined => {
      for (const type of types) {
        const node = type?.node;
        if (!node) continue;
        try {
          const location = compiler.getSourceLocation(node);
          const file = resolve(location.file.path);
          const rel = relative(specsAbs, file).replaceAll("\\", "/");
          if (rel.startsWith("..") || rel.includes("node_modules/")) continue;
          const line = location.file.getLineAndCharacterOfPosition(location.pos).line + 1;
          return `${rel}#L${line}`;
        } catch {
          continue;
        }
      }
      return undefined;
    };
    const successBody = (httpOperation: any): any => {
      for (const response of httpOperation.responses ?? []) {
        const codes = response.statusCodes;
        const success =
          typeof codes === "number" ? codes >= 200 && codes < 300 : codes !== "*" && codes.start < 300 && codes.end >= 200;
        if (!success) continue;
        for (const content of response.responses ?? []) if (content.body?.type) return content.body.type;
      }
      return undefined;
    };
    const describeOperation = (operation: any, kind: string): ExtractedOperation => {
      const bodyType = operation.httpOperation?.parameters?.body?.type;
      const op = operation.operation ?? operation.httpOperation?.operation;
      return {
        source: sourceOf(op, op?.sourceOperation, op?.interface),
        interface: op?.interface?.name,
        kind,
        name: operation.name,
        verb: operation.httpOperation.verb,
        path: operation.path ?? operation.httpOperation.path,
        requestModel: bodyType ? compiler.getTypeName(bodyType) : undefined,
        responseModel: responseModel(operation),
        request: kind === "createOrUpdate" ? describeModel(bodyType) : undefined,
      };
    };
    const nameLiterals = (model: any): string[] => {
      const nameProperty = model.properties?.get("name");
      const values: string[] = [];
      const visit = (type: any) => {
        if (!type) return;
        if (type.kind === "String") values.push(type.value);
        else if (type.kind === "Union") for (const variant of type.variants.values()) visit(variant.type);
      };
      visit(nameProperty?.type);
      return values.sort();
    };
    const describeProvider = (provider: any, version: string, services: string[]): ExtractedVersion => ({
      version,
      services,
      resources: (provider.resources ?? []).map((resource: any): ExtractedResource => {
        const operations: ExtractedOperation[] = [];
        for (const kind of ["read", "createOrUpdate", "update", "delete", "checkExistence"]) {
          for (const operation of resource.operations.lifecycle[kind] ?? []) {
            operations.push(describeOperation(operation, kind));
          }
        }
        for (const operation of resource.operations.lists ?? []) operations.push(describeOperation(operation, "list"));
        for (const operation of resource.operations.actions ?? []) operations.push(describeOperation(operation, "action"));
        for (const operation of resource.associatedOperations ?? []) operations.push(describeOperation(operation, "associated"));
        const keyValue = resource.singleton?.keyValue;
        return {
          provider: resource.resourceType.provider ?? resource.providerNamespace,
          types: resource.resourceType.types,
          resourceType: `${resource.resourceType.provider ?? resource.providerNamespace}/${resource.resourceType.types.join("/")}`,
          resourceName: resource.resourceName,
          kind: resource.kind,
          instancePath: resource.resourceInstancePath,
          singleton: keyValue === undefined ? undefined : [keyValue].flat().map(String),
          model: describeModel(resource.type) ?? { name: "?", properties: [], propertiesBag: [] },
          nameLiterals: nameLiterals(resource.type),
          operations,
          source: sourceOf(resource.type),
        };
      }),
      providerOperations: (provider.providerOperations ?? []).map((operation: any) =>
        describeOperation(operation, "provider"),
      ),
    });

    const services: any[] = compiler.listServices(program).map((service: any) => service.type);
    const byVersion = new Map<string, { namespace: any; version: any }[]>();
    for (const namespace of services) {
      const [, map] = versioning.getVersions(program, namespace);
      const name = compiler.getNamespaceFullName(namespace);
      const versions: any[] = map?.getVersions() ?? [];
      result.serviceVersions[name] = versions.map((version) => String(version.value));
      for (const version of versions) {
        const key = String(version.value);
        byVersion.set(key, [...(byVersion.get(key) ?? []), { namespace, version }]);
      }
    }
    // getAllHttpServices is unprojected, so it includes operations that @removed/@added exclude from every version.
    const isEverAvailable = (operation: any): boolean => {
      const maps = [operation, operation.interface]
        .filter(Boolean)
        .map((type: any) => versioning.getAvailabilityMap?.(program, type))
        .filter(Boolean) as Map<string, string>[];
      if (maps.length === 0) return true;
      const keys = [...maps[0].keys()];
      return keys.some((key) => maps.every((map) => ["Added", "Available"].includes(String(map.get(key) ?? "Available"))));
    };
    const unversioned = arm.resolveArmResources(program);
    try {
      const [httpServices] = http.getAllHttpServices(program);
      for (const service of httpServices) {
        for (const operation of service.operations) {
          if (!isEverAvailable(operation.operation)) continue;
          const body = successBody(operation);
          result.httpOperations.push({
            verb: operation.verb,
            path: operation.path,
            name: operation.operation.name,
            interface: operation.operation.interface?.name,
            source: sourceOf(operation.operation, operation.operation.sourceOperation, operation.operation.interface),
            responseModel: body ? compiler.getTypeName(body) : undefined,
            responseModelSource: body ? sourceOf(body) : undefined,
          });
        }
      }
    } catch {
      // HTTP enumeration is best-effort.
    }
    result.providers = [
      ...new Set<string>((unversioned.resources ?? []).map((resource: any) => resource.providerNamespace)),
    ].sort();
    if (byVersion.size === 0) {
      result.versions.push(describeProvider(unversioned, "unversioned", services.map((s) => compiler.getNamespaceFullName(s))));
    }
    for (const [version, selections] of byVersion) {
      try {
        const provider = arm.resolveArmResources(program, { serviceVersions: selections });
        result.versions.push(
          describeProvider(provider, version, selections.map((s) => compiler.getNamespaceFullName(s.namespace))),
        );
      } catch (error) {
        result.versions.push({
          version,
          services: selections.map((s) => compiler.getNamespaceFullName(s.namespace)),
          resources: [],
          providerOperations: [],
          error: error instanceof Error ? error.message : String(error),
        });
      }
    }
  } catch (error) {
    result.error = error instanceof Error ? error.message : String(error);
  }
  result.durationMs = Date.now() - started;
  await writeFile(outFile, JSON.stringify(result));
}

await main();
