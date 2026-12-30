import { describe, expect, it } from "vitest";
import {
  bicepParityExecutiveSummary,
  bicepParityFindingLines,
  correlateBicepParity,
  type BicepGap,
} from "../src/bicep-parity.ts";
import type { Manifest, OperationRow, TargetRuleDiagnostic } from "../src/types.ts";

const spec = "specification/contoso/resource-manager/Microsoft.Contoso/Contoso";
const root = "/subscriptions/{subscriptionId}/providers/Microsoft.Contoso/widgets/{widgetName}";

function gap(verb: string, path: string, reason = "registered-ancestor"): BicepGap {
  return {
    spec,
    issue: `${spec}|function.missing|x|Microsoft.Contoso/widgets/children|Bicep function`,
    verb,
    path,
    name: path.split("/").at(-1)!,
    source: `${spec}/main.tsp#L1`,
    cause: "",
    reason,
    expected: "",
    detail: "detail",
    armResource: "Widget",
  } as BicepGap;
}

function row(verb: string, path: string, kind = "action"): OperationRow {
  return {
    operationVerb: verb,
    operationPath: path,
    operationKind: kind,
    operationDefinition: "https://example/main.tsp#L1",
    resourceType: "Microsoft.Contoso/widgets",
    resourceInstancePath: root,
  } as OperationRow;
}

function finding(id: string, verb: string, path: string, segment: string): TargetRuleDiagnostic {
  return {
    findingId: id,
    projectRoot: spec,
    operation: { verb, path },
    actionResourceSegment: segment,
    sourceUrl: "https://example/main.tsp#L1",
  } as unknown as TargetRuleDiagnostic;
}

const reportedPath = `${root}/children/{childName}/start`;
const ruleOnlyPath = `${root}/others/{otherName}/stop`;
const manifest = {
  sourceSha: "a".repeat(40),
  projects: [
    {
      projectRoot: spec,
      status: "succeeded-findings",
      targetDiagnostics: [
        finding("F-1", "post", reportedPath, "children/{childName}"),
        finding("F-2", "post", ruleOnlyPath, "others/{otherName}"),
      ],
    },
  ],
} as unknown as Manifest;
const rows = [
  row("post", reportedPath),
  row("post", ruleOnlyPath),
  row("post", `${root}/access/default/invite`),
  row("post", `${root}/draft/undo`),
];

describe("correlateBicepParity", () => {
  const parity = correlateBicepParity(manifest, new Map([[spec, rows]]), {
    reportUrl: "https://github.com/o/r/blob/abc/Report/",
    reportDate: "2026-12-08",
    specsCommit: "b".repeat(40),
    bicepTypesCommit: "c".repeat(40),
    inputHashes: {},
    gaps: [
      gap("post", reportedPath.replace("{childName}", "{name}")),
      gap("post", `${root}/access/default/invite`),
      gap("post", `${root}/draft/undo`),
      gap("get", `${root}/operationResults/{operationId}`),
    ],
    folders: [{ folder: "contoso", projects: [{ dir: spec }], findings: [] }],
  });

  it("classifies candidates and rule-only findings", () => {
    const reasons: Record<string, string | undefined> = {};
    for (const candidate of parity.candidates) {
      reasons[candidate.path.split("/").at(-1) ?? ""] =
        candidate.reason ?? candidate.ownerAgreement;
    }
    expect(reasons).toEqual({
      start: "agrees",
      invite: "literal-singleton-segments",
      undo: "literal-segments-only",
      "{operationId}": "non-post-verb",
    });
    expect(parity.findings.find((item) => item.findingId === "F-2")?.reason).toBe(
      "no-bicep-finding",
    );
    expect(parity.summary).toMatchObject({ candidates: 4, reported: 1, ruleOnly: 1 });
  });

  it("renders summary statistics and per-finding details", () => {
    const summary = bicepParityExecutiveSummary(parity, manifest.sourceSha).join("\n");
    expect(summary).toContain("**1 (25%) are reported**");
    expect(summary).toContain("#bicep-not-reported-literal-singleton-segments");
    expect(bicepParityFindingLines(parity, "F-1").join("\n")).toContain("Matches the Bicep");
    expect(bicepParityFindingLines(parity, "F-2").join("\n")).toContain("No Bicep finding");
  });
});
