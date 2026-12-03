import { describe, expect, it } from "vitest";
import { createProjectReadme, createReadme, createSummary } from "../src/aggregate.ts";
import {
  targetRuleCode,
  targetRuleDocumentationUrl,
  type Manifest,
  type ProjectResult,
  type TargetRuleDiagnostic,
} from "../src/types.ts";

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
  implementation: {
    implementationGroupId: "NRNC-GROUP-ABC123",
    groupingReason: "Shared interface.",
    changeSafety: "design-judgment",
    safetyRationale: "The interface is shared.",
    declarations: [],
    requiredConstructIds: ["legacy-resource-name-parameter"],
    expectedWireApiInvariants: ["Preserve every existing HTTP route and API version."],
    validationCommands: ["pnpm exec tsp compile main.tsp --no-emit"],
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
    toolVersion: "1.6.0",
    toolSourceCommit: "tool",
    compilerVersion: "1.18.0",
    armLibraryVersion: "0.74.0",
    rulesetVersion: "0.74.0",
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
      packageVersion: "1.6.0",
      referenceCommit: "reference",
      sourceCommit: "tool",
    },
    nodeVersion: "v24.14.1",
    pnpmVersion: "12.6.0",
    compilerVersion: "1.18.0",
    armLibraryVersion: "0.74.0",
    rulesetVersion: "0.74.0",
    remediationConstructs: [
      {
        id: "legacy-resource-name-parameter",
        available: true,
        packageName: "@azure-tools/typespec-azure-resource-manager",
        packageVersion: "0.74.0",
        sourcePath: "lib/legacy-types/operations.tsp",
        line: 19,
        signature: "interface LegacyOperations<... ResourceName ...>",
      },
    ],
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
    aggregateOutputHashes: { readmeMd: "", worklistJson: "" },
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
    expect(markdown).toContain("**Implementation group:** `NRNC-GROUP-ABC123`");
    expect(markdown).toContain("**Change safety:** `design-judgment`");
    expect(markdown).toContain("**Expected wire/API invariants:**");
    expect(markdown).toContain("**Targeted validation:**");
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
});
