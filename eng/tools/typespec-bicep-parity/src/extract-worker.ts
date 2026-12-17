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
  /** ARM operation decorators applied (directly or through a template), e.g. `armResourceRead`. */
  armDecorators?: string[];
}

export interface ExtractedHttpOperation {
  verb: string;
  path: string;
  name: string;
  interface?: string;
  source?: string;
  responseModel?: string;
  responseModelSource?: string;
  /** ARM operation decorators applied (directly or through a template), e.g. `armResourceRead`. */
  armDecorators: string[];
  /** Resource model named by the ARM operation decorator. */
  armResource?: string;
  /** The containing interface has `@armResourceOperations`. */
  armInterface: boolean;
  /** Service api-versions in which the operation (and its interface) is available; absent when unversioned. */
  availableIn?: string[];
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

/** A diagnostic from one of the explicitly enabled linter rules (`--rules`). */
export interface ExtractedRuleDiagnostic {
  /** Rule short name, e.g. `model-as-resource`. */
  rule: string;
  message: string;
  targetKind?: string;
  targetName?: string;
  interface?: string;
  /** Spec-relative `path#Lline` of the diagnostic target. */
  source?: string;
  verb?: string;
  path?: string;
}

export interface ExtractedProject {
  projectDir: string;
  compilerErrors: string[];
  warningCount: number;
  serviceVersions: Record<string, string[]>;
  providers: string[];
  versions: ExtractedVersion[];
  /** Every HTTP operation in the (unprojected) program, to detect operations resolveArmResources drops. */
  httpOperations: ExtractedHttpOperation[];
  /** Models registered as ARM resources (`@armResource...`/resource base templates), by type name. */
  registeredModels?: string[];
  /**
   * Resources the unversioned resolveArmResources call returns that no versioned call returns,
   * although the resource model is available in some version (a library-side projection drop).
   */
  unversionedOnly: { resourceType: string; namespace: string; model: string; source?: string }[];
  /** Fully-qualified rules enabled for this extraction; absent when no rules were requested. */
  rules?: string[];
  ruleDiagnostics?: ExtractedRuleDiagnostic[];
  error?: string;
  durationMs: number;
}

async function main(): Promise<void> {
  const [specsRoot, projectArgument, outFile, rulesArgument] = process.argv.slice(2);
  const rules = (rulesArgument ?? "").split(",").filter(Boolean);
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
    unversionedOnly: [],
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
      linterRuleSet: rules.length ? { enable: Object.fromEntries(rules.map((rule) => [rule, true])) } : undefined,
    });
    const ruleDiagnostics: any[] = [];
    if (rules.length) {
      result.rules = rules;
      const available = new Set(
        (arm.$linter?.rules ?? []).map((rule: any) => `@azure-tools/typespec-azure-resource-manager/${rule.name}`),
      );
      const missing = rules.filter((rule) => !available.has(rule));
      if (missing.length) throw new Error(`Installed ARM library lacks rules: ${missing.join(", ")}`);
    }
    for (const diagnostic of program.diagnostics) {
      if (rules.includes(String(diagnostic.code))) {
        ruleDiagnostics.push(diagnostic);
        continue;
      }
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
    // Body properties as the OpenAPI emitter (and so Bicep) sees them: no `never`-typed or @path properties.
    const isPath = (property: any) => (property.decorators ?? []).some((d: any) => d.decorator?.name === "$path");
    const bodyProperties = (type: any): any[] =>
      [...compiler.walkPropertiesInherited(type)].filter((property: any) => property.type?.kind !== "Intrinsic" || property.type.name !== "never").filter((property: any) => !isPath(property));
    // A discriminated model is the union of its variants (Bicep emits a DiscriminatedObjectType and the comparison flattens it).
    const variants = (type: any): any[] => {
      const all = [type];
      for (let i = 0; i < all.length; i++) for (const derived of all[i].derivedModels ?? []) if (!all.includes(derived)) all.push(derived);
      return all;
    };
    const discriminatorOf = (type: any): string | undefined => {
      try {
        return compiler.getDiscriminator(program, type)?.propertyName;
      } catch {
        return undefined;
      }
    };
    const describeModel = (type: any): ExtractedModel | undefined => {
      if (!type || type.kind !== "Model") return undefined;
      const models = discriminatorOf(type) ? variants(type) : [type];
      const properties = new Map<string, ExtractedProperty>();
      const bag = new Set<string>();
      for (const model of models) {
        for (const property of bodyProperties(model)) {
          const name = encodedName(property);
          if (!properties.has(name)) properties.set(name, { name, optional: property.optional });
          if (name !== "properties" || property.type?.kind !== "Model") continue;
          const bagModels = discriminatorOf(property.type) ? variants(property.type) : [property.type];
          const bagDiscriminator = discriminatorOf(property.type);
          if (bagDiscriminator) bag.add(bagDiscriminator);
          for (const bagModel of bagModels) for (const bagProperty of bodyProperties(bagModel)) bag.add(encodedName(bagProperty));
        }
      }
      const discriminator = discriminatorOf(type);
      if (discriminator && !properties.has(discriminator)) properties.set(discriminator, { name: discriminator, optional: false });
      return {
        name: compiler.getTypeName(type),
        properties: [...properties.values()].sort((a, b) => a.name.localeCompare(b.name)),
        propertiesBag: [...bag].sort(),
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
    const decoratorName = (application: any): string =>
      String(application.definition?.name ?? application.decorator?.name ?? "").replace(/^[@$]/, "");
    const armDecoratorsOf = (op: any): any[] =>
      (op?.decorators ?? []).filter(
        (application: any) =>
          (/^arm(Resource|Provider|Operation)/.test(decoratorName(application)) && decoratorName(application) !== "armResourceOperations") ||
          /^(legacyResourceOperation|legacyExtensionResourceOperation|extensionResourceOperation|builtInResourceOperation)$/.test(decoratorName(application)),
      );
    // Index of the resource model argument (matches provider-or-resource-operation).
    const modelArgIndex = (application: any) => (/^(extensionResourceOperation|builtInResourceOperation)$/.test(decoratorName(application)) ? 1 : 0);
    const legacyEquivalent: Record<string, string> = {
      read: "armResourceRead",
      createOrUpdate: "armResourceCreateOrUpdate",
      update: "armResourceUpdate",
      delete: "armResourceDelete",
      list: "armResourceList",
      action: "armResourceAction",
      checkExistence: "armResourceCheckExistence",
    };
    /** Decorator names, with legacy/extension resource-operation decorators also recorded as their standard equivalent. */
    const armNames = (applications: any[]): string[] =>
      applications.flatMap((application: any) => {
        const name = decoratorName(application);
        if (!/ResourceOperation$/.test(name)) return [name];
        const arg = application.args?.[name.startsWith("legacy") ? 1 : 2];
        const kind = arg?.jsValue ?? arg?.value?.value;
        return [name, ...(legacyEquivalent[kind] ? [legacyEquivalent[kind]] : [])];
      });
    const describeOperation = (operation: any, kind: string): ExtractedOperation => {
      const bodyType = operation.httpOperation?.parameters?.body?.type;
      const op = operation.operation ?? operation.httpOperation?.operation;
      return {
        armDecorators: [...new Set(armNames(armDecoratorsOf(op)))],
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
    const versionValues = new Map<string, string>();
    for (const namespace of services) {
      for (const version of versioning.getVersions(program, namespace)[1]?.getVersions() ?? []) {
        versionValues.set(String(version.name), String(version.value));
      }
    }
    const availableIn = (operation: any): string[] | undefined => {
      const maps = [operation, operation.interface]
        .filter(Boolean)
        .map((type: any) => versioning.getAvailabilityMap?.(program, type))
        .filter(Boolean) as Map<string, string>[];
      if (versionValues.size === 0) return undefined;
      return [...versionValues]
        .filter(([name]) => maps.every((map) => ["Added", "Available"].includes(String(map.get(name) ?? "Available"))))
        .map(([, value]) => value);
    };
    const registered = new Set<string>();
    for (const resource of unversioned.resources ?? []) registered.add(compiler.getTypeName(resource.type));
    try {
      for (const resource of arm.getArmResources?.(program) ?? []) registered.add(compiler.getTypeName(resource.typespecType));
    } catch {
      // Older libraries do not export getArmResources.
    }
    result.registeredModels = [...registered].sort();
    try {
      const [httpServices] = http.getAllHttpServices(program);
      for (const service of httpServices) {
        for (const operation of service.operations) {
          if (!isEverAvailable(operation.operation)) continue;
          const body = successBody(operation);
          const decorators = armDecoratorsOf(operation.operation);
          const resourceArg = decorators.map((application: any) => application.args?.[modelArgIndex(application)]?.value).find((value: any) => value?.kind === "Model");
          result.httpOperations.push({
            verb: operation.verb,
            path: operation.path,
            name: operation.operation.name,
            interface: operation.operation.interface?.name,
            source: sourceOf(operation.operation, operation.operation.sourceOperation, operation.operation.interface),
            responseModel: body ? compiler.getTypeName(body) : undefined,
            responseModelSource: body ? sourceOf(body) : undefined,
            armDecorators: [...new Set<string>(armNames(decorators))],
            armResource: resourceArg ? compiler.getTypeName(resourceArg) : undefined,
            armInterface: (operation.operation.interface?.decorators ?? []).some((application: any) => decoratorName(application) === "armResourceOperations"),
            availableIn: availableIn(operation.operation),
          });
        }
      }
    } catch {
      // HTTP enumeration is best-effort.
    }
    if (rules.length) {
      result.ruleDiagnostics = ruleDiagnostics.map((diagnostic: any) => {
        const target = diagnostic.target;
        const type = target && typeof target === "object" && "kind" in target ? target : undefined;
        let verb: string | undefined;
        let path: string | undefined;
        if (type?.kind === "Operation") {
          try {
            const [httpOperation] = http.getHttpOperation(program, type);
            verb = httpOperation.verb;
            path = httpOperation.path;
          } catch {
            // Not an HTTP operation.
          }
        }
        let source = type ? sourceOf(type, type.sourceOperation, type.interface) : undefined;
        if (!source && target?.file) {
          try {
            const location = compiler.getSourceLocation(target);
            const rel = relative(specsAbs, resolve(location.file.path)).replaceAll("\\", "/");
            if (!rel.startsWith("..")) source = `${rel}#L${location.file.getLineAndCharacterOfPosition(location.pos).line + 1}`;
          } catch {
            // Location unavailable.
          }
        }
        return {
          rule: String(diagnostic.code).split("/").pop()!,
          message: diagnostic.message,
          targetKind: type?.kind,
          targetName: type?.name !== undefined ? String(type.name) : undefined,
          interface: type?.interface?.name,
          source,
          verb,
          path,
        };
      });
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
    if (byVersion.size > 0) {
      const versioned = new Set(result.versions.flatMap((v) => v.resources.map((r) => r.resourceType.toLowerCase())));
      for (const resource of unversioned.resources ?? []) {
        const type = `${resource.resourceType.provider ?? resource.providerNamespace}/${resource.resourceType.types.join("/")}`;
        if (versioned.has(type.toLowerCase()) || !isEverAvailable(resource.type)) continue;
        result.unversionedOnly.push({
          resourceType: type,
          namespace: resource.type.namespace ? compiler.getNamespaceFullName(resource.type.namespace) : "",
          model: compiler.getTypeName(resource.type),
          source: sourceOf(resource.type),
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
