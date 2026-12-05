import { describe, expect, it } from "vitest";
import { createProjectReadme, createReadme, createSummary } from "../src/aggregate.ts";
import {
  providerOrResourceRuleBehaviorCommit,
  providerOrResourceRuleCode,
  targetRuleCode,
  targetRuleDocumentationUrl,
  verifiedRuleBehaviorCommit,
  type AnalysisConfiguration,
  type Manifest,
  type ProjectResult,
  type TargetRuleDiagnostic,
} from "../src/types.ts";

const analysis: AnalysisConfiguration = {
  ruleCode: targetRuleCode,
  ruleSourceCommit: verifiedRuleBehaviorCommit,
  sourceCommitEvidence: "rule-baseline",
  operationCorrelationMode: "logical-name-and-path",
  linterConfiguration: "selected-rule-only",
  configuredRulesetValidation: "without-running-rules",
};

const finding: TargetRuleDiagnostic = {
  findingId: "NRNC-ABC123",
  code: targetRuleCode,
  severity: "warning",
  message:
    "Resources must have unique names. Resource name 'Widget' is used by both '/widgets/{one}' and '/gadgets/{two}'.",
  sourceFile: "specification/example/resource-manager/Microsoft.Example/main.tsp",
  line: 42,
  column: 5,
  sourceUrl:
    "https://github.com/Azure/azure-rest-api-specs/blob/abc/specification/example/resource-manager/Microsoft.Example/main.tsp#L42",
  projectRoot: "specification/example/resource-manager/Microsoft.Example/Example",
  entrypoint: "specification/example/resource-manager/Microsoft.Example/Example/main.tsp",
  service: "example",
  resourceName: "Widget",
  conflictingInstancePaths: ["/widgets/{one}", "/gadgets/{two}"],
  correlationState: "matched",
  correlatedResources: [
    {
      resourceKey: "microsoft.example/widgets|/widgets/{}",
      resourceType: "Microsoft.Example/widgets",
      resourceInstancePath: "/widgets/{one}",
      resourceName: "Widget",
      resourceDefinition:
        "https://github.com/Azure/azure-rest-api-specs/blob/abc/specification/example/resource-manager/Microsoft.Example/main.tsp#L10",
      authoredSource:
        "https://github.com/Azure/azure-rest-api-specs/blob/abc/specification/example/resource-manager/Microsoft.Example/main.tsp#L10",
      operations: [
        {
          operationKey: "get|/widgets/{}",
          operationName: "get",
          operationVerb: "get",
          operationPath: "/widgets/{one}",
          operationKind: "read",
          operationDefinition:
            "https://github.com/Azure/azure-rest-api-specs/blob/abc/specification/example/resource-manager/Microsoft.Example/main.tsp#L20",
          resourceKey: "microsoft.example/widgets|/widgets/{}",
          resourceType: "Microsoft.Example/widgets",
          resourceInstancePath: "/widgets/{one}",
          resourceName: "Widget",
        },
      ],
    },
  ],
  triggerOperation: {
    name: "get",
    verb: "get",
    kind: "read",
    definition:
      "https://github.com/Azure/azure-rest-api-specs/blob/abc/specification/example/resource-manager/Microsoft.Example/main.tsp#L20",
    templateName: "WidgetOps.Read",
    interfaceName: "Widgets",
  },
  recommendation: {
    kind: "add-template-resource-name",
    text: "Pass a distinct ResourceName through `WidgetOps.Read` for `get` and its sibling operations.",
    evidence: ["`get` is a `GET` read operation at [source](https://example.test)."],
  },
  suggestedFix:
    "Pass a distinct ResourceName through `WidgetOps.Read` for `get` and its sibling operations.",
};

function result(overrides: Partial<ProjectResult> = {}): ProjectResult {
  return {
    service: "example",
    projectRoot: "specification/example/resource-manager/Microsoft.Example/Example",
    entrypoint: "specification/example/resource-manager/Microsoft.Example/Example/main.tsp",
    classification: "main-bearing",
    status: "succeeded-findings",
    resourceCount: 2,
    operationCount: 2,
    diagnosticCount: 1,
    findingCount: 1,
    affectedLogicalNames: ["Widget"],
    correlatedResourceCount: 2,
    matchedDiagnosticCount: 1,
    partialDiagnosticCount: 0,
    unmatchedDiagnosticCount: 0,
    targetDiagnostics: [finding],
    reportDirectory: "Report_20261124_no-resource-name-conflict",
    sourceSha: "abc",
    sourceLockHash: "source-lock",
    reportLockHash: "report-lock",
    projectInputHash: "input",
    toolVersion: "1.5.0",
    toolSourceCommit: "tool",
    toolSourceHash: "tool-hash",
    compilerVersion: "1.18.0",
    armLibraryVersion: "0.74.0",
    rulesetVersion: "0.74.0",
    analysis,
    diagnostics: { errors: 0, warnings: 1, total: 1 },
    outputHashes: {
      resourcesCsv: "resources",
      operationsCsv: "operations",
      diagnosticsJson: "diagnostics",
      readmeMd: "readme",
      statusJson: "status",
    },
    ...overrides,
  };
}

function manifest(projects: ProjectResult[]): Manifest {
  return {
    schemaVersion: 8,
    repository: "Azure/azure-rest-api-specs",
    sourceSha: "abc",
    sourceTimestamp: "2026-11-24T00:00:00Z",
    generationTimestamp: "2026-11-24T01:00:00Z",
    reportId: "Report_20261124_no-resource-name-conflict",
    sourceLockHash: "source-lock",
    reportLockHash: "report-lock",
    customTool: {
      packageName: "@azure-tools/typespec-arm-resource-data-report",
      packageVersion: "1.5.0",
      referenceCommit: "reference",
      sourceCommit: "tool",
      sourceHash: "tool-hash",
    },
    nodeVersion: "v24.14.1",
    pnpmVersion: "12.6.0",
    compilerVersion: "1.18.0",
    armLibraryVersion: "0.74.0",
    rulesetVersion: "0.74.0",
    analysis,
    targetRule: {
      code: targetRuleCode,
      shortName: "no-resource-name-conflict",
      documentationUrl: targetRuleDocumentationUrl,
      severity: "warning",
      enabledByDefault: true,
      installedPackage: "@azure-tools/typespec-azure-resource-manager@0.74.0",
      verifiedBehaviorCommit: "verified",
    },
    reportDirectory: "Report_20261124_no-resource-name-conflict",
    inventory: {
      configuredTypeSpecProjects: projects.length,
      configuredArmProjects: projects.length,
      discoveredArmProjects: projects.length,
      missingFromReportInventory: [],
      reportOnlyProjects: [],
      explanation: "Inventories match.",
    },
    summary: createSummary(projects),
    aggregateOutputHashes: { readmeMd: "" },
    projects,
  };
}

describe("Markdown aggregation", () => {
  it("renders exactly one compact aggregate line per conflict with detail links", () => {
    const markdown = createReadme(manifest([result()]));
    const sections = [
      "## Source, rule, and tool metadata",
      "## Executive summary",
      "## Coverage",
      "## Affected specs",
      "## Unmatched or partially matched diagnostics",
      "## Failed and timed-out projects",
      "## Zero-resource projects",
      "## Skipped client-only projects",
      "## Machine-readable report",
      "## Reproduction",
      "## Limitations",
    ];
    for (let index = 1; index < sections.length; index++) {
      expect(markdown.indexOf(sections[index - 1])).toBeLessThan(markdown.indexOf(sections[index]));
    }
    expect(markdown.split("\n").filter((line) => line.includes("NRNC-ABC123"))).toHaveLength(1);
    expect(markdown).toContain("- `Widget` (NRNC-ABC123) — 1 resolved resources; [spec details]");
    expect(markdown).toContain(
      "../../../specification/example/resource-manager/Microsoft.Example/Example/Report_20261124_no-resource-name-conflict/README.md#nrnc-abc123",
    );
  });

  it("renders each resource path once and nests linked operations without operation paths", () => {
    const markdown = createProjectReadme(result());
    expect(markdown).toContain("### NRNC-ABC123");
    expect(markdown).toContain(
      "**Recommendation (add-template-resource-name):** Pass a distinct ResourceName",
    );
    expect(markdown).toContain("[`get`](https://github.com/");
    expect(markdown).toContain("— `GET` (read)");
    expect(markdown).toContain("  - Scope: custom scope");
    expect(markdown).toContain("  - Resource instance path: `/widgets/{one}`");
    expect(markdown.match(/\/widgets\/\{one\}/g)).toHaveLength(1);
    expect(markdown).not.toContain("GET /widgets/{one}");
    expect(markdown).toContain("  - Operations:\n    - [`get`]");
    expect(markdown.indexOf("Microsoft.Example/widgets")).toBeLessThan(
      markdown.indexOf("[`get`](https://github.com/"),
    );
  });

  it("keeps incomplete coverage categories separate from clean projects", () => {
    const projects = [
      result({
        status: "succeeded-clean",
        diagnosticCount: 0,
        findingCount: 0,
        affectedLogicalNames: [],
        correlatedResourceCount: 0,
        matchedDiagnosticCount: 0,
        targetDiagnostics: [],
      }),
      result({
        projectRoot: "failed",
        status: "failed-compilation",
        resourceCount: 0,
        operationCount: 0,
        diagnosticCount: 0,
        findingCount: 0,
        affectedLogicalNames: [],
        correlatedResourceCount: 0,
        matchedDiagnosticCount: 0,
        targetDiagnostics: [],
        outputHashes: { statusJson: "status", errorsMd: "errors" },
      }),
      result({
        projectRoot: "client-only",
        classification: "client-only",
        status: "skipped-client-only",
        resourceCount: 0,
        operationCount: 0,
        diagnosticCount: 0,
        findingCount: 0,
        affectedLogicalNames: [],
        correlatedResourceCount: 0,
        matchedDiagnosticCount: 0,
        targetDiagnostics: [],
        outputHashes: { statusJson: "status" },
      }),
    ];
    const summary = createSummary(projects);
    expect(summary).toMatchObject({
      discovered: 3,
      attempted: 2,
      succeeded: 1,
      clean: 1,
      failed: 1,
      skipped: 1,
    });
    expect(createReadme(manifest(projects))).toContain("Coverage is incomplete");
  });

  it("reports operation findings and local provenance even when the project failed", () => {
    const operationAnalysis: AnalysisConfiguration = {
      ...analysis,
      ruleCode: providerOrResourceRuleCode,
      ruleSourceCommit: providerOrResourceRuleBehaviorCommit,
      sourceCommitEvidence: "local-package-declared",
      operationCorrelationMode: "semantic-operation-identity",
    };
    const operationFinding: TargetRuleDiagnostic = {
      ...finding,
      findingId: "PORO-ABC123",
      code: providerOrResourceRuleCode,
      message:
        "This read operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.",
      resourceName: "",
      conflictingInstancePaths: [],
      correlationState: "unmatched",
      correlatedResources: [],
      triggerOperation: undefined,
      diagnosticVariant: "missing-resource",
      inferredOperationKind: "read",
      operation: {
        name: "getGenerateStatus",
        qualifiedName: "Microsoft.Advisor.Recommendations.getGenerateStatus",
        verb: "get",
        path: "/subscriptions/{subscriptionId}/providers/Microsoft.Advisor/generateRecommendations/{operationId}",
      },
      recommendation: {
        kind: "associate-resource-operation",
        text: "If genuinely provider-scoped, use `@providerOperation`; otherwise review resource registration. This has not been validated.",
        evidence: ["The operation shape is a heuristic."],
      },
    };
    const project = result({
      status: "failed-compilation",
      analysis: operationAnalysis,
      targetDiagnostics: [operationFinding],
      matchedDiagnosticCount: 0,
      unmatchedDiagnosticCount: 1,
      correlatedResourceCount: 0,
      affectedLogicalNames: [],
    });
    const operationManifest: Manifest = {
      ...manifest([project]),
      analysis: operationAnalysis,
      targetRule: {
        ...manifest([project]).targetRule,
        code: providerOrResourceRuleCode,
        shortName: "provider-or-resource-operation",
      },
      armLibraryProvenance: {
        kind: "local-package",
        packageVersion: "0.74.0",
        packageSha256: "b".repeat(64),
        sourceCommit: providerOrResourceRuleBehaviorCommit,
      },
    };
    const details = createProjectReadme(project);
    const summary = createReadme(operationManifest);

    expect(details).toContain(operationFinding.message);
    expect(details).toContain("GET /subscriptions/{subscriptionId}/providers/Microsoft.Advisor");
    expect(details).toContain("If genuinely provider-scoped");
    expect(details).toContain("has not been validated");
    expect(summary).toContain("1 affected projects");
    expect(summary).toContain("failed-compilation");
    expect(summary).toContain("#poro-abc123");
    expect(summary).toContain("Declared local tarball SHA-256");
    expect(summary).toContain("no published package URL");
    expect(summary).toContain(
      `https://github.com/Azure/typespec-azure/blob/${providerOrResourceRuleBehaviorCommit}/packages/typespec-azure-resource-manager/src/rules/provider-or-resource-operation.md`,
    );
    expect(summary).toContain("Coverage is incomplete");
  });
});
