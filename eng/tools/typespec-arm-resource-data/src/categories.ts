import {
  getNamespaceFullName,
  getTypeName,
  isArrayModelType,
  isErrorModel,
  walkPropertiesInherited,
} from "@typespec/compiler";
import type { Model, Operation, Program, Type } from "@typespec/compiler";
import { getHttpOperation } from "@typespec/http";
import { normalizeArmPath, sha256 } from "./report.ts";
import {
  providerOrResourceRuleCode,
  type Manifest,
  type OperationRow,
  type ProjectResult,
  type ResourceRow,
  type TargetRuleDiagnostic,
} from "./types.ts";

export type OperationCategory =
  | "unregistered-resource"
  | "no-operation-decorator"
  | "wrong-resource"
  | "wrong-operation-decorator"
  | "provider-operation"
  | "needs-review";

export interface ResponseAssessment {
  kind: "resource" | "resource-list" | "other" | "unknown";
  evidence: string[];
  resourceModels?: { name: string; registered: boolean; armBase: boolean }[];
}

export interface CategoryFinding {
  id: string;
  category: OperationCategory;
  origin: "rule-diagnostic" | "supplementary-audit";
  name: string;
  verb: string;
  path: string;
  sourceUrl: string;
  message?: string;
  evidence: string[];
  recommendation: string;
}

export interface CategoryProject {
  projectRoot: string;
  semanticCheck: "not-targeted" | "succeeded" | "failed";
  error?: string;
  findings: CategoryFinding[];
  outputHash?: string;
}

export interface CategoryReport {
  schemaVersion: 1;
  sourceSha: string;
  originalManifestSha256: string;
  toolSourceCommit: string;
  toolSourceHash: string;
  generationTimestamp: string;
  projects: CategoryProject[];
}

interface RouteMatch {
  resource: ResourceRow;
  kind: "instance" | "collection" | "action";
}

type ExpectedOperationKind =
  | "read"
  | "createOrUpdate"
  | "update"
  | "delete"
  | "checkExistence"
  | "list";

interface AuditMatch {
  operation: OperationRow;
  resource: ResourceRow;
  owner: ResourceRow;
  expectedKind: ExpectedOperationKind;
  wrongResource: boolean;
  wrongKind: boolean;
}

const operationDecorators: Record<ExpectedOperationKind | "action", string> = {
  read: "@armResourceRead",
  createOrUpdate: "@armResourceCreateOrUpdate",
  update: "@armResourceUpdate",
  delete: "@armResourceDelete",
  checkExistence: "@armResourceCheckExistence",
  list: "@armResourceList",
  action: "@armResourceAction",
};

const categoryOrder: OperationCategory[] = [
  "unregistered-resource",
  "no-operation-decorator",
  "wrong-resource",
  "wrong-operation-decorator",
  "provider-operation",
  "needs-review",
];

const categoryNames: Record<OperationCategory, string> = {
  "unregistered-resource": "Unregistered resource",
  "no-operation-decorator": "No operation decorator",
  "wrong-resource": "Wrong resource",
  "wrong-operation-decorator": "Wrong operation decorator",
  "provider-operation": "Provider operation",
  "needs-review": "Needs review",
};

function route(path: string): string {
  return normalizeArmPath(path.split("?", 1)[0]).replace(/\/+$/, "");
}

function collectionPath(resource: ResourceRow): string | undefined {
  const segments = route(resource.resourceInstancePath).split("/");
  const collection = resource.resourceType.split("/").at(-1)?.toLowerCase();
  return segments.length >= 2 && collection && segments.at(-2) === collection
    ? segments.slice(0, -1).join("/")
    : undefined;
}

function routeMatches(path: string, verb: string, resources: ResourceRow[]): RouteMatch[] {
  const normalized = route(path);
  const method = verb.toLowerCase();
  const direct: RouteMatch[] = [];
  const actions: RouteMatch[] = [];
  for (const resource of resources) {
    const instance = route(resource.resourceInstancePath);
    if (normalized === instance && ["get", "put", "patch", "delete", "head"].includes(method)) {
      direct.push({ resource, kind: "instance" });
    } else if (normalized === collectionPath(resource) && method === "get") {
      direct.push({ resource, kind: "collection" });
    } else if (["get", "post"].includes(method) && normalized.startsWith(`${instance}/`)) {
      const suffix = normalized.slice(instance.length + 1);
      if (suffix && !suffix.includes("/") && suffix !== "{}") {
        actions.push({ resource, kind: "action" });
      }
    }
  }
  const matches = direct.length > 0 ? direct : actions;
  return [
    ...new Map(
      matches.map((match) => [
        `${match.resource.resourceKey}\0${match.resource.resourceDefinition}\0${match.kind}`,
        match,
      ]),
    ).values(),
  ];
}

function providerScope(path: string): string | undefined {
  const match = /^\/(subscriptions\/\{\}\/)?providers\/([^/]+)\/(.+)$/.exec(route(path));
  if (!match) return undefined;
  const segments = match[3].split("/");
  const location = segments[0] === "locations" && segments[1] === "{}";
  const remainder = location ? segments.slice(2) : segments;
  if (
    remainder.length < 1 ||
    remainder.length > 2 ||
    remainder[0] === "{}" ||
    (remainder.length === 2 && remainder[1] !== "{}")
  ) {
    return undefined;
  }
  return `${match[1] ? "Subscription" : "Tenant"}${location ? ", location-qualified" : ""}`;
}

function hasResourcePrefix(path: string, resources: ResourceRow[]): boolean {
  const normalized = route(path);
  return resources.some((resource) => {
    const instance = route(resource.resourceInstancePath);
    return normalized === instance || normalized.startsWith(`${instance}/`);
  });
}

function expectedKind(verb: string, kind: RouteMatch["kind"]): ExpectedOperationKind | undefined {
  if (kind === "collection") return verb.toLowerCase() === "get" ? "list" : undefined;
  if (kind !== "instance") return undefined;
  return (
    {
      get: "read",
      put: "createOrUpdate",
      patch: "update",
      delete: "delete",
      head: "checkExistence",
    } as Record<string, ExpectedOperationKind>
  )[verb.toLowerCase()];
}

function auditMatches(resources: ResourceRow[], operations: OperationRow[]): AuditMatch[] {
  const result: AuditMatch[] = [];
  for (const operation of operations) {
    if (!operation.operationDefinition) continue;
    const owner = resources.find(
      (resource) =>
        resource.resourceKey === operation.resourceKey &&
        resource.resourceName === operation.resourceName,
    );
    if (!owner) continue;
    const matches = routeMatches(
      operation.operationPath,
      operation.operationVerb,
      resources,
    ).filter((match) => expectedKind(operation.operationVerb, match.kind) !== undefined);
    const ownerPath = route(owner.resourceInstancePath);
    const children = matches.filter(
      (match) =>
        match.resource.resourceKey !== owner.resourceKey &&
        match.resource.resourceDefinition !== owner.resourceDefinition &&
        match.resource.resourceName !== owner.resourceName &&
        route(match.resource.resourceInstancePath).startsWith(`${ownerPath}/`),
    );
    if (children.length > 1) continue;
    const match =
      children[0] ??
      matches.find(
        (candidate) =>
          candidate.resource.resourceKey === owner.resourceKey &&
          candidate.resource.resourceDefinition === owner.resourceDefinition,
      );
    if (!match) continue;
    const expected = expectedKind(operation.operationVerb, match.kind);
    if (!expected) continue;
    const wrongResource = match.resource.resourceKey !== owner.resourceKey;
    const wrongKind = operation.operationKind !== expected;
    if (wrongResource || wrongKind) {
      result.push({
        operation,
        resource: match.resource,
        owner,
        expectedKind: expected,
        wrongResource,
        wrongKind,
      });
    }
  }
  return result;
}

export function needsSemanticCheck(
  project: ProjectResult,
  resources: ResourceRow[],
  operations: OperationRow[],
): boolean {
  return (
    project.targetDiagnostics.some((finding) => {
      const operation = finding.operation;
      if (
        !operation?.path ||
        !operation.verb ||
        !["missing-resource", "unclassified"].includes(finding.diagnosticVariant ?? "")
      ) {
        return false;
      }
      return (
        routeMatches(operation.path, operation.verb, resources).length > 0 ||
        ["get", "put", "patch"].includes(operation.verb.toLowerCase()) ||
        (["get", "post"].includes(operation.verb.toLowerCase()) &&
          providerScope(operation.path) !== undefined)
      );
    }) || auditMatches(resources, operations).length > 0
  );
}

export function operationsNeedingResponse(
  project: ProjectResult,
  resources: ResourceRow[],
  operations: OperationRow[],
): Set<string> {
  const names = new Set(
    project.targetDiagnostics
      .filter(
        (finding) =>
          finding.operation?.path &&
          finding.operation.verb &&
          (["get", "put", "patch"].includes(finding.operation.verb.toLowerCase()) ||
            (finding.operation.verb.toLowerCase() === "post" &&
              providerScope(finding.operation.path))),
      )
      .map((finding) => finding.operation!.qualifiedName),
  );
  for (const match of auditMatches(resources, operations)) {
    if (match.expectedKind === "list" && match.operation.operationQualifiedName) {
      names.add(match.operation.operationQualifiedName);
    }
  }
  return names;
}

export function parseCsv(text: string): Record<string, string>[] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let quoted = false;
  let closedQuote = false;
  for (let index = 0; index < text.length; index++) {
    const character = text[index];
    if (quoted) {
      if (character === '"' && text[index + 1] === '"') {
        field += '"';
        index++;
      } else if (character === '"') {
        quoted = false;
        closedQuote = true;
      } else {
        field += character;
      }
    } else if (character === '"' && field === "" && !closedQuote) {
      quoted = true;
    } else if (character === "," || character === "\n") {
      row.push(field);
      field = "";
      closedQuote = false;
      if (character === "\n") {
        rows.push(row);
        row = [];
      }
    } else if (character !== "\r") {
      if (closedQuote) throw new Error("Unexpected text following a quoted CSV field.");
      field += character;
    }
  }
  if (quoted) throw new Error("Unterminated quoted CSV field.");
  if (field || row.length > 0 || closedQuote) {
    row.push(field);
    rows.push(row);
  }
  const [header, ...data] = rows;
  if (!header || new Set(header).size !== header.length) throw new Error("Invalid CSV header.");
  return data.map((values) => {
    if (values.length !== header.length) throw new Error("CSV row has the wrong number of fields.");
    return Object.fromEntries(header.map((name, index) => [name, values[index]]));
  });
}

export function resourceRowsFromCsv(text: string): ResourceRow[] {
  return parseCsv(text).map((row) => ({
    resourceKey: row.resourceKey,
    resourceType: row.resourceType,
    resourceInstancePath: row.resourceInstancePath,
    resourceName: row.resourceName,
    resourceDefinition: row.resourceDefinition,
    bicepResource: row.bicepResource === "true",
    readOperation: row.readOperation,
    createOrUpdateOperation: row.createOrUpdateOperation,
    nameClash: row.nameClash === "true",
    nameClashAnalysis: row.nameClashAnalysis,
    duplicateResourceError: row.duplicateResourceError === "true",
    duplicateResourceErrorAnalysis: row.duplicateResourceErrorAnalysis,
  }));
}

export function operationRowsFromCsv(text: string): OperationRow[] {
  return parseCsv(text).map((row) => ({
    operationKey: row.operationKey,
    operationName: row.operationName,
    operationVerb: row.operationVerb,
    operationPath: row.operationPath,
    operationKind: row.operationKind,
    operationDefinition: row.operationDefinition,
    resourceKey: row.resourceKey,
    resourceType: row.resourceType,
    resourceInstancePath: row.resourceInstancePath,
    resourceName: row.resourceName,
  }));
}

function modelAncestry(model: Model): Model[] {
  const visited = new Set<Model>();
  const pending = [model];
  while (pending.length > 0) {
    const current = pending.pop()!;
    if (visited.has(current)) continue;
    visited.add(current);
    if (current.sourceModel) pending.push(current.sourceModel);
    if (current.baseModel) pending.push(current.baseModel);
  }
  return [...visited];
}

function isResourceModel(model: Model, registered: Set<Model>): boolean {
  if (modelAncestry(model).some((candidate) => registered.has(candidate))) return true;
  const properties = new Set([...walkPropertiesInherited(model)].map((property) => property.name));
  return ["id", "name", "type"].every((property) => properties.has(property));
}

function resourceModels(type: Type, registered: Set<Model>, seen = new Set<Type>()): Model[] {
  if (seen.has(type)) return [];
  seen.add(type);
  if (type.kind === "Union") {
    return [...type.variants.values()].flatMap((variant) =>
      resourceModels(variant.type, registered, new Set(seen)),
    );
  }
  if (type.kind !== "Model") return [];
  if (isArrayModelType(type)) return resourceModels(type.indexer.value, registered, seen);
  if (isResourceModel(type, registered)) return [type];
  const value = [...walkPropertiesInherited(type)].find((property) => property.name === "value");
  return value ? resourceModels(value.type, registered, seen) : [];
}

function bodyKind(
  type: Type,
  registered: Set<Model>,
  seen = new Set<Type>(),
): ResponseAssessment["kind"] {
  if (seen.has(type)) return "unknown";
  seen.add(type);
  if (type.kind === "Union") {
    const variants = [...type.variants.values()].map((variant) =>
      bodyKind(variant.type, registered, new Set(seen)),
    );
    if (variants.includes("resource-list")) return "resource-list";
    if (variants.includes("resource")) return "resource";
    return variants.includes("unknown") ? "unknown" : "other";
  }
  if (type.kind === "Intrinsic") return type.name === "unknown" ? "unknown" : "other";
  if (type.kind !== "Model") return "other";
  if (isArrayModelType(type)) {
    const element = bodyKind(type.indexer.value, registered, seen);
    return element === "resource" || element === "resource-list" ? "resource-list" : element;
  }
  if (isResourceModel(type, registered)) return "resource";
  const value = [...walkPropertiesInherited(type)].find((property) => property.name === "value");
  if (value) {
    const item = bodyKind(value.type, registered, seen);
    if (item === "resource-list") return item;
    if (item === "unknown") return item;
  }
  return "other";
}

export function assessResponse(
  program: Program,
  operation: Operation,
  registered: Set<Model>,
): ResponseAssessment {
  const [http, diagnostics] = getHttpOperation(program, operation);
  if (diagnostics.some((diagnostic) => diagnostic.severity === "error")) {
    return {
      kind: "unknown",
      evidence: diagnostics.map(
        (diagnostic) => `HTTP resolution: ${diagnostic.code}: ${diagnostic.message}`,
      ),
    };
  }
  const evidence: string[] = [];
  const kinds: ResponseAssessment["kind"][] = [];
  const models = new Set<Model>();
  for (const response of http.responses) {
    if (response.type.kind === "Model" && isErrorModel(program, response.type)) continue;
    const status = response.statusCodes;
    if (typeof status === "number" && (status < 200 || status >= 300)) continue;
    if (typeof status === "object" && (status.end < 200 || status.start >= 300)) continue;
    if (status === "*") {
      kinds.push("unknown");
      evidence.push(
        `A non-error default response (${getTypeName(response.type)}) has an unknown status.`,
      );
      continue;
    }
    for (const content of response.responses) {
      const body = content.body;
      if (!body) {
        kinds.push("other");
        evidence.push(`Successful response ${JSON.stringify(status)} has no body.`);
      } else if (body.bodyKind !== "single") {
        kinds.push("unknown");
        evidence.push(`Successful response ${JSON.stringify(status)} has a ${body.bodyKind} body.`);
      } else {
        const kind = bodyKind(body.type, registered);
        kinds.push(kind);
        for (const model of resourceModels(body.type, registered)) models.add(model);
        evidence.push(
          `Successful response ${JSON.stringify(status)} body: \`${getTypeName(body.type)}\` (${kind}).`,
        );
      }
    }
  }
  const kind = kinds.includes("resource-list")
    ? "resource-list"
    : kinds.includes("resource")
      ? "resource"
      : kinds.length === 0 || kinds.includes("unknown")
        ? "unknown"
        : "other";
  if (kinds.length === 0) evidence.push("No successful response body could be assessed.");
  return {
    kind,
    evidence,
    resourceModels: [...models].map((model) => {
      const ancestry = modelAncestry(model);
      return {
        name: getTypeName(model),
        registered: ancestry.some((candidate) => registered.has(candidate)),
        armBase: ancestry.some(
          (candidate) =>
            candidate.name === "Resource" &&
            candidate.namespace &&
            getNamespaceFullName(candidate.namespace).startsWith("Azure.ResourceManager."),
        ),
      };
    }),
  };
}

function diagnosticFinding(
  finding: TargetRuleDiagnostic,
  resources: ResourceRow[],
  responses: Map<string, ResponseAssessment>,
): CategoryFinding {
  const operation = finding.operation;
  const base = {
    id: finding.findingId,
    origin: "rule-diagnostic" as const,
    name: operation?.qualifiedName ?? operation?.name ?? "Operation unavailable",
    verb: operation?.verb ?? "",
    path: operation?.path ?? "",
    sourceUrl: finding.sourceUrl,
    message: finding.message,
  };
  if (finding.diagnosticVariant === "unregistered-resource") {
    const name = finding.referencedModelName
      ? `\`${finding.referencedModelName}\``
      : "the resource model";
    return {
      ...base,
      category: "unregistered-resource",
      evidence: [`The rule reports that ${name} is not registered.`],
      recommendation:
        `Register ${name} with the appropriate ARM resource registration decorator or resource template. ` +
        "`@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.",
    };
  }
  if (
    operation?.path &&
    operation.verb &&
    ["missing-resource", "unclassified"].includes(finding.diagnosticVariant ?? "")
  ) {
    const matches = routeMatches(operation.path, operation.verb, resources);
    if (matches.length === 1) {
      const match = matches[0];
      const expected =
        expectedKind(operation.verb, match.kind) ??
        (match.kind === "action" ? "action" : undefined);
      const decorator = expected
        ? `\`${operationDecorators[expected]}\``
        : "the appropriate ARM resource operation decorator";
      return {
        ...base,
        category: "no-operation-decorator",
        evidence: [
          `The ${match.kind} route matches registered resource \`${match.resource.resourceName}\` (\`${match.resource.resourceType}\`).`,
          `Registered resource: ${match.resource.resourceDefinition || "source unavailable"}`,
        ],
        recommendation:
          `Associate this operation with \`${match.resource.resourceName}\` using ${decorator} or a matching template. ` +
          "Confirm the intended lifecycle or action semantics before changing it.",
      };
    }
    const scope = providerScope(operation.path);
    const response = responses.get(operation.qualifiedName);
    const responseModels = response?.resourceModels ?? [];
    if (
      matches.length === 0 &&
      responseModels.length === 1 &&
      responseModels[0].armBase &&
      !responseModels[0].registered &&
      (finding.diagnosticVariant === "missing-resource" ||
        (operation.verb.toLowerCase() === "get" && response?.kind === "resource-list"))
    ) {
      const model = responseModels[0].name;
      return {
        ...base,
        category: "unregistered-resource",
        evidence: [
          `The successful response uses ARM resource model \`${model}\`, which is not registered.`,
          ...(response?.evidence ?? []),
        ],
        recommendation:
          `If \`${model}\` is the resource for this route, register it with the appropriate ARM resource registration decorator or resource template, ` +
          "and associate this operation with it using the appropriate resource operation decorator or template.",
      };
    }
    if (
      matches.length === 0 &&
      scope &&
      ["get", "post"].includes(operation.verb.toLowerCase()) &&
      !hasResourcePrefix(operation.path, resources) &&
      response?.kind === "other"
    ) {
      return {
        ...base,
        category: "provider-operation",
        evidence: [
          `${scope} provider route; no registered resource instance matched.`,
          ...response.evidence,
        ],
        recommendation:
          "If this operation is genuinely provider-scoped, add `@providerOperation` or use a provider operation template.",
      };
    }
  }
  return {
    ...base,
    category: "needs-review",
    evidence: [
      "The available route, registration, and response evidence does not establish one of the more specific categories.",
      ...(operation?.qualifiedName ? (responses.get(operation.qualifiedName)?.evidence ?? []) : []),
    ],
    recommendation:
      "Review the operation and its response. Register and associate the intended resource if it is a resource operation; " +
      "use `@providerOperation` only if it is genuinely a provider operation.",
  };
}

export function classifyProject(
  project: ProjectResult,
  resources: ResourceRow[],
  operations: OperationRow[],
  responses: Map<string, ResponseAssessment>,
  semanticCheck: CategoryProject["semanticCheck"],
  error?: string,
): CategoryProject {
  const findings = project.targetDiagnostics.map((finding) =>
    diagnosticFinding(finding, resources, responses),
  );
  const audit = new Map<string, CategoryFinding>();
  for (const match of auditMatches(resources, operations)) {
    const { operation, resource, owner, expectedKind: expected, wrongResource, wrongKind } = match;
    const response = operation.operationQualifiedName
      ? responses.get(operation.operationQualifiedName)
      : undefined;
    if (expected === "list" && response?.kind !== "resource-list") continue;
    const id = `AUDIT-${sha256(
      [
        project.projectRoot,
        operation.operationDefinition,
        operation.operationQualifiedName ?? operation.operationName,
        operation.operationColumn ?? "",
        operation.operationVerb,
        operation.operationPath,
      ].join("\0"),
    )
      .slice(0, 16)
      .toUpperCase()}`;
    const base = {
      id,
      origin: "supplementary-audit" as const,
      name: operation.operationQualifiedName ?? operation.operationName,
      verb: operation.operationVerb,
      path: operation.operationPath,
      sourceUrl: operation.operationDefinition,
      evidence: [
        `Currently associated resource: \`${owner.resourceName}\` (\`${owner.resourceType}\`).`,
        `Matching registered resource: \`${resource.resourceName}\` (\`${resource.resourceType}\`); ${resource.resourceDefinition || "source unavailable"}`,
        `Current operation category: \`${operation.operationKind}\`; route suggests \`${expected}\`.`,
        ...(expected === "list" ? (response?.evidence ?? []) : []),
      ],
    };
    if (wrongResource) {
      audit.set(`${id}|wrong-resource`, {
        ...base,
        category: "wrong-resource",
        recommendation:
          `Review whether the operation should be associated with child resource \`${resource.resourceName}\` instead of parent \`${owner.resourceName}\`; ` +
          "if so, use the child resource in the appropriate ARM operation decorator or template.",
      });
    }
    if (wrongKind) {
      audit.set(`${id}|wrong-operation-decorator`, {
        ...base,
        category: "wrong-operation-decorator",
        recommendation:
          `Review the intended semantics and use \`${operationDecorators[expected]}\` or the corresponding template ` +
          `for \`${resource.resourceName}\` rather than the current \`${operation.operationKind}\` classification.`,
      });
    }
  }
  return {
    projectRoot: project.projectRoot,
    semanticCheck,
    ...(error ? { error } : {}),
    findings: [...findings, ...audit.values()],
  };
}

function categoryCounts(findings: CategoryFinding[]): number[] {
  return categoryOrder.map(
    (category) => findings.filter((finding) => finding.category === category).length,
  );
}

function sourceLink(name: string, url: string): string {
  return url ? `[\`${name}\`](${url})` : `\`${name}\` (source unavailable)`;
}

function relativeProjectLink(project: ProjectResult, reportDirectory: string): string {
  const aggregateDepth = reportDirectory === "resource-data" ? "../.." : "../../..";
  return `${aggregateDepth}/${project.projectRoot}/${reportDirectory}/CATEGORIES.md`;
}

export function createCategoryProjectReadme(
  project: ProjectResult,
  categorized: CategoryProject,
): string {
  const sections = categoryOrder.flatMap((category) => {
    const findings = categorized.findings.filter((finding) => finding.category === category);
    if (findings.length === 0) return [];
    return [
      `## ${categoryNames[category]} (${findings.length})`,
      "",
      ...findings.flatMap((finding) => [
        `### ${finding.id} — ${categoryNames[category]}`,
        "",
        `**Operation:** ${sourceLink(finding.name, finding.sourceUrl)}  `,
        `**HTTP:** ${finding.verb && finding.path ? `\`${finding.verb.toUpperCase()} ${finding.path}\`` : "unavailable"}  `,
        `**Origin:** ${finding.origin === "rule-diagnostic" ? `[Rule diagnostic](README.md#${finding.id.toLowerCase()})` : "Supplementary potential finding; not emitted by the rule"}  `,
        ...(finding.message ? [`**Diagnostic:** ${finding.message}  `] : []),
        `**Recommended fix:** ${finding.recommendation}`,
        "",
        "**Evidence:**",
        "",
        ...finding.evidence.map((item) => `- ${item}`),
        "",
      ]),
    ];
  });
  const aggregateDepth = project.projectRoot.split("/").length + 1;
  const aggregateDirectory =
    project.reportDirectory === "resource-data" ? "" : `${project.reportDirectory}/`;
  return [
    "# Categorized ARM operation findings",
    "",
    `- Spec: \`${project.projectRoot}\``,
    `- Source commit: \`${project.sourceSha}\``,
    `- [Executive summary and category key](${"../".repeat(aggregateDepth)}documentation/typespec-arm-resource-data/${aggregateDirectory}SUMMARY.md)`,
    ...(project.findingCount > 0 ? ["- [Original rule diagnostics](README.md)"] : []),
    "",
    "Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.",
    "",
    ...(categorized.error ? [`**Semantic assessment incomplete:** ${categorized.error}`, ""] : []),
    ...sections,
  ].join("\n");
}

export function createCategorizedSummary(manifest: Manifest, report: CategoryReport): string {
  if (manifest.analysis.ruleCode !== providerOrResourceRuleCode) {
    throw new Error("Operation categories require a provider-or-resource-operation report.");
  }
  const projects = new Map(manifest.projects.map((project) => [project.projectRoot, project]));
  const affected = report.projects.filter((project) => project.findings.length > 0);
  const all = affected.flatMap((project) => project.findings);
  const diagnosticFindings = all.filter((finding) => finding.origin === "rule-diagnostic");
  if (diagnosticFindings.length !== manifest.summary.findings) {
    throw new Error("Categorized diagnostic count does not match the original manifest.");
  }
  const audits = all.filter((finding) => finding.origin === "supplementary-audit");
  const auditIds = new Set(audits.map((finding) => finding.id));
  const checked = report.projects.filter((project) => project.semanticCheck === "succeeded");
  const failed = report.projects.filter((project) => project.semanticCheck === "failed");
  const totals = categoryCounts(all);
  return [
    "<!-- Generated by typespec-arm-resource-data: categorized operation report -->",
    "# Provider or resource operation: executive summary",
    "",
    `The draft rule reported **${manifest.summary.findings} diagnostics in ${manifest.summary.affected} ARM projects** ` +
      `at [source commit \`${manifest.sourceSha}\`](https://github.com/${manifest.repository}/tree/${manifest.sourceSha}).`,
    "",
    `A separate, conservative route/response audit identified **${auditIds.size} potential operations** ` +
      `with a wrong resource or operation category. These are not rule diagnostics.`,
    "",
    "## Category key and totals",
    "",
    "Each diagnostic has one category. Supplementary audit categories can overlap, so their counts do not add up to unique operations. Recommendations require human review.",
    "",
    "| Category | Meaning and suggested fix | Findings |",
    "| --- | --- | ---: |",
    `| Unregistered resource | A resource-operation decorator references an unregistered model, or a resource-shaped diagnostic returns an unregistered ARM resource model. Register it with an appropriate decorator or resource template; \`@Legacy.customAzureResource\` alone is not registration. | ${totals[0]} |`,
    `| No operation decorator | An undecorated diagnostic matches a registered resource's route. Add the appropriate resource operation decorator or template after confirming its semantics. | ${totals[1]} |`,
    `| Wrong resource | A separately audited operation is associated with a parent, but its route matches a different registered child. Consider associating it with that child instead. | ${totals[2]} |`,
    `| Wrong operation decorator | A separately audited operation's category conflicts with the registered resource route and HTTP verb; a GET collection must also return a resource list. Use the appropriate lifecycle or list decorator/template. | ${totals[3]} |`,
    `| Provider operation | An undecorated GET/POST at tenant or subscription provider scope has no matched resource and its successful responses are not resources or resource lists. If genuinely provider-scoped, add \`@providerOperation\`. | ${totals[4]} |`,
    `| Needs review | The available evidence does not support a specific category. Determine the intended resource or provider semantics before selecting a fix. | ${totals[5]} |`,
    "",
    "## Affected specs",
    "",
    "Links open findings grouped by category, with operation locations, evidence, and recommended fixes. The first count is the original rule diagnostics; the wrong-resource and wrong-decorator columns are additional potential findings.",
    "",
    "| Spec | Rule diagnostics | Unregistered resource | No operation decorator | Wrong resource | Wrong operation decorator | Provider operation | Needs review |",
    "| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |",
    ...affected.map((categorized) => {
      const project = projects.get(categorized.projectRoot);
      if (!project) throw new Error(`Unknown categorized project ${categorized.projectRoot}.`);
      return `| [\`${project.projectRoot}\`](${relativeProjectLink(project, manifest.reportDirectory)}) | ${project.findingCount} | ${categoryCounts(categorized.findings).join(" | ")} |`;
    }),
    "",
    "## Coverage and limitations",
    "",
    `- Original rule analysis: ${manifest.summary.attempted} attempted, ${manifest.summary.succeededWithFindings} with diagnostics, ${manifest.summary.clean} clean, ${manifest.summary.zeroResource} zero-resource, ${manifest.summary.skipped} client-only skipped, ${manifest.summary.failed} failed, ${manifest.summary.timedOut} timed out, and ${manifest.summary.blocked} blocked.`,
    `- Semantic follow-up: ${checked.length} targeted projects assessed; ${failed.length} failed or timed out. Other projects had no candidates under the conservative metadata prefilter.`,
    "- The supplemental audit is not exhaustive. It requires a route matching a registered model and excludes ambiguous matches; provider candidates require assessed successful HTTP responses.",
    "- Route similarities do not prove intent. A single operation can appear in both supplementary categories, and original diagnostics remain unchanged.",
    ...(failed.length > 0
      ? [
          "",
          "### Incomplete semantic follow-up",
          "",
          ...failed.map(
            (project) => `- \`${project.projectRoot}\`: ${project.error ?? "unknown error"}`,
          ),
        ]
      : []),
    "",
    "## Provenance",
    "",
    "- [Original full report](README.md), [original manifest](manifest.json), and [categorized machine-readable findings](categories.json).",
    `- Original manifest SHA-256: \`${report.originalManifestSha256}\`.`,
    `- Categorization tool source commit: \`${report.toolSourceCommit}\`; actual tool source SHA-256: \`${report.toolSourceHash}\`.`,
    `- Original rule behavior reference: \`${manifest.analysis.ruleSourceCommit}\`; the original package provenance and coverage are retained in the manifest.`,
    "",
  ].join("\n");
}
