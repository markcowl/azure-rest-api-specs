import type {
  Diagnostic,
  DiagnosticTarget,
  Model,
  Operation,
  Program,
  Type,
} from "@typespec/compiler";
import { formatDiagnostic, getSourceLocation, getTypeName, NoTarget } from "@typespec/compiler";
import { getHttpOperation } from "@typespec/http";
import type {
  ArmResourceOperation,
  ResolvedResource,
} from "@azure-tools/typespec-azure-resource-manager";
import { createHash } from "node:crypto";
import { isAbsolute, relative, sep } from "node:path";
import type {
  DiagnosticOperation,
  DuplicateResourceErrorGroup,
  NameClashGroup,
  ParsedOperationDiagnostic,
  OperationRow,
  ProjectInventory,
  RecommendationKind,
  ResourceRow,
  TargetRuleDiagnostic,
} from "./types.ts";
import {
  actionAttachmentRuleCode,
  defaultSourceRepository,
  providerOrResourceRuleCode,
  targetRuleCode,
  useOperationDecoratorRuleCode,
  modelAsResourceRuleCode,
  type RuleCode,
} from "./types.ts";
import { parseOperationDecoratorDiagnostic } from "./operation-decorator.ts";
import { parseModelAsResourceDiagnostic } from "./model-as-resource-diagnostic.ts";

const resourceColumns: (keyof ResourceRow)[] = [
  "resourceKey",
  "resourceType",
  "resourceInstancePath",
  "resourceName",
  "resourceDefinition",
  "bicepResource",
  "readOperation",
  "createOrUpdateOperation",
  "nameClash",
  "nameClashAnalysis",
  "duplicateResourceError",
  "duplicateResourceErrorAnalysis",
];

const operationColumns: (keyof OperationRow)[] = [
  "operationKey",
  "operationName",
  "operationVerb",
  "operationPath",
  "operationKind",
  "operationDefinition",
  "resourceKey",
  "resourceType",
  "resourceInstancePath",
  "resourceName",
];

export function normalizeArmPath(path: string): string {
  return path
    .split("/")
    .map((segment) => (/^\{[^}]+\}$/.test(segment) ? "{}" : segment.toLowerCase()))
    .join("/");
}

export function getResourceType(resource: ResolvedResource): string {
  return [resource.resourceType.provider, ...resource.resourceType.types].join("/");
}

export function getResourceKey(resourceType: string, instancePath: string): string {
  return `${resourceType.toLowerCase()}|${normalizeArmPath(instancePath)}`;
}

export function getOperationKey(verb: string, path: string): string {
  return `${verb.toLowerCase()}|${normalizeArmPath(path)}`;
}

export function toCsv<T extends object>(columns: (keyof T)[], rows: T[]): string {
  const encode = (value: unknown) => {
    const text =
      value === undefined || value === null
        ? ""
        : typeof value === "string" || typeof value === "boolean" || typeof value === "number"
          ? String(value)
          : JSON.stringify(value);
    return /[",\r\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
  };
  return [
    columns.map(String).join(","),
    ...rows.map((row) => columns.map((column) => encode(row[column])).join(",")),
    "",
  ].join("\n");
}

function sourceDetails(
  target: Type | Operation | DiagnosticTarget | undefined,
  repositoryRoot: string,
  sourceSha: string,
  sourceRepository: string,
  locateId = false,
): { file: string; line: number; column: number; url: string } | undefined {
  if (!target) return undefined;
  let location;
  try {
    location = getSourceLocation(target, { locateId });
  } catch {
    return undefined;
  }
  if (!location || location.isSynthetic || !isAbsolute(location.file.path)) return undefined;
  const path = relative(repositoryRoot, location.file.path).split(sep).join("/");
  if (path.startsWith("../") || path === "node_modules" || path.startsWith("node_modules/")) {
    return undefined;
  }
  const { line, character } = location.file.getLineAndCharacterOfPosition(location.pos);
  return {
    file: path,
    line: line + 1,
    column: character + 1,
    url: `https://github.com/${sourceRepository}/blob/${sourceSha}/${path}#L${line + 1}`,
  };
}

function sourceLink(
  target: Type | Operation | undefined,
  repositoryRoot: string,
  sourceSha: string,
  sourceRepository: string,
): string {
  return sourceDetails(target, repositoryRoot, sourceSha, sourceRepository)?.url ?? "";
}

function sourceText(target: Type | Operation | DiagnosticTarget | undefined): string {
  if (!target) return "";
  try {
    const location = getSourceLocation(target);
    return location.file.text.slice(location.pos, location.end);
  } catch {
    return "";
  }
}

function operationTarget(target: DiagnosticTarget | undefined): Operation | undefined {
  return target && "kind" in target && target.kind === "Operation" ? target : undefined;
}

function operationRows(
  resource: ResolvedResource,
  repositoryRoot: string,
  sourceSha: string,
  sourceRepository: string,
): { target: Operation | undefined; row: OperationRow }[] {
  const resourceType = getResourceType(resource);
  const resourceKey = getResourceKey(resourceType, resource.resourceInstancePath);
  const lifecycle = resource.operations.lifecycle;
  const rows: { target: Operation | undefined; row: OperationRow }[] = [];
  const add = (operation: ArmResourceOperation, operationKind: string) =>
    rows.push({
      target: operation.operation,
      row: {
        operationKey: getOperationKey(operation.httpOperation.verb, operation.path),
        operationName: operation.name,
        operationVerb: operation.httpOperation.verb,
        operationPath: operation.path,
        operationKind,
        operationDefinition: sourceLink(
          operation.operation,
          repositoryRoot,
          sourceSha,
          sourceRepository,
        ),
        ...(operation.operation
          ? {
              operationQualifiedName: getTypeName(operation.operation),
              operationColumn: sourceDetails(
                operation.operation,
                repositoryRoot,
                sourceSha,
                sourceRepository,
                true,
              )?.column,
            }
          : {}),
        resourceKey,
        resourceType,
        resourceInstancePath: resource.resourceInstancePath,
        resourceName: resource.resourceName,
      },
    });
  for (const operation of lifecycle.read ?? []) add(operation, "read");
  for (const operation of lifecycle.createOrUpdate ?? []) add(operation, "createOrUpdate");
  for (const operation of lifecycle.update ?? []) add(operation, "update");
  for (const operation of lifecycle.delete ?? []) add(operation, "delete");
  for (const operation of lifecycle.checkExistence ?? []) add(operation, "checkExistence");
  for (const operation of resource.operations.lists) add(operation, "list");
  for (const operation of resource.operations.actions) add(operation, "action");
  for (const operation of resource.associatedOperations ?? []) add(operation, "unknown");
  return rows;
}

interface OperationAssociation {
  resource: ResourceRow;
  operations: OperationRow[];
}

export interface ReportRows {
  resources: ResourceRow[];
  operations: OperationRow[];
  operationAssociations: Map<Operation, OperationAssociation[]>;
  resourceModels: Map<ResourceRow, Model>;
}

export function collectRows(
  program: Program,
  resources: ResolvedResource[],
  repositoryRoot: string,
  sourceSha: string,
  sourceRepository = defaultSourceRepository,
): ReportRows {
  const entries = resources.map((resource) => {
    const resourceType = getResourceType(resource);
    const read = resource.operations.lifecycle.read ?? [];
    const createOrUpdate = resource.operations.lifecycle.createOrUpdate ?? [];
    const row: ResourceRow = {
      resourceKey: getResourceKey(resourceType, resource.resourceInstancePath),
      resourceType,
      resourceInstancePath: resource.resourceInstancePath,
      resourceName: resource.resourceName,
      resourceDefinition: sourceLink(resource.type, repositoryRoot, sourceSha, sourceRepository),
      bicepResource: read.length > 0 && createOrUpdate.length > 0,
      readOperation: read
        .map((operation) =>
          sourceLink(operation.operation, repositoryRoot, sourceSha, sourceRepository),
        )
        .filter(Boolean)
        .sort()
        .join(";"),
      createOrUpdateOperation: createOrUpdate
        .map((operation) =>
          sourceLink(operation.operation, repositoryRoot, sourceSha, sourceRepository),
        )
        .filter(Boolean)
        .sort()
        .join(";"),
      nameClash: false,
      nameClashAnalysis: "",
      duplicateResourceError: false,
      duplicateResourceErrorAnalysis: "",
    };
    return {
      row,
      model: resource.type,
      operations: operationRows(resource, repositoryRoot, sourceSha, sourceRepository),
    };
  });

  const rows = entries.map((entry) => entry.row);
  applyNameClashAnalysis(rows);
  applyDuplicateResourceErrorAnalysis(rows);

  const operations = entries.flatMap((entry) => entry.operations.map((operation) => operation.row));
  const operationAssociations = new Map<Operation, OperationAssociation[]>();
  for (const entry of entries) {
    const resourceOperations = entry.operations.map((operation) => operation.row);
    for (const { target } of entry.operations) {
      if (!target) continue;
      const associations = operationAssociations.get(target) ?? [];
      if (!associations.some((association) => association.resource === entry.row)) {
        associations.push({ resource: entry.row, operations: resourceOperations });
        operationAssociations.set(target, associations);
      }
    }
  }
  rows.sort((left, right) =>
    `${left.resourceName}|${left.resourceKey}`.localeCompare(
      `${right.resourceName}|${right.resourceKey}`,
    ),
  );
  operations.sort((left, right) =>
    [left.resourceName, left.operationName, left.operationKey, left.operationKind]
      .join("|")
      .localeCompare(
        [right.resourceName, right.operationName, right.operationKey, right.operationKind].join(
          "|",
        ),
      ),
  );
  void program;
  const resourceModels = new Map(entries.map(({ row, model }) => [row, model]));
  return { resources: rows, operations, operationAssociations, resourceModels };
}

export function applyNameClashAnalysis(rows: ResourceRow[]): void {
  const byName = Map.groupBy(rows, (row) => row.resourceName);
  for (const sameName of byName.values()) {
    if (sameName.length < 2) continue;
    const keys = [...new Set(sameName.map((row) => row.resourceKey.toLowerCase()))].sort();
    const genuine = keys.length > 1;
    const analysis = genuine ? `genuine: ${keys.join("; ")}` : `case-only duplicate: ${keys[0]}`;
    for (const row of sameName) {
      row.nameClash = true;
      row.nameClashAnalysis = analysis;
    }
  }
}

function resourceSourceUrl(row: ResourceRow): string {
  return (
    row.resourceDefinition ||
    row.readOperation.split(";").find(Boolean) ||
    row.createOrUpdateOperation.split(";").find(Boolean) ||
    ""
  );
}

function parseTargetDiagnostic(
  message: string,
): { resourceName: string; paths: [string, string] } | undefined {
  const match = /Resource name '([^']+)' is used by both '([^']+)' and '([^']+)'/.exec(message);
  return match
    ? {
        resourceName: match[1],
        paths: [match[2], match[3]],
      }
    : undefined;
}

function pathsMatchResources(paths: string[], resources: ResourceRow[]): number {
  const available = Map.groupBy(resources, (resource) => resource.resourceInstancePath);
  const required = new Map<string, number>();
  for (const path of paths) required.set(path, (required.get(path) ?? 0) + 1);
  let matched = 0;
  for (const [path, count] of required) {
    matched += Math.min(count, available.get(path)?.length ?? 0);
  }
  return matched;
}

function uniqueOperations(operations: OperationRow[]): OperationRow[] {
  return [
    ...new Map(
      operations.map((operation) => [
        [
          operation.operationDefinition,
          operation.operationName,
          operation.operationVerb,
          operation.operationKind,
          operation.operationPath,
          operation.operationQualifiedName,
          operation.operationColumn,
        ].join("|"),
        operation,
      ]),
    ).values(),
  ].sort((left, right) =>
    [left.operationDefinition, left.operationName, left.operationVerb, left.operationKind]
      .join("|")
      .localeCompare(
        [
          right.operationDefinition,
          right.operationName,
          right.operationVerb,
          right.operationKind,
        ].join("|"),
      ),
  );
}

function resourceNameSuggestion(
  resourceName: string,
  resourceType: string,
  instancePath: string,
): string {
  const scopedSuffix = [
    [/\/billingProfiles\//i, "BillingProfile"],
    [/\/billingAccounts\//i, "BillingAccount"],
    [/\/managementGroups\//i, "ManagementGroup"],
    [/\/resourceGroups\//i, "ResourceGroup"],
    [/\/subscriptions\//i, "Subscription"],
  ].find(([pattern]) => (pattern as RegExp).test(instancePath))?.[1] as string | undefined;
  const suffix = resourceType
    .split("/")
    .at(-1)
    ?.replace(/[^a-zA-Z0-9]+(.)/g, (_, character: string) => character.toUpperCase())
    .replace(/^./, (character) => character.toUpperCase());
  if (scopedSuffix) return `${resourceName}${scopedSuffix}`;
  if (!suffix || resourceName.toLowerCase().endsWith(suffix.toLowerCase())) {
    return `${resourceName}Scoped`;
  }
  return `${resourceName}${suffix}`;
}

function createRecommendation(finding: {
  resourceName: string;
  correlatedResources: TargetRuleDiagnostic["correlatedResources"];
  triggerOperation?: TargetRuleDiagnostic["triggerOperation"];
}): TargetRuleDiagnostic["recommendation"] {
  const trigger = finding.triggerOperation;
  const triggerResource = finding.correlatedResources.find((resource) =>
    resource.operations.some(
      (operation) =>
        operation.operationDefinition === trigger?.definition &&
        operation.operationName === trigger.name,
    ),
  );
  const targetResource = triggerResource ?? finding.correlatedResources.at(-1);
  const suggestedName = resourceNameSuggestion(
    finding.resourceName,
    targetResource?.resourceType ?? "",
    targetResource?.resourceInstancePath ?? "",
  );
  const allOperations = uniqueOperations(
    finding.correlatedResources.flatMap((resource) => resource.operations),
  );
  const invalidActions = allOperations.filter(
    (operation) =>
      operation.operationKind === "action" &&
      !["get", "post"].includes(operation.operationVerb.toLowerCase()),
  );
  const targetInvalidActions = targetResource
    ? uniqueOperations(targetResource.operations).filter(
        (operation) =>
          operation.operationKind === "action" &&
          !["get", "post"].includes(operation.operationVerb.toLowerCase()),
      )
    : [];
  const evidence: string[] = [];
  if (trigger) {
    evidence.push(
      `\`${trigger.name}\` is a \`${trigger.verb.toUpperCase()}\` ${trigger.kind} operation at [source](${trigger.definition}).`,
    );
    if (trigger.templateName) {
      evidence.push(`It is instantiated from \`${trigger.templateName}\`.`);
    }
    if (trigger.interfaceName) {
      evidence.push(
        `It is declared in interface \`${trigger.interfaceName}\`${
          trigger.interfaceDefinition ? ` at [source](${trigger.interfaceDefinition})` : ""
        }.`,
      );
    }
  }
  if (targetResource) {
    evidence.push(
      `The conflicting operation resolves to \`${targetResource.resourceType || "an untyped resource"}\`.`,
    );
  }
  if (invalidActions.length > 0) {
    evidence.push(
      `Lifecycle-looking operations classified as actions use unsupported action verbs: ${invalidActions
        .map(
          (operation) =>
            `\`${operation.operationName}\` (\`${operation.operationVerb.toUpperCase()}\`, [source](${operation.operationDefinition}))`,
        )
        .join("; ")}.`,
    );
  }

  const invalidTrigger =
    trigger?.kind === "action" && !["get", "post"].includes(trigger.verb.toLowerCase());
  let kind: RecommendationKind;
  let text: string;
  if (invalidTrigger || targetInvalidActions.length > 0) {
    kind = "refactor-resource-interface";
    text =
      `Model the operations for \`${targetResource?.resourceType ?? finding.resourceName}\` as a ` +
      `dedicated ARM resource interface, then give that interface a distinct logical resource name ` +
      `such as \`${suggestedName}\`. Move ${targetInvalidActions
        .map((operation) => `\`${operation.operationName}\``)
        .join(", ")} out of action modeling: actions should use POST, or occasionally GET, never ` +
      "PUT, PATCH, DELETE, or HEAD. Keep the existing wire routes unchanged.";
  } else if (trigger?.templateName && !/^Arm[A-Z]/.test(trigger.templateName)) {
    kind = "add-template-resource-name";
    text =
      `Give the operation set containing \`${trigger.name}\` a distinct logical resource name such ` +
      `as \`${suggestedName}\`. Pass that name through the \`${trigger.templateName}\` invocation ` +
      "using its `OverrideResourceName` argument, or add a `ResourceName` parameter to the containing " +
      `interface template \`${trigger.interfaceName ?? "that declares the operation"}\` and forward ` +
      "it consistently to every lifecycle/list operation for this resource.";
  } else if (trigger) {
    kind = "override-operation-resource-name";
    text =
      `Set the optional resource-name argument on the ARM resource decorator for ` +
      `\`${trigger.name}\` to a distinct value such as \`${suggestedName}\`, and use the same value ` +
      "for every operation that belongs to this resolved resource. If the operations are currently " +
      "declared independently, refactor them into one resource operation interface so the name is " +
      "defined once.";
  } else if (
    finding.correlatedResources.length > 1 &&
    finding.correlatedResources.every((resource) =>
      resource.operations.every((operation) =>
        ["get", "post"].includes(operation.operationVerb.toLowerCase()),
      ),
    )
  ) {
    kind = "group-operations";
    text =
      `The correlated declarations only use GET/POST operations, but the diagnostic does not identify ` +
      "one declaration as the conflicting operation. Inspect the linked declarations and, if they are " +
      `one conceptual resource, explicitly group them under one named resource \`${finding.resourceName}\`; ` +
      "otherwise assign distinct names per resolved resource.";
  } else {
    kind = "indeterminate";
    text =
      "The emitted diagnostic and resolved operation inventory do not establish which declaration " +
      "should own a new logical resource name. Inspect the linked declaration and its containing " +
      "interface before choosing between a `ResourceName`, an operation-level override, or grouping " +
      "the operations under one resource.";
  }
  if (invalidActions.length > 0 && kind !== "refactor-resource-interface") {
    text += ` Separately remodel ${invalidActions
      .map((operation) => `\`${operation.operationName}\``)
      .join(", ")} as lifecycle operations because their verbs are not valid action verbs.`;
  }
  return { kind, text, evidence };
}

function parseOperationDiagnostic(message: string): ParsedOperationDiagnostic {
  if (
    message ===
    "This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template."
  ) {
    return { variant: "unclassified" };
  }
  const missing =
    /^This (read|createOrUpdate|update|delete|checkExistence|list|action) operation looks like an ARM resource operation\. Use an ARM resource operation decorator or template associated with a registered resource model\.$/.exec(
      message,
    );
  if (missing) return { variant: "missing-resource", inferredOperationKind: missing[1] };
  const unregistered =
    /^The resource "(.*)" for this operation is not a registered ARM resource\. Use a standard resource template or a resource registration decorator\.$/.exec(
      message,
    );
  if (unregistered) {
    return { variant: "unregistered-resource", referencedModelName: unregistered[1] };
  }
  if (
    message ===
    "This operation is registered as both a provider operation and a resource operation. Remove @providerOperation or the resource operation registration."
  ) {
    return { variant: "mixed-registration" };
  }
  return { variant: "unexpected-message" };
}

function parseActionAttachmentDiagnostic(message: string): ParsedOperationDiagnostic {
  const match = /resource segment '([^']+)' beyond the instance path of resource '([^']+)'/.exec(
    message,
  );
  if (!match) return { variant: "unexpected-message" };
  return {
    variant: "ancestor-resource-action",
    actionResourceSegment: match[1],
    referencedModelName: match[2],
  };
}

function getDiagnosticOperation(
  target: Operation | undefined,
  program: Program | undefined,
): DiagnosticOperation | undefined {
  if (!target) return undefined;
  const operation: DiagnosticOperation = {
    name: target.name,
    qualifiedName: getTypeName(target),
    ...(target.interface?.name ? { interfaceName: target.interface.name } : {}),
  };
  if (program) {
    try {
      const [httpOperation, diagnostics] = getHttpOperation(program, target);
      if (httpOperation) {
        operation.verb = httpOperation.verb;
        operation.path = httpOperation.path;
      }
      if (diagnostics.length > 0) {
        operation.httpDiagnostics = diagnostics.map((diagnostic) => ({
          code: String(diagnostic.code),
          severity: diagnostic.severity,
          message: diagnostic.message,
        }));
      }
    } catch (error) {
      operation.httpResolutionError = error instanceof Error ? error.message : String(error);
    }
  }
  return operation;
}

const resourceOperationDecorators: Record<string, string> = {
  read: "`@armResourceRead`",
  createOrUpdate: "`@armResourceCreateOrUpdate`",
  update: "`@armResourceUpdate`",
  delete: "`@armResourceDelete`",
  checkExistence: "`@armResourceCheckExistence`",
  list: "`@armResourceList`",
  action: "`@armResourceAction`",
};

const resourceDecoratorsByVerb: Record<string, string> = {
  get: "`@armResourceRead` or `@armResourceList`",
  put: "`@armResourceCreateOrUpdate`",
  patch: "`@armResourceUpdate`",
  delete: "`@armResourceDelete`",
  head: "`@armResourceCheckExistence`",
  post: "`@armResourceAction`",
};

function createOperationRecommendation(
  finding: ParsedOperationDiagnostic & {
    operation?: DiagnosticOperation;
    correlatedResources: TargetRuleDiagnostic["correlatedResources"];
  },
): TargetRuleDiagnostic["recommendation"] {
  const evidence: string[] = [];
  if (finding.operation?.verb && finding.operation.path) {
    evidence.push(
      `The semantic operation resolves to \`${finding.operation.verb.toUpperCase()} ${finding.operation.path}\`.`,
    );
  }
  if (finding.inferredOperationKind) {
    evidence.push(
      `The diagnostic describes a resource-shaped \`${finding.inferredOperationKind}\` operation; this is a route heuristic, not proof of the operation's intended role.`,
    );
  }
  if (finding.referencedModelName !== undefined) {
    evidence.push(`The diagnostic names the referenced model \`${finding.referencedModelName}\`.`);
  }
  if (finding.inferredOperationScope) {
    evidence.push(
      `The rule classified this operation as ${finding.inferredOperationScope}-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.`,
    );
  }
  if (finding.diagnosticVerb) {
    evidence.push(`The diagnostic reports HTTP verb \`${finding.diagnosticVerb}\`.`);
  }
  if (finding.variant === "model-as-resource" && finding.recommendedDecorator) {
    evidence.push(
      `The rule recommends \`${finding.recommendedDecorator}\` from the matched route and response shape.`,
    );
  }
  if (finding.correlatedResources.length > 0) {
    evidence.push(
      `${finding.correlatedResources.length} resolved resource record(s) contain the exact semantic operation.`,
    );
    if (finding.variant === "ancestor-resource-action") {
      evidence.push(
        `Current registered owner(s): ${finding.correlatedResources.map((resource) => `\`${resource.resourceType}\` at \`${resource.resourceInstancePath}\``).join(", ")}.`,
      );
    }
  } else {
    evidence.push(
      "No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.",
    );
  }

  let kind: RecommendationKind;
  let text: string;
  switch (finding.variant) {
    case "missing-resource-decorator":
      kind = "correct-resource-operation-decorator";
      text =
        "Confirm this is a resource operation and preserve its intended wire contract. " +
        `For the reported verb, use ${finding.requiredDecorators?.map((value) => `\`${value}\``).join(" or ")} ` +
        "with the exact appropriate resource model(s), or use a matching standard template. " +
        `For a generic decorator, select operationType ${finding.allowedOperationTypes?.map((value) => `\`"${value}"\``).join(" or ")}. ` +
        "Inspect inherited decorators and correct conflicting registrations rather than stacking decorators. " +
        "If the operation is genuinely provider-scoped, review its parameter and decorator classification first.";
      break;
    case "missing-provider-decorator":
      kind = "review-provider-operation-decorator";
      text =
        "Only if this is genuinely provider-scoped, use `@providerOperation` or " +
        "`@armResourceCollectionAction`, or a matching provider template. If it belongs to a " +
        "resource, correct its resource parameter metadata and use the matching resource operation " +
        "decorator/template instead. Review inherited decorators before changing the declaration.";
      break;
    case "invalid-provider-verb":
      kind = "review-provider-operation-verb";
      text =
        "Confirm provider scope and the intended wire contract. A provider operation must use GET " +
        "or POST; do not change the HTTP verb merely to silence the rule. If the reported " +
        `\`${finding.diagnosticVerb}\` operation is resource-scoped, correct its classification and ` +
        "use the matching resource decorator/template. Otherwise review the provider API design.";
      break;
    case "invalid-operation-type":
      kind = "correct-generic-operation-type";
      text =
        `If the resource classification and HTTP verb are intended, correct operationType on ` +
        `\`${finding.operationDecorator}\` to ${finding.allowedOperationTypes?.map((value) => `\`"${value}"\``).join(" or ")}. ` +
        "Choose the value matching actual semantics (GET permits read, list, or action), retain " +
        "the exact resource model arguments, and inspect inherited template registrations. " +
        "Do not add a public decorator alone: every generic decorator's operationType is checked.";
      break;
    case "model-as-resource":
      kind = "correct-resource-operation-decorator";
      text =
        "Review whether this operation is intended to be a resource lifecycle or list operation. " +
        `If so, use \`${finding.recommendedDecorator}\` with the exact appropriate registered resource ` +
        "model, or use a matching standard ARM resource operation template. If it is genuinely an " +
        "action, preserve its current route and HTTP verb and review whether the inferred resource " +
        "shape is intentional; changing the verb is not an automatic fix.";
      break;
    case "ancestor-resource-action":
      kind = "reattach-resource-action";
      text =
        "The action should be attached to the appropriate resource, using the last child " +
        `type/{name} segment${finding.actionResourceSegment ? ` \`${finding.actionResourceSegment}\`` : ""} ` +
        "in the operation path. If the route is correct, attach the action to that child resource " +
        "and register intermediate resources if necessary; if the extra segments are accidental, " +
        "correct the route instead. Preserve the intended wire contract.";
      break;
    case "missing-resource": {
      kind = "associate-resource-operation";
      const decorator =
        resourceOperationDecorators[finding.inferredOperationKind ?? ""] ??
        "the matching ARM resource operation decorator";
      text =
        `Review the operation's intended role. If it is a resource operation, use ${decorator} ` +
        "or a matching template with its exact registered resource model; " +
        "register that model if necessary. Only if it is genuinely provider-scoped, use " +
        "`@providerOperation` or a standard provider operation template.";
      break;
    }
    case "unregistered-resource":
      kind = "register-resource-model";
      text =
        `Review and register the exact referenced model \`${finding.referencedModelName}\` using ` +
        "an appropriate standard ARM resource model template, such as `ProxyResource`, " +
        "`TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. " +
        "Retain the appropriate operation association and validate the resulting resource schema. " +
        "`@Legacy.customAzureResource` alone does not register a model; adding " +
        "`@providerOperation` does not fix an unregistered resource association.";
      break;
    case "mixed-registration":
      kind = "resolve-mixed-registration";
      text =
        "Determine whether this is genuinely a provider operation or a resource operation, " +
        "then remove the conflicting `@providerOperation` or resource-operation registration. " +
        "Check whether either registration is inherited from a template before changing it.";
      break;
    case "unclassified": {
      kind = "review-operation-classification";
      const resourceDecorator =
        resourceDecoratorsByVerb[finding.operation?.verb ?? ""] ??
        "a matching ARM resource operation decorator";
      text =
        "Review the operation's intended role. Use `@providerOperation` or a standard provider " +
        `template only for a genuine provider operation. If it belongs to a resource, use ${resourceDecorator} ` +
        "or a matching template with its registered model.";
      break;
    }
    default:
      kind = "indeterminate";
      text =
        "The message does not match the expected rule contract. Review the exact diagnostic, " +
        "operation, and installed rule implementation before selecting a remediation.";
      break;
  }
  return { kind, text: `${text} The suggested remediation has not been validated.`, evidence };
}

function collectOperationDiagnostics(
  diagnostics: readonly Diagnostic[],
  rows: Pick<ReportRows, "resources" | "operations"> &
    Partial<Pick<ReportRows, "operationAssociations">>,
  project: ProjectInventory,
  repositoryRoot: string,
  sourceSha: string,
  sourceRepository: string,
  program: Program | undefined,
  ruleCode: RuleCode,
): TargetRuleDiagnostic[] {
  const findings = diagnostics
    .filter((diagnostic) => diagnostic.code === ruleCode)
    .map((diagnostic): TargetRuleDiagnostic => {
      const { variant, ...details } =
        ruleCode === useOperationDecoratorRuleCode
          ? parseOperationDecoratorDiagnostic(diagnostic.message)
          : ruleCode === modelAsResourceRuleCode
            ? parseModelAsResourceDiagnostic(diagnostic.message)
            : ruleCode === actionAttachmentRuleCode
              ? parseActionAttachmentDiagnostic(diagnostic.message)
              : parseOperationDiagnostic(diagnostic.message);
      const parsed = { variant, ...details };
      const target = operationTarget(
        diagnostic.target === NoTarget ? undefined : diagnostic.target,
      );
      const location = sourceDetails(
        diagnostic.target === NoTarget ? undefined : diagnostic.target,
        repositoryRoot,
        sourceSha,
        sourceRepository,
        true,
      );
      const operation = getDiagnosticOperation(target, program);
      const associations = target ? (rows.operationAssociations?.get(target) ?? []) : [];
      const correlatedResources = associations.map(({ resource, operations }) => ({
        resourceKey: resource.resourceKey,
        resourceType: resource.resourceType,
        resourceInstancePath: resource.resourceInstancePath,
        resourceName: resource.resourceName,
        resourceDefinition: resource.resourceDefinition,
        authoredSource: resourceSourceUrl(resource),
        operations: uniqueOperations(operations),
      }));
      const logicalNames = [
        ...new Set(correlatedResources.map((resource) => resource.resourceName)),
      ];
      const key = [
        diagnostic.code,
        project.root,
        location?.file ?? "",
        location?.line ?? 0,
        location?.column ?? 0,
        operation?.qualifiedName ?? "",
        operation?.verb ?? "",
        operation?.path ?? "",
        diagnostic.severity,
        diagnostic.message,
      ].join("\0");
      const recommendation = createOperationRecommendation({
        ...parsed,
        operation,
        correlatedResources,
      });
      return {
        findingId: `${ruleCode === useOperationDecoratorRuleCode ? "UOD" : ruleCode === modelAsResourceRuleCode ? "MAR" : ruleCode === actionAttachmentRuleCode ? "ARAA" : "PORO"}-${sha256(key).slice(0, 16).toUpperCase()}`,
        code: String(diagnostic.code),
        severity: diagnostic.severity,
        message: diagnostic.message,
        sourceFile: location?.file ?? "",
        line: location?.line ?? 0,
        column: location?.column ?? 0,
        sourceUrl: location?.url ?? "",
        projectRoot: project.root,
        entrypoint: project.main ?? "",
        service: project.service,
        resourceName: logicalNames.length === 1 ? logicalNames[0] : "",
        conflictingInstancePaths: [],
        correlationState:
          associations.length > 0 &&
          !(
            (ruleCode === useOperationDecoratorRuleCode || ruleCode === modelAsResourceRuleCode) &&
            variant === "unexpected-message"
          )
            ? "matched"
            : "unmatched",
        correlatedResources,
        ...((ruleCode === useOperationDecoratorRuleCode || ruleCode === modelAsResourceRuleCode) &&
        variant === "unexpected-message"
          ? {
              correlationReason:
                "The diagnostic message did not match the pinned rule contract; raw evidence is retained without interpreting its variant.",
            }
          : associations.length > 0
            ? {}
            : {
                correlationReason: target
                  ? "No resolved resource operation has the same semantic Operation target; route or name similarity was not used."
                  : "The diagnostic target was not an available semantic Operation.",
              }),
        ...(operation ? { operation } : {}),
        diagnosticVariant: variant,
        ...details,
        recommendation,
        suggestedFix: recommendation.text,
      };
    })
    .sort((left, right) =>
      [
        left.sourceFile,
        left.line.toString().padStart(10, "0"),
        left.column.toString().padStart(10, "0"),
        left.operation?.qualifiedName ?? "",
        left.operation?.verb ?? "",
        left.operation?.path ?? "",
        left.message,
      ]
        .join("|")
        .localeCompare(
          [
            right.sourceFile,
            right.line.toString().padStart(10, "0"),
            right.column.toString().padStart(10, "0"),
            right.operation?.qualifiedName ?? "",
            right.operation?.verb ?? "",
            right.operation?.path ?? "",
            right.message,
          ].join("|"),
        ),
    );
  const occurrences = new Map<string, number>();
  for (const finding of findings) {
    const occurrence = (occurrences.get(finding.findingId) ?? 0) + 1;
    occurrences.set(finding.findingId, occurrence);
    if (occurrence > 1) finding.findingId += `-${occurrence}`;
  }
  return findings;
}

export function collectTargetDiagnostics(
  diagnostics: readonly Diagnostic[],
  rows: Pick<ReportRows, "resources" | "operations"> &
    Partial<Pick<ReportRows, "operationAssociations">>,
  project: ProjectInventory,
  repositoryRoot: string,
  sourceSha: string,
  ruleCode: RuleCode = targetRuleCode,
  program?: Program,
  sourceRepository = defaultSourceRepository,
): TargetRuleDiagnostic[] {
  if (
    ruleCode === providerOrResourceRuleCode ||
    ruleCode === useOperationDecoratorRuleCode ||
    ruleCode === modelAsResourceRuleCode ||
    ruleCode === actionAttachmentRuleCode
  ) {
    return collectOperationDiagnostics(
      diagnostics,
      rows,
      project,
      repositoryRoot,
      sourceSha,
      sourceRepository,
      program,
      ruleCode,
    );
  }
  const findings = diagnostics
    .filter((diagnostic) => diagnostic.code === targetRuleCode)
    .map((diagnostic): TargetRuleDiagnostic => {
      const parsed = parseTargetDiagnostic(diagnostic.message);
      const location = sourceDetails(
        diagnostic.target === NoTarget ? undefined : diagnostic.target,
        repositoryRoot,
        sourceSha,
        sourceRepository,
      );
      const target = operationTarget(
        diagnostic.target === NoTarget ? undefined : diagnostic.target,
      );
      const matchingResources = parsed
        ? rows.resources.filter((resource) => resource.resourceName === parsed.resourceName)
        : [];
      const matchedPaths = parsed ? pathsMatchResources(parsed.paths, matchingResources) : 0;
      const correlationState =
        !parsed || matchingResources.length === 0 || matchedPaths === 0
          ? ("unmatched" as const)
          : matchedPaths === parsed.paths.length
            ? ("matched" as const)
            : ("partial" as const);
      const correlatedResources = matchingResources.map((resource) => ({
        resourceKey: resource.resourceKey,
        resourceType: resource.resourceType,
        resourceInstancePath: resource.resourceInstancePath,
        resourceName: resource.resourceName,
        resourceDefinition: resource.resourceDefinition,
        authoredSource: resourceSourceUrl(resource),
        operations: rows.operations.filter(
          (operation) => operation.resourceKey === resource.resourceKey,
        ),
      }));
      const key = [
        project.root,
        location?.file ?? "",
        location?.line ?? 0,
        location?.column ?? 0,
        parsed?.resourceName ?? "",
        ...(parsed?.paths ?? []),
      ].join("\0");
      const sourceDescription = location?.url
        ? `the resource operation at ${location.url}`
        : "the later conflicting resource operation";
      const declaration = sourceText(target);
      const templateName = /\bis\s+([A-Za-z_][A-Za-z0-9_.]*)\s*</.exec(declaration)?.[1];
      const matchingOperation = location
        ? rows.operations.find((operation) => operation.operationDefinition === location.url)
        : undefined;
      const interfaceDetails = target?.interface
        ? sourceDetails(target.interface, repositoryRoot, sourceSha, sourceRepository)
        : undefined;
      const triggerOperation = matchingOperation
        ? {
            name: matchingOperation.operationName,
            verb: matchingOperation.operationVerb,
            kind: matchingOperation.operationKind,
            definition: matchingOperation.operationDefinition,
            ...(templateName ? { templateName } : {}),
            ...(target?.interface?.name ? { interfaceName: target.interface.name } : {}),
            ...(interfaceDetails?.url ? { interfaceDefinition: interfaceDetails.url } : {}),
          }
        : undefined;
      const finding: TargetRuleDiagnostic = {
        findingId: `NRNC-${sha256(key).slice(0, 12).toUpperCase()}`,
        code: String(diagnostic.code),
        severity: diagnostic.severity,
        message: diagnostic.message,
        sourceFile: location?.file ?? "",
        line: location?.line ?? 0,
        column: location?.column ?? 0,
        sourceUrl: location?.url ?? "",
        projectRoot: project.root,
        entrypoint: project.main ?? "",
        service: project.service,
        resourceName: parsed?.resourceName ?? "",
        conflictingInstancePaths: parsed?.paths ?? [],
        correlationState,
        correlatedResources,
        ...(triggerOperation ? { triggerOperation } : {}),
        ...(correlationState === "matched"
          ? {}
          : {
              correlationReason: !parsed
                ? "The diagnostic message did not match the installed rule's expected format."
                : matchingResources.length === 0
                  ? `No resolved resource record had the exact logical name '${parsed.resourceName}'.`
                  : `Only ${matchedPaths} of ${parsed.paths.length} diagnostic path occurrences matched resolved resource records.`,
            }),
        recommendation: {
          kind: "indeterminate" as const,
          text: "",
          evidence: [],
        },
        suggestedFix: "",
      };
      finding.recommendation = createRecommendation(finding);
      finding.suggestedFix =
        finding.recommendation.text ||
        `Provide a unique explicit logical resource name for ${sourceDescription}, distinct from ` +
          `'${parsed?.resourceName ?? "the conflicting name"}'.`;
      return finding;
    });

  const deduplicated = new Map<string, TargetRuleDiagnostic>();
  for (const finding of findings) {
    const key = [
      finding.projectRoot,
      finding.sourceFile,
      finding.line,
      finding.column,
      finding.resourceName,
      ...finding.conflictingInstancePaths,
    ].join("\0");
    if (!deduplicated.has(key)) deduplicated.set(key, finding);
  }
  return [...deduplicated.values()].sort((left, right) =>
    [
      left.sourceFile,
      left.line.toString().padStart(10, "0"),
      left.column.toString().padStart(10, "0"),
      left.resourceName,
      ...left.conflictingInstancePaths,
    ]
      .join("|")
      .localeCompare(
        [
          right.sourceFile,
          right.line.toString().padStart(10, "0"),
          right.column.toString().padStart(10, "0"),
          right.resourceName,
          ...right.conflictingInstancePaths,
        ].join("|"),
      ),
  );
}

export function targetDiagnosticsJson(diagnostics: TargetRuleDiagnostic[]): string {
  return `${JSON.stringify(diagnostics, null, 2)}\n`;
}

export function getNameClashGroups(rows: ResourceRow[]): NameClashGroup[] {
  const byName = Map.groupBy(
    rows.filter((row) => row.nameClash),
    (row) => row.resourceName,
  );
  return [...byName.entries()]
    .map(([resourceName, sameName]) => ({
      resourceName,
      classification:
        new Set(sameName.map((row) => row.resourceKey.toLowerCase())).size === 1
          ? ("case-only" as const)
          : ("genuine" as const),
      resources: sameName
        .map((row) => ({
          resourceType: row.resourceType,
          resourceInstancePath: row.resourceInstancePath,
          sourceUrl: resourceSourceUrl(row),
        }))
        .sort((left, right) =>
          [left.resourceType, left.resourceInstancePath, left.sourceUrl]
            .join("|")
            .localeCompare(
              [right.resourceType, right.resourceInstancePath, right.sourceUrl].join("|"),
            ),
        ),
    }))
    .sort((left, right) => left.resourceName.localeCompare(right.resourceName));
}

export function applyDuplicateResourceErrorAnalysis(rows: ResourceRow[]): void {
  const byInstancePath = Map.groupBy(rows, (row) => normalizeArmPath(row.resourceInstancePath));
  for (const [instancePath, samePath] of byInstancePath) {
    const resourceNames = [...new Set(samePath.map((row) => row.resourceName))].sort();
    if (resourceNames.length < 2) continue;
    const analysis =
      `duplicate ARM resource instance path: ${instancePath}; ` +
      `resource names: ${resourceNames.join("; ")}`;
    for (const row of samePath) {
      row.duplicateResourceError = true;
      row.duplicateResourceErrorAnalysis = analysis;
    }
  }
}

export function getDuplicateResourceErrorGroups(
  rows: ResourceRow[],
): DuplicateResourceErrorGroup[] {
  const byInstancePath = Map.groupBy(rows, (row) => normalizeArmPath(row.resourceInstancePath));
  return [...byInstancePath.entries()]
    .filter(([, samePath]) => new Set(samePath.map((row) => row.resourceName)).size > 1)
    .map(([normalizedInstancePath, samePath]) => ({
      normalizedInstancePath,
      resources: samePath
        .map((row) => ({
          resourceName: row.resourceName,
          resourceType: row.resourceType,
          sourceUrl: resourceSourceUrl(row),
        }))
        .sort((left, right) =>
          [left.resourceName, left.resourceType, left.sourceUrl]
            .join("|")
            .localeCompare([right.resourceName, right.resourceType, right.sourceUrl].join("|")),
        ),
    }))
    .sort((left, right) => left.normalizedInstancePath.localeCompare(right.normalizedInstancePath));
}

export function resourcesCsv(rows: ResourceRow[]): string {
  return toCsv(resourceColumns, rows);
}

export function operationsCsv(rows: OperationRow[]): string {
  return toCsv(operationColumns, rows);
}

export function sha256(content: string | Buffer): string {
  return createHash("sha256").update(content).digest("hex");
}

export function formatDiagnostics(diagnostics: readonly Diagnostic[]): string[] {
  return diagnostics.map((diagnostic) => formatDiagnostic(diagnostic));
}
