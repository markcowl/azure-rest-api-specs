import { createHash } from "node:crypto";
import { createRequire } from "node:module";
import { readFile, writeFile } from "node:fs/promises";
import { dirname, isAbsolute, join, relative, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { parseArgs } from "node:util";

const { values } = parseArgs({
  options: {
    root: {
      type: "string",
      default: join(
        dirname(fileURLToPath(import.meta.url)),
        "operation-rule-report",
      ),
    },
    report: {
      type: "string",
      default: join(
        dirname(fileURLToPath(import.meta.url)),
        "operation-fix-prototypes",
      ),
    },
    project: {
      type: "string",
      default:
        "specification/advisor/resource-manager/Microsoft.Advisor/Advisor",
    },
    "source-ref": {
      type: "string",
      default: "4cc015901d05fa33f72a4c24f0fcd6b1ba441e64",
    },
  },
});
const root = resolve(values.root);
const require = createRequire(join(root, "package.json"));
const load = (name) => import(pathToFileURL(require.resolve(name)).href);
const compiler = await load("@typespec/compiler");
const http = await load("@typespec/http");
const arm = await load("@azure-tools/typespec-azure-resource-manager");
let autorest;
let autorestLoadError;
try {
  autorest = await load("@azure-tools/typespec-autorest");
} catch (error) {
  autorestLoadError = String(error);
}
const {
  NodeHost,
  compile,
  resolveCompilerOptions,
  createSourceFile,
  getTypeName,
  getSourceLocation,
  navigateProgram,
} = compiler;
const ruleCode =
  "@azure-tools/typespec-azure-resource-manager/use-operation-decorator";
const project = resolve(root, values.project);
const entrypoint = join(project, "main.tsp");
const [configured, configDiagnostics] = await resolveCompilerOptions(NodeHost, {
  entrypoint,
  cwd: project,
});
const options = {
  ...configured,
  noEmit: true,
  emit: [],
  linterRuleSetOverrides: undefined,
  linterRuleSet: { enable: { [ruleCode]: true } },
};
const normalized = (path) => resolve(path).replaceAll("\\", "/").toLowerCase();
const hash = (value) =>
  createHash("sha256").update(JSON.stringify(value)).digest("hex");
const sourceLink = (path, line) =>
  `https://github.com/Azure/azure-rest-api-specs/blob/${values["source-ref"]}/${relative(root, path).replaceAll("\\", "/")}#L${line}`;
const noWriteHost = {
  ...NodeHost,
  async writeFile(path) {
    throw new Error(`Prototype forbids compiler/emitter file writes: ${path}`);
  },
};
const plain = (value) => {
  if (value === undefined) return undefined;
  if (typeof value === "bigint") return value.toString();
  if (value === null || typeof value !== "object") return value;
  if (value instanceof Map)
    return [...value].map(([key, item]) => [String(key), plain(item)]);
  if (Array.isArray(value)) return value.map(plain);
  return String(value);
};

function schema(program, type, seen = new Map(), path = "$") {
  if (!type) return null;
  if (seen.has(type)) return { ref: seen.get(type) };
  seen.set(type, path);
  const result = {
    kind: type.kind,
    name: type.name ? getTypeName(type) : undefined,
  };
  for (const key of ["value", "valueAsString", "isFinished", "optional"]) {
    if (key in type && key !== "isFinished") result[key] = plain(type[key]);
  }
  for (const name of [
    "getMinLength",
    "getMaxLength",
    "getMinItems",
    "getMaxItems",
    "getPattern",
    "getMinValue",
    "getMaxValue",
    "getFormat",
    "getEncode",
    "getVisibility",
  ]) {
    if (typeof compiler[name] === "function") {
      try {
        const value = compiler[name](program, type);
        if (value !== undefined)
          result[name] =
            name === "getEncode"
              ? {
                  encoding: value.encoding,
                  type: value.type ? getTypeName(value.type) : undefined,
                }
              : plain(value);
      } catch {
        /* Not every query applies to every Type kind. */
      }
    }
  }
  if (type.kind === "Model") {
    result.baseModel = type.baseModel
      ? schema(program, type.baseModel, seen, `${path}.baseModel`)
      : undefined;
    result.properties = [...type.properties].map(([name, property]) => ({
      name,
      optional: property.optional,
      type: schema(program, property.type, seen, `${path}.${name}`),
      defaultValue: property.defaultValue
        ? compiler.serializeValueAsJson?.(property.defaultValue, property)
        : undefined,
      encodedName:
        typeof compiler.resolveEncodedName === "function"
          ? compiler.resolveEncodedName(program, property, "application/json")
          : name,
      visibility:
        typeof compiler.getVisibility === "function"
          ? compiler.getVisibility(program, property)
          : undefined,
    }));
    if (type.indexer)
      result.indexer = {
        key: schema(program, type.indexer.key, seen, `${path}.indexKey`),
        value: schema(program, type.indexer.value, seen, `${path}.indexValue`),
      };
  } else if (type.kind === "Union") {
    result.variants = [...type.variants.values()].map((item, index) =>
      schema(program, item.type, seen, `${path}.variant${index}`),
    );
  } else if (type.kind === "Enum") {
    result.members = [...type.members].map(([name, item]) => ({
      name,
      value: plain(item.value),
    }));
  } else if (type.kind === "Scalar") {
    if (type.baseScalar)
      result.baseScalar = schema(
        program,
        type.baseScalar,
        seen,
        `${path}.baseScalar`,
      );
  } else if (type.kind === "Tuple") {
    result.values = type.values.map((item, index) =>
      schema(program, item, seen, `${path}.${index}`),
    );
  }
  return result;
}

function snapshot(program, operation) {
  const [resolved, diagnostics] = http.getHttpOperation(program, operation);
  const body = (item) =>
    item
      ? {
          kind: item.bodyKind,
          contentTypes: item.contentTypes,
          type: schema(program, item.type),
          property: item.property?.name,
        }
      : null;
  return {
    verb: resolved.verb,
    path: resolved.path,
    parameters: resolved.parameters.parameters.map((item) => ({
      kind: item.type,
      name: item.name,
      optional: item.param.optional,
      explode: item.explode,
      format: item.format,
      type: schema(program, item.param.type),
    })),
    body: body(resolved.parameters.body),
    responses: resolved.responses.map((response) => ({
      statusCodes: plain(response.statusCodes),
      type: schema(program, response.type),
      responses: response.responses.map((item) => ({
        contentTypes: item.body?.contentTypes,
        headers: Object.entries(item.headers ?? {}).map(([name, header]) => ({
          name,
          optional: header.optional,
          type: schema(program, header.type),
        })),
        body: body(item.body),
      })),
    })),
    httpDiagnostics: diagnostics.map(diagnosticRecord),
  };
}
function diagnosticRecord(item) {
  let source;
  try {
    const location = getSourceLocation(item.target);
    const line =
      location.file.getLineAndCharacterOfPosition(location.pos).line + 1;
    source = {
      file: relative(root, location.file.path).replaceAll("\\", "/"),
      line,
    };
  } catch {
    /* NoTarget diagnostics have no authored source. */
  }
  return {
    code: String(item.code),
    severity: item.severity,
    message: item.message,
    ...source,
  };
}
function inspect(program) {
  const operations = new Map();
  navigateProgram(program, {
    operation(operation) {
      let location;
      try {
        location = getSourceLocation(operation);
      } catch {
        return;
      }
      if (
        !isAbsolute(location.file.path) ||
        !normalized(location.file.path).startsWith(`${normalized(project)}/`)
      )
        return;
      const name = getTypeName(operation);
      const identityLocation = getSourceLocation(operation, { locateId: true });
      const line =
        identityLocation.file.getLineAndCharacterOfPosition(
          identityLocation.pos,
        ).line + 1;
      operations.set(name, {
        operation,
        snapshot: snapshot(program, operation),
        file: location.file.path,
        line,
      });
    },
  });
  const targetDiagnostics = program.diagnostics
    .filter((item) => item.code === ruleCode)
    .map((item) => ({
      ...diagnosticRecord(item),
      operation:
        item.target?.kind === "Operation"
          ? getTypeName(item.target)
          : undefined,
    }));
  let resources;
  let resourceResolutionError;
  try {
    resources = (arm.resolveArmResources(program).resources ?? []).map(
      (item) => ({
        name: item.resourceName,
        model: getTypeName(item.type),
        instancePath: item.resourceInstancePath,
        resourceType: `${item.resourceType.provider}/${item.resourceType.types.join("/")}`,
      }),
    );
  } catch (error) {
    resourceResolutionError = String(error);
  }
  return {
    operations,
    targetDiagnostics,
    resources,
    resourceResolutionError,
    errors: program.diagnostics
      .filter((item) => item.severity === "error")
      .map(diagnosticRecord),
    registeredResources: arm
      .getArmResources(program)
      .map((item) => getTypeName(item.typespecType)),
  };
}
async function openapi(program) {
  if (!autorest) return { error: autorestLoadError };
  const before = program.diagnostics.length;
  try {
    const resolved = autorest.resolveAutorestOptions(program, project, {
      ...(configured.options?.["@azure-tools/typespec-autorest"] ?? {}),
      "skip-example-copying": true,
      "service-yaml": "never",
    });
    const services = await autorest.getAllServicesAtAllVersions(
      program,
      resolved,
    );
    const documents = services
      .flatMap((service) => (service.versioned ? service.versions : [service]))
      .map((record) => {
        const document = JSON.parse(JSON.stringify(record.document));
        const operationIds = Object.values(document.paths ?? {})
          .flatMap((path) =>
            Object.values(path)
              .filter(
                (value) =>
                  value && typeof value === "object" && "operationId" in value,
              )
              .map((value) => value.operationId),
          )
          .sort();
        return {
          version: record.version ?? document.info?.version,
          feature: record.feature,
          sha256: hash(document),
          operationCount: operationIds.length,
          operationIds,
        };
      });
    return {
      documents,
      diagnostics: program.diagnostics.slice(before).map(diagnosticRecord),
    };
  } catch (error) {
    return {
      error: error.stack ?? String(error),
      diagnostics: program.diagnostics.slice(before).map(diagnosticRecord),
    };
  }
}

console.log(`Compiling baseline ${values.project}`);
const baselineProgram = await compile(noWriteHost, entrypoint, options);
const baseline = inspect(baselineProgram);
console.log("Generating baseline projected OpenAPI in memory");
const baselineOpenapi = await openapi(baselineProgram);
const operationName = (name) => `Microsoft.Advisor.${name}`;
const candidates = [
  {
    id: "subscription-put-public-resource",
    operation: operationName(
      "ConfigurationsOperationGroup.createInSubscription",
    ),
    decorator:
      "@Azure.ResourceManager.armResourceCreateOrUpdate(Microsoft.Advisor.ConfigData)",
    condition:
      "ConfigData must be an appropriately registered configuration resource. Tests whether a public lifecycle decorator alone is valid.",
  },
  {
    id: "subscription-put-legacy-resource",
    operation: operationName(
      "ConfigurationsOperationGroup.createInSubscription",
    ),
    decorator:
      '@Azure.ResourceManager.Private.legacyResourceOperation(Microsoft.Advisor.ConfigData, "createOrUpdate")',
    condition:
      "Legacy resource-operation metadata is plausible for this converted resource-shaped PUT, but registration and downstream ARM/SDK semantics require separate review.",
  },
  {
    id: "resource-group-list-public-resource",
    operation: operationName(
      "ConfigurationsOperationGroup.listByResourceGroup",
    ),
    decorator:
      "@Azure.ResourceManager.armResourceList(Microsoft.Advisor.ConfigData)",
    condition:
      "ConfigData must be an appropriately registered resource; response is ConfigurationListResult = Page<ConfigData>. Resource shape alone does not establish valid registration.",
  },
  {
    id: "resource-group-list-legacy-resource",
    operation: operationName(
      "ConfigurationsOperationGroup.listByResourceGroup",
    ),
    decorator:
      '@Azure.ResourceManager.Private.legacyResourceOperation(Microsoft.Advisor.ConfigData, "list")',
    condition:
      "Legacy list metadata is plausible for this converted resource collection, but registration and downstream semantics require review.",
  },
  {
    id: "resource-group-put-legacy-resource",
    operation: operationName(
      "ConfigurationsOperationGroup.createInResourceGroup",
    ),
    decorator:
      '@Azure.ResourceManager.Private.legacyResourceOperation(Microsoft.Advisor.ConfigData, "createOrUpdate")',
    condition:
      "Preserve published resourceGroup parameter name; confirm logical resource association across subscription and resource-group scopes.",
  },
  {
    id: "generation-status-provider-metadata",
    operation: operationName("RecommendationsOperationGroup.getGenerateStatus"),
    decorator: "@Azure.ResourceManager.armResourceCollectionAction",
    condition:
      "This operation polls the provider recommendation-generation process and returns accepted/no-content rather than a resource representation. Confirm provider-level status semantics before applying metadata.",
  },
  {
    id: "subscription-put-provider-negative-control",
    operation: operationName(
      "ConfigurationsOperationGroup.createInSubscription",
    ),
    decorator: "@Azure.ResourceManager.armResourceCollectionAction",
    condition:
      "Negative control: do not classify a resource-shaped PUT as provider merely to silence a missing-resource-decorator diagnostic.",
  },
];
const results = [];
for (const candidate of candidates) {
  const authored = baseline.operations.get(candidate.operation);
  if (!authored) {
    results.push({ ...candidate, outcome: "missing-operation" });
    continue;
  }
  const location = getSourceLocation(authored.operation);
  const text = (await NodeHost.readFile(authored.file)).text;
  const decoratorPosition =
    authored.operation.node.decorators?.[0]?.pos ?? authored.operation.node.pos;
  const insertion = `${candidate.decorator}\n`;
  const changedText =
    text.slice(0, decoratorPosition) +
    insertion +
    text.slice(decoratorPosition);
  const overlay = new Map([[normalized(authored.file), changedText]]);
  const host = {
    ...noWriteHost,
    async readFile(path) {
      const contents = overlay.get(normalized(path));
      return contents === undefined
        ? NodeHost.readFile(path)
        : createSourceFile(contents, path);
    },
  };
  console.log(`Testing ${candidate.id}`);
  try {
    const program = await compile(host, entrypoint, options);
    const final = inspect(program);
    const finalOpenapi = await openapi(program);
    const openapiParity = {
      comparable:
        Array.isArray(baselineOpenapi.documents) &&
        baselineOpenapi.documents.length > 0 &&
        Array.isArray(finalOpenapi.documents),
      baseline: baselineOpenapi,
      final: finalOpenapi,
    };
    openapiParity.equal = openapiParity.comparable
      ? hash(baselineOpenapi.documents) === hash(finalOpenapi.documents)
      : null;
    const parity = [...baseline.operations].map(([name, before]) => {
      const after = final.operations.get(name);
      const beforeHash = hash(before.snapshot);
      const afterHash = after ? hash(after.snapshot) : null;
      return {
        operation: name,
        beforeSha256: beforeHash,
        afterSha256: afterHash,
        equal: beforeHash === afterHash,
      };
    });
    const added = [...final.operations.keys()].filter(
      (name) => !baseline.operations.has(name),
    );
    const beforeDiagnostics = baseline.targetDiagnostics.filter(
      (item) => item.operation === candidate.operation,
    );
    const afterDiagnostics = final.targetDiagnostics.filter(
      (item) => item.operation === candidate.operation,
    );
    const wireParity = parity.every((item) => item.equal) && added.length === 0;
    results.push({
      ...candidate,
      source: {
        file: relative(root, authored.file).replaceAll("\\", "/"),
        line: authored.line,
        url: sourceLink(authored.file, authored.line),
      },
      insertion: { offset: decoratorPosition, text: insertion },
      baselineTargetCount: baseline.targetDiagnostics.length,
      finalTargetCount: final.targetDiagnostics.length,
      operationBaselineTargetCount: beforeDiagnostics.length,
      operationFinalTargetCount: afterDiagnostics.length,
      beforeDiagnostics,
      afterDiagnostics,
      compilerErrors: final.errors,
      resourceResolutionError: final.resourceResolutionError,
      registeredResources: final.registeredResources,
      resources: final.resources,
      wireParity: {
        equal: wireParity,
        operationCount: parity.length,
        addedOperations: added,
        operations: parity,
      },
      openapiParity,
      beforeOperation: authored.snapshot,
      afterOperation: final.operations.get(candidate.operation)?.snapshot,
      outcome:
        final.errors.length > 0
          ? "compiler-errors"
          : !wireParity
            ? "wire-fingerprint-changed"
            : afterDiagnostics.length > 0
              ? "target-diagnostic-remains"
              : "target-cleared-wire-fingerprints-equal",
      resourceRegistrationCaveat: candidate.operation.includes(
        "ConfigurationsOperationGroup",
      )
        ? "ConfigData remains unregistered after this operation-only edit. Clearing use-operation-decorator is not validation of its resource registration or logical ARM resource mapping."
        : undefined,
      qualification:
        "HTTP fingerprint equality and projected OpenAPI document-hash equality are recorded separately. Neither proves correct ARM registration, logical resource association, SDK behavior, or intended provider/resource classification. No authored file was written.",
    });
  } catch (error) {
    results.push({
      ...candidate,
      outcome: "prototype-exception",
      error: error.stack ?? String(error),
    });
  }
}
const output = {
  schemaVersion: 1,
  sourceRef: values["source-ref"],
  project: values.project,
  generatedAt: new Date().toISOString(),
  ruleCode,
  runtime: {
    nodeVersion: process.version,
    compilerVersion: JSON.parse(
      await readFile(
        join(root, "node_modules", "@typespec", "compiler", "package.json"),
        "utf8",
      ),
    ).version,
    httpVersion: JSON.parse(
      await readFile(
        join(root, "node_modules", "@typespec", "http", "package.json"),
        "utf8",
      ),
    ).version,
    armVersion: JSON.parse(
      await readFile(
        join(
          root,
          "node_modules",
          "@azure-tools",
          "typespec-azure-resource-manager",
          "package.json",
        ),
        "utf8",
      ),
    ).version,
    autorestVersion: JSON.parse(
      await readFile(
        join(
          root,
          "node_modules",
          "@azure-tools",
          "typespec-autorest",
          "package.json",
        ),
        "utf8",
      ),
    ).version,
  },
  configDiagnostics: configDiagnostics.map(diagnosticRecord),
  baseline: {
    errors: baseline.errors,
    targetCount: baseline.targetDiagnostics.length,
    diagnostics: baseline.targetDiagnostics,
    operationCount: baseline.operations.size,
    registeredResources: baseline.registeredResources,
    resources: baseline.resources,
    resourceResolutionError: baseline.resourceResolutionError,
    openapi: baselineOpenapi,
  },
  wireEvidence: {
    method:
      "Two independent comparisons: TypeSpec getHttpOperation snapshots for all authored operations, plus complete serialized OpenAPI documents generated in memory by the installed AutoRest emitter for all projected API versions. HTTP snapshots cover verb, route, request parameter names/kinds/types/optional flags, request bodies, response status codes/headers/body types/content types; recursive model inheritance/properties/indexers/scalars/unions/enums plus selected constraints.",
    limits:
      "HTTP snapshots alone are pre-projection metadata and may omit serialization details. Projected document equality additionally covers the installed emitter's complete documents; SDK output and resource registration/design correctness are not validated. Compiler-host writes are forbidden; examples are not copied.",
    inMemoryOnly: true,
  },
  candidates: results,
};
const jsonPath = resolve(`${values.report}.json`);
const markdownPath = resolve(`${values.report}.md`);
await writeFile(jsonPath, `${JSON.stringify(output, null, 2)}\n`);
const markdown = [
  "# Operation decorator fix prototypes",
  "",
  `Source: \`${output.sourceRef}\`. Project: \`${output.project}\`.`,
  `Baseline: ${baseline.targetDiagnostics.length} selected-rule diagnostics, ${baseline.errors.length} compiler errors; ${baseline.operations.size} authored operations fingerprinted.`,
  "",
  "**All changes were in-memory overlays. No service or tool files were changed.**",
  "",
  "## Evidence scope",
  "",
  output.wireEvidence.method,
  "",
  output.wireEvidence.limits,
  "",
  ...results.flatMap((item) => [
    `## ${item.id}`,
    "",
    `- Operation: \`${item.operation}\`${item.source ? ` ([source](${item.source.url}))` : ""}`,
    `- Candidate edit: add \`${item.decorator}\` to the authored operation.`,
    `- Outcome: **${item.outcome}**.`,
    `- Condition: ${item.condition}`,
    ...(item.baselineTargetCount === undefined
      ? []
      : [
          `- Selected rule: operation ${item.operationBaselineTargetCount} → ${item.operationFinalTargetCount}; project ${item.baselineTargetCount} → ${item.finalTargetCount}.`,
          `- Compiler errors after edit: ${item.compilerErrors.length}. HTTP fingerprints equal: **${item.wireParity.equal}** across ${item.wireParity.operationCount} operations.`,
          `- Projected OpenAPI document hashes equal: **${item.openapiParity.equal ?? "unavailable"}** (${item.openapiParity.baseline.documents?.length ?? 0} baseline versioned documents). Emitter errors: ${(item.openapiParity.final.diagnostics ?? []).filter((diagnostic) => diagnostic.severity === "error").length}${item.openapiParity.final.error ? `; ${item.openapiParity.final.error}` : ""}.`,
          ...(item.resourceRegistrationCaveat
            ? [`- **Registration caveat:** ${item.resourceRegistrationCaveat}`]
            : []),
          `- Resource resolution: ${item.resourceResolutionError ?? "completed; inventory recorded in JSON"}.`,
          ...item.compilerErrors.map(
            (error) => `  - \`${error.code}\`: ${error.message}`,
          ),
          ...item.afterDiagnostics.map(
            (diagnostic) =>
              `  - Remaining target diagnostic: ${diagnostic.message}`,
          ),
          `- Qualification: ${item.qualification}`,
        ]),
    ...(item.error ? ["```text", item.error, "```"] : []),
    "",
  ]),
].join("\n");
await writeFile(markdownPath, markdown);
console.log(
  JSON.stringify(
    {
      jsonPath,
      markdownPath,
      baselineErrors: baseline.errors.length,
      baselineTargetCount: baseline.targetDiagnostics.length,
      results: results.map(
        ({
          id,
          outcome,
          operationFinalTargetCount,
          compilerErrors,
          wireParity,
        }) => ({
          id,
          outcome,
          operationFinalTargetCount,
          errors: compilerErrors?.length,
          wireParity: wireParity?.equal,
        }),
      ),
    },
    null,
    2,
  ),
);
