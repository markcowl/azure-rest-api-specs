import { describe, expect, it } from "vitest";
import { createImplementationWorklist } from "../src/worklist.ts";
import type { ProjectResult, RemediationConstruct, TargetRuleDiagnostic } from "../src/types.ts";

const constructs: RemediationConstruct[] = [
  {
    id: "arm-operation-resource-name-argument",
    available: true,
    packageName: "@azure-tools/typespec-azure-resource-manager",
    packageVersion: "0.74.0",
    sourcePath: "lib/decorators.tsp",
    line: 164,
    signature: "extern dec armResourceRead(... resourceName?: valueof string)",
  },
];

function finding(id: string, projectRoot: string, group: string): TargetRuleDiagnostic {
  return {
    findingId: id,
    code: "rule",
    severity: "warning",
    message: "message",
    sourceFile: `${projectRoot}/main.tsp`,
    line: 1,
    column: 1,
    sourceUrl: `https://github.com/Azure/azure-rest-api-specs/blob/abc/${projectRoot}/main.tsp#L1`,
    projectRoot,
    entrypoint: `${projectRoot}/main.tsp`,
    service: "example",
    resourceName: "Widget",
    conflictingInstancePaths: ["/one", "/two"],
    correlationState: "matched",
    correlatedResources: [],
    recommendation: {
      kind: "override-operation-resource-name",
      text: "Override the logical resource name.",
      evidence: [],
    },
    implementation: {
      implementationGroupId: group,
      groupingReason: "Shared interface.",
      changeSafety: "mechanical",
      safetyRationale: "Known target and optional argument.",
      declarations: [],
      requiredConstructIds: ["arm-operation-resource-name-argument"],
      expectedWireApiInvariants: ["Preserve routes."],
      validationCommands: ["pnpm exec tsp compile main.tsp --no-emit"],
    },
    suggestedFix: "Override the logical resource name.",
  };
}

function project(projectRoot: string, findings: TargetRuleDiagnostic[]): ProjectResult {
  return {
    service: "example",
    projectRoot,
    entrypoint: `${projectRoot}/main.tsp`,
    classification: "main-bearing",
    status: "succeeded-findings",
    resourceCount: 2,
    operationCount: 2,
    diagnosticCount: findings.length,
    findingCount: findings.length,
    affectedLogicalNames: ["Widget"],
    correlatedResourceCount: 2,
    matchedDiagnosticCount: findings.length,
    partialDiagnosticCount: 0,
    unmatchedDiagnosticCount: 0,
    targetDiagnostics: findings,
    reportDirectory: "Report",
    sourceSha: "abc",
    sourceLockHash: "source",
    reportLockHash: "report",
    projectInputHash: "input",
    toolVersion: "1.6.0",
    toolSourceCommit: "tool",
    compilerVersion: "1.18.0",
    armLibraryVersion: "0.74.0",
    rulesetVersion: "0.74.0",
    diagnostics: { errors: 0, warnings: findings.length, total: findings.length },
    outputHashes: { statusJson: "" },
  };
}

describe("implementation worklist", () => {
  it("groups shared declarations and combines their projects into one PR plan", () => {
    const first = "specification/example/resource-manager/Microsoft.Example/One";
    const second = "specification/example/resource-manager/Microsoft.Example/Two";
    const worklist = createImplementationWorklist(
      [
        project(first, [finding("NRNC-ONE", first, "NRNC-GROUP-SHARED")]),
        project(second, [finding("NRNC-TWO", second, "NRNC-GROUP-SHARED")]),
      ],
      "abc",
      "Report",
      constructs,
    );

    expect(worklist.implementationGroups).toHaveLength(1);
    expect(worklist.implementationGroups[0].projectRoots).toEqual([first, second]);
    expect(worklist.implementationGroups[0].findings.every((item) => item.constructsVerified)).toBe(
      true,
    );
    expect(worklist.plannedPullRequests).toHaveLength(1);
    expect(worklist.plannedPullRequests[0].findingIds).toEqual(["NRNC-ONE", "NRNC-TWO"]);
  });
});
