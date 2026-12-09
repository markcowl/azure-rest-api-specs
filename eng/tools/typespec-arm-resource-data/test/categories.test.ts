import { describe, expect, it } from "vitest";
import {
  classifyProject,
  createCategoryProjectReadme,
  needsSemanticCheck,
  parseCsv,
  type ResponseAssessment,
} from "../src/categories.ts";
import { getOperationKey, getResourceKey, toCsv } from "../src/report.ts";
import {
  providerOrResourceRuleCode,
  type OperationDiagnosticVariant,
  type OperationRow,
  type ProjectResult,
  type ResourceRow,
  type TargetRuleDiagnostic,
} from "../src/types.ts";

const root = "specification/example/resource-manager/Microsoft.Example/Example";
const provider = "/subscriptions/{subscriptionId}/providers/Microsoft.Example";
const parentPath = `${provider}/parents/{parentName}`;
const childPath = `${parentPath}/children/{childName}`;

function resource(name: string, type: string, path: string, definition = name): ResourceRow {
  return {
    resourceKey: getResourceKey(type, path),
    resourceType: type,
    resourceInstancePath: path,
    resourceName: name,
    resourceDefinition: `https://example.test/${definition}`,
    bicepResource: true,
    readOperation: "",
    createOrUpdateOperation: "",
    nameClash: false,
    nameClashAnalysis: "",
    duplicateResourceError: false,
    duplicateResourceErrorAnalysis: "",
  };
}

function diagnostic(
  name: string,
  variant: OperationDiagnosticVariant,
  path: string,
  verb = "get",
): TargetRuleDiagnostic {
  return {
    findingId: `PORO-${name}`,
    code: providerOrResourceRuleCode,
    severity: "warning",
    message: `Diagnostic for ${name}`,
    sourceFile: `${root}/main.tsp`,
    line: 1,
    column: 1,
    sourceUrl: `https://example.test/${name}`,
    projectRoot: root,
    entrypoint: `${root}/main.tsp`,
    service: "example",
    resourceName: "",
    conflictingInstancePaths: [],
    correlationState: "unmatched",
    correlatedResources: [],
    diagnosticVariant: variant,
    ...(variant === "unregistered-resource" ? { referencedModelName: "Unregistered" } : {}),
    operation: { name, qualifiedName: `Microsoft.Example.${name}`, verb, path },
    recommendation: { kind: "indeterminate", text: "", evidence: [] },
    suggestedFix: "",
  };
}

function project(findings: TargetRuleDiagnostic[]): ProjectResult {
  return {
    service: "example",
    projectRoot: root,
    entrypoint: `${root}/main.tsp`,
    classification: "main-bearing",
    status: "succeeded-findings",
    resourceCount: 2,
    operationCount: 1,
    diagnosticCount: findings.length,
    findingCount: findings.length,
    affectedLogicalNames: [],
    correlatedResourceCount: 0,
    matchedDiagnosticCount: 0,
    partialDiagnosticCount: 0,
    unmatchedDiagnosticCount: findings.length,
    targetDiagnostics: findings,
    reportDirectory: "Report_example",
    sourceSha: "abc",
    sourceLockHash: "source",
    reportLockHash: "lock",
    projectInputHash: "input",
    toolVersion: "1",
    toolSourceCommit: "tool",
    toolSourceHash: "tool-hash",
    compilerVersion: "1",
    armLibraryVersion: "1",
    rulesetVersion: "1",
    analysis: {
      ruleCode: providerOrResourceRuleCode,
      ruleSourceCommit: "rule",
      sourceCommitEvidence: "rule-baseline",
      operationCorrelationMode: "semantic-operation-identity",
      linterConfiguration: "selected-rule-only",
      configuredRulesetValidation: "without-running-rules",
    },
    diagnostics: { errors: 0, warnings: findings.length, total: findings.length },
    outputHashes: { statusJson: "" },
  };
}

describe("operation categories", () => {
  const parent = resource("Parent", "Microsoft.Example/parents", parentPath);
  const child = resource("Child", "Microsoft.Example/parents/children", childPath);
  const collectionPath = `${parentPath}/children`;
  const operation: OperationRow = {
    operationKey: getOperationKey("get", collectionPath),
    operationName: "listChildren",
    operationQualifiedName: "Microsoft.Example.listChildren",
    operationColumn: 4,
    operationVerb: "get",
    operationPath: collectionPath,
    operationKind: "action",
    operationDefinition: "https://example.test/listChildren",
    resourceKey: parent.resourceKey,
    resourceType: parent.resourceType,
    resourceInstancePath: parent.resourceInstancePath,
    resourceName: parent.resourceName,
  };

  it("groups rule findings and overlapping child-list audit findings without treating them as diagnostics", () => {
    const findings = [
      diagnostic("unregistered", "unregistered-resource", childPath),
      diagnostic("missingDecorator", "missing-resource", childPath),
      diagnostic("provider", "unclassified", `${provider}/validate`, "post"),
      diagnostic("unregisteredResponse", "missing-resource", `${provider}/ghosts/{id}`),
      diagnostic("returnsResource", "missing-resource", `${provider}/widgets/{id}`),
      diagnostic("returnsList", "unclassified", `${provider}/widgets`),
      diagnostic("unknownResponse", "unclassified", `${provider}/unknown`),
    ];
    const responses = new Map<string, ResponseAssessment>([
      ["Microsoft.Example.provider", { kind: "other", evidence: ["no resource response"] }],
      [
        "Microsoft.Example.unregisteredResponse",
        {
          kind: "resource",
          evidence: ["resource response"],
          resourceModels: [{ name: "Microsoft.Example.Ghost", registered: false, armBase: true }],
        },
      ],
      [
        "Microsoft.Example.returnsResource",
        {
          kind: "resource",
          evidence: ["registered resource response"],
          resourceModels: [{ name: "Microsoft.Example.Widget", registered: true, armBase: true }],
        },
      ],
      [
        "Microsoft.Example.returnsList",
        {
          kind: "resource-list",
          evidence: ["resource list response"],
          resourceModels: [{ name: "Microsoft.Example.Widget", registered: true, armBase: true }],
        },
      ],
      ["Microsoft.Example.unknownResponse", { kind: "unknown", evidence: ["unknown response"] }],
      [
        "Microsoft.Example.listChildren",
        { kind: "resource-list", evidence: ["child collection response"] },
      ],
    ]);
    const input = project(findings);
    expect(needsSemanticCheck(input, [parent, child], [operation])).toBe(true);
    const result = classifyProject(input, [parent, child], [operation], responses, "succeeded");
    const category = (id: string) => result.findings.find((finding) => finding.id === id)?.category;
    expect(category("PORO-unregistered")).toBe("unregistered-resource");
    expect(category("PORO-unregisteredResponse")).toBe("unregistered-resource");
    expect(category("PORO-missingDecorator")).toBe("no-operation-decorator");
    expect(
      result.findings.find((finding) => finding.id === "PORO-missingDecorator")?.recommendation,
    ).toContain("`@armResourceRead`");
    expect(category("PORO-provider")).toBe("provider-operation");
    for (const id of ["returnsResource", "returnsList", "unknownResponse"]) {
      expect(category(`PORO-${id}`)).toBe("needs-review");
    }
    const audits = result.findings.filter((finding) => finding.origin === "supplementary-audit");
    expect(audits.map((finding) => finding.category)).toEqual([
      "wrong-resource",
      "wrong-operation-decorator",
    ]);
    expect(audits[0].id).toBe(audits[1].id);
    expect(audits[1].recommendation).toContain("`@armResourceList`");
    const markdown = createCategoryProjectReadme(input, result);
    expect(markdown).toContain("## Wrong resource (1)");
    expect(markdown).toContain("## Wrong operation decorator (1)");
    expect(markdown).toContain("Supplementary potential finding; not emitted by the rule");
    expect(markdown).toContain("(README.md#poro-missingdecorator)");
  });

  it("does not claim ambiguous matches or non-resource GET actions are child lists", () => {
    const ambiguous = resource("OtherChild", child.resourceType, childPath);
    const input = project([diagnostic("ambiguous", "missing-resource", childPath)]);
    const result = classifyProject(
      input,
      [parent, child, ambiguous],
      [operation],
      new Map([["Microsoft.Example.listChildren", { kind: "other", evidence: [] }]]),
      "succeeded",
    );
    expect(result.findings).toHaveLength(1);
    expect(result.findings[0].category).toBe("needs-review");
  });

  it("handles quoted CSV data and rejects corrupt rows", () => {
    const text = toCsv(
      ["name", "detail"],
      [{ name: "child", detail: 'description with a comma, a "quote",\nand a newline' }],
    );
    expect(parseCsv(text)).toEqual([
      { name: "child", detail: 'description with a comma, a "quote",\nand a newline' },
    ]);
    expect(() => parseCsv('name,detail\none,"unterminated')).toThrow("Unterminated");
    expect(() => parseCsv("name,detail\none\n")).toThrow("wrong number");
  });

  it("links back to the aggregate summary for default and named report directories", () => {
    const input = project([diagnostic("missing", "missing-resource", childPath)]);
    const result = classifyProject(input, [child], [], new Map(), "succeeded");
    const prefix = "../../../../../../documentation/typespec-arm-resource-data/";
    expect(createCategoryProjectReadme(input, result)).toContain(
      `${prefix}Report_example/SUMMARY.md`,
    );
    input.reportDirectory = "resource-data";
    expect(createCategoryProjectReadme(input, result)).toContain(`${prefix}SUMMARY.md`);
  });
});
