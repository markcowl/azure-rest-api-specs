import { $linter, resolveArmResources } from "@azure-tools/typespec-azure-resource-manager";
import {
  compile,
  NodeHost,
  NoTarget,
  type Diagnostic,
  type Operation,
  type Program,
} from "@typespec/compiler";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { join, relative, resolve } from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { createProjectReadme } from "../src/aggregate.ts";
import { parseOperationDecoratorDiagnostic } from "../src/operation-decorator.ts";
import { collectRows, collectTargetDiagnostics, type ReportRows } from "../src/report.ts";
import {
  getRuleDefinition,
  modelAsResourceRuleBehaviorCommit,
  modelAsResourceRuleCode,
  useOperationDecoratorRuleBehaviorCommit,
  useOperationDecoratorRuleCode,
  type RuleCode,
  type ProjectInventory,
} from "../src/types.ts";
import { runWorker, type WorkerRequest } from "../src/worker.ts";

const genericDecorators = [
  "@extensionResourceOperation",
  "@legacyResourceOperation",
  "@builtInResourceOperation",
  "@legacyExtensionResourceOperation",
];
const resourceCases = [
  ["PUT", ["@armResourceCreateOrUpdate"], ["createOrUpdate"]],
  [
    "GET",
    ["@armResourceRead", "@armResourceList", "@armResourceAction"],
    ["read", "list", "action"],
  ],
  ["PATCH", ["@armResourceUpdate"], ["update"]],
  ["DELETE", ["@armResourceDelete"], ["delete"]],
  ["POST", ["@armResourceAction"], ["action"]],
  ["HEAD", ["@armResourceCheckExistence"], ["checkExistence"]],
] as const;
const missingProvider =
  "Provider operations must be decorated with @providerOperation or @armResourceCollectionAction.";
const invalidProvider = "Provider PUT operation must use GET or POST.";
const invalidType =
  'Resource HEAD operation decorator @legacyResourceOperation must use operationType "checkExistence".';
const missingResource =
  'Resource HEAD operation must be decorated with @armResourceCheckExistence or @extensionResourceOperation or @legacyResourceOperation or @builtInResourceOperation or @legacyExtensionResourceOperation. Generic ARM resource operation decorators must use operationType "checkExistence".';

describe("use-operation-decorator contract", () => {
  it.each(resourceCases)(
    "extracts the exact %s resource decorator alternatives",
    (verb, decorators, types) => {
      const requiredDecorators = [...decorators, ...genericDecorators];
      const message =
        `Resource ${verb} operation must be decorated with ${requiredDecorators.join(" or ")}. ` +
        `Generic ARM resource operation decorators must use operationType ${types.map((value) => `"${value}"`).join(" or ")}.`;
      expect(parseOperationDecoratorDiagnostic(message)).toEqual({
        variant: "missing-resource-decorator",
        inferredOperationScope: "resource",
        diagnosticVerb: verb,
        requiredDecorators,
        allowedOperationTypes: types,
      });
    },
  );

  it.each(genericDecorators)("extracts invalid generic operationType for %s", (decorator) => {
    expect(
      parseOperationDecoratorDiagnostic(
        `Resource GET operation decorator ${decorator} must use operationType "read" or "list" or "action".`,
      ),
    ).toEqual({
      variant: "invalid-operation-type",
      inferredOperationScope: "resource",
      diagnosticVerb: "GET",
      operationDecorator: decorator,
      allowedOperationTypes: ["read", "list", "action"],
    });
  });

  it("extracts both provider variants without inventing fields", () => {
    expect(parseOperationDecoratorDiagnostic(missingProvider)).toEqual({
      variant: "missing-provider-decorator",
      inferredOperationScope: "provider",
      requiredDecorators: ["@providerOperation", "@armResourceCollectionAction"],
    });
    expect(parseOperationDecoratorDiagnostic(invalidProvider)).toEqual({
      variant: "invalid-provider-verb",
      inferredOperationScope: "provider",
      diagnosticVerb: "PUT",
    });
  });

  it.each([
    "Unexpected future rule message.",
    'Resource GET operation decorator @legacyResourceOperation must use operationType "read".',
    'Resource HEAD operation decorator @armResourceRead must use operationType "checkExistence".',
    'Resource OPTIONS operation decorator @legacyResourceOperation must use operationType "action".',
    missingResource.replace("@armResourceCheckExistence", "@armResourceRead"),
    missingResource.replace('"checkExistence"', '"read"'),
    "Provider GET operation must use GET or POST.",
  ])("fails closed on unknown or inconsistent wording: %s", (message) => {
    expect(parseOperationDecoratorDiagnostic(message)).toEqual({ variant: "unexpected-message" });
  });
});

describe("operation decorator extraction and correlation", () => {
  const root = resolve(import.meta.dirname, "../../../..");
  const sourceSha = "a".repeat(40);
  let fixture: string;
  let project: ProjectInventory;
  let program: Program;
  let rows: ReportRows;
  let operation: Operation;

  beforeAll(async () => {
    fixture = await mkdtemp(join(import.meta.dirname, "operation-decorator-"));
    const projectRoot = relative(root, fixture).replaceAll("\\", "/");
    project = {
      service: "test",
      root: projectRoot,
      tspconfig: `${projectRoot}/tspconfig.yaml`,
      classification: "main-bearing",
      main: `${projectRoot}/main.tsp`,
      client: null,
    };
    await writeFile(join(fixture, "tspconfig.yaml"), "");
    await writeFile(
      join(fixture, "main.tsp"),
      `
import "@azure-tools/typespec-azure-resource-manager";
using TypeSpec.Http;
using Azure.ResourceManager;
@armProviderNamespace("Microsoft.Test") @service namespace Microsoft.Test;
model Widget is ProxyResource<{}> { ...ResourceNameParameter<Widget>; }
@armResourceOperations interface Widgets { read is ArmResourceRead<Widget>; }
`,
    );
    program = await compile(NodeHost, join(fixture, "main.tsp"), { noEmit: true, emit: [] });
    expect(program.diagnostics.filter((item) => item.severity === "error")).toEqual([]);
    operation = program
      .getGlobalNamespaceType()
      .namespaces.get("Microsoft")!
      .namespaces.get("Test")!
      .interfaces.get("Widgets")!
      .operations.get("read")!;
    rows = collectRows(program, resolveArmResources(program).resources ?? [], root, sourceSha);
  }, 90_000);

  afterAll(async () => {
    if (fixture) await rm(fixture, { recursive: true, force: true });
  });

  function collect(
    messages: string[],
    target: Diagnostic["target"] = operation,
    ruleCode: RuleCode = useOperationDecoratorRuleCode,
  ) {
    return collectTargetDiagnostics(
      messages.map((message): Diagnostic => ({
        code: ruleCode,
        severity: "warning",
        message,
        target,
      })),
      rows,
      project,
      root,
      sourceSha,
      ruleCode,
      program,
    );
  }

  it("retains every variant and duplicate on one authored operation with stable distinct IDs", () => {
    const messages = [
      missingResource,
      invalidType,
      missingProvider,
      invalidProvider,
      invalidProvider,
    ];
    const findings = collect(messages);
    expect(findings).toHaveLength(5);
    expect(new Set(findings.map((item) => item.findingId)).size).toBe(5);
    expect(new Set(findings.map((item) => item.column)).size).toBe(1);
    expect(
      findings.every((item) => item.operation?.qualifiedName === "Microsoft.Test.Widgets.read"),
    ).toBe(true);
    expect(findings.every((item) => item.correlationState === "matched")).toBe(true);
    expect(findings.every((item) => item.correlatedResources[0]?.resourceName === "Widget")).toBe(
      true,
    );
    expect(
      findings.every((item) => item.recommendation.text.includes("has not been validated")),
    ).toBe(true);
    expect(
      findings.every((item) =>
        item.recommendation.evidence.some((text) =>
          text.includes("classification requires review"),
        ),
      ),
    ).toBe(true);
    expect(collect([...messages].reverse()).map((item) => item.findingId)).toEqual(
      findings.map((item) => item.findingId),
    );
    expect(
      findings.find((item) => item.diagnosticVariant === "invalid-operation-type"),
    ).toMatchObject({
      diagnosticVerb: "HEAD",
      allowedOperationTypes: ["checkExistence"],
      operationDecorator: "@legacyResourceOperation",
      recommendation: { kind: "correct-generic-operation-type" },
    });
    expect(
      findings.find((item) => item.diagnosticVariant === "invalid-provider-verb")?.suggestedFix,
    ).toContain("do not change the HTTP verb");
  });

  it("never correlates a lookalike operation by name, location or HTTP route", () => {
    const [finding] = collect([invalidType], { ...operation });
    expect(finding.operation).toMatchObject({ name: "read", verb: "get" });
    expect(finding.correlationState).toBe("unmatched");
    expect(finding.correlatedResources).toEqual([]);
    expect(finding.correlationReason).toContain("route or name similarity was not used");
  });

  it("retains unknown messages as raw unmatched findings even with an exact resource association", () => {
    const message = "Future diagnostic wording.";
    const [finding] = collect([message]);
    expect(finding).toMatchObject({
      message,
      diagnosticVariant: "unexpected-message",
      correlationState: "unmatched",
      recommendation: { kind: "indeterminate" },
    });
    expect(finding.correlatedResources).toHaveLength(1);
    expect(finding.diagnosticVerb).toBeUndefined();
    expect(finding.allowedOperationTypes).toBeUndefined();
    expect(finding.correlationReason).toContain("raw evidence");
    expect(collect([invalidType], NoTarget)[0].operation).toBeUndefined();
  });

  it("correlates model-as-resource findings only to the same semantic operation", () => {
    const message =
      "This GET operation looks like a resource operation. Use @armResourceRead or the corresponding standard ARM resource operation template instead of an action or unregistered operation.";
    const [finding] = collect([message], operation, modelAsResourceRuleCode);
    expect(finding).toMatchObject({
      code: modelAsResourceRuleCode,
      message,
      diagnosticVariant: "model-as-resource",
      diagnosticVerb: "GET",
      recommendedDecorator: "@armResourceRead",
      correlationState: "matched",
      recommendation: { kind: "correct-resource-operation-decorator" },
    });
    expect(finding.operation).toMatchObject({ verb: "get" });
    expect(finding.correlatedResources).toHaveLength(1);
    expect(finding.recommendation.text).toContain("@armResourceRead");
    expect(finding.recommendation.text).toContain("has not been validated");
  });

  it("does not correlate model-as-resource findings from message text alone", () => {
    const [finding] = collect(
      ["Future model-as-resource wording."],
      operation,
      modelAsResourceRuleCode,
    );
    expect(finding).toMatchObject({
      diagnosticVariant: "unexpected-message",
      correlationState: "unmatched",
      recommendation: { kind: "indeterminate" },
    });
    expect(finding.correlatedResources).toHaveLength(1);
    expect(finding.correlationReason).toContain("pinned rule contract");
  });

  const installedRule = $linter.rules.find((rule) => rule.name === "use-operation-decorator");
  it.runIf($linter.rules.some((rule) => rule.name === "model-as-resource"))(
    "captures model-as-resource through the worker and keeps registered reads clean",
    async () => {
      const rule = getRuleDefinition("model-as-resource");
      const request: WorkerRequest = {
        repositoryRoot: root,
        project,
        sourceSha,
        sourceLockHash: "source-lock",
        reportLockHash: "report-lock",
        projectInputHash: "inputs",
        toolVersion: "1.7.0",
        toolSourceCommit: "tool",
        toolSourceHash: "tool-hash",
        compilerVersion: "installed",
        armLibraryVersion: "installed",
        rulesetVersion: "installed",
        analysis: {
          ruleCode: rule.code,
          ruleSourceCommit: modelAsResourceRuleBehaviorCommit,
          sourceCommitEvidence: "rule-baseline",
          operationCorrelationMode: rule.operationCorrelationMode,
          linterConfiguration: "selected-rule-only",
          configuredRulesetValidation: "without-running-rules",
        },
        reportDirectory: "model-as-resource-report",
      };
      const setup = await readFile(join(fixture, "main.tsp"), "utf8");
      await writeFile(
        join(fixture, "tspconfig.yaml"),
        `linter:\n  extends:\n    - "@azure-tools/typespec-azure-resource-manager/all"\n  disable:\n    "${modelAsResourceRuleCode}": "Test explicit selected-rule enable"\n`,
      );
      await writeFile(
        join(fixture, "main.tsp"),
        setup +
          `
interface Actions {
  @get
  @route("/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Test/widgets/{widgetName}/parts/{partName}")
  @armResourceAction(Widget)
  inspect(@path subscriptionId: string, @path resourceGroupName: string, @path widgetName: string, @path partName: string): Widget;
}
`,
      );
      try {
        const positive = await runWorker(request);
        expect(
          positive.status,
          positive.error
            ? await readFile(join(fixture, "model-as-resource-report", "errors.md"), "utf8")
            : undefined,
        ).toBe("succeeded-findings");
        expect(positive.targetDiagnostics).toHaveLength(1);
        expect(positive.targetDiagnostics[0]).toMatchObject({
          code: modelAsResourceRuleCode,
          diagnosticVariant: "model-as-resource",
          diagnosticVerb: "GET",
          recommendedDecorator: "@armResourceRead",
          operation: { name: "inspect", verb: "get" },
        });
        expect(positive.targetDiagnostics[0].findingId).toMatch(/^MAR-/);
        expect(createProjectReadme(positive)).toContain("@armResourceRead");
        await writeFile(join(fixture, "main.tsp"), setup);
        const negative = await runWorker(request);
        expect(negative.status).toBe("succeeded-clean");
        expect(negative.targetDiagnostics).toEqual([]);
      } finally {
        await writeFile(join(fixture, "main.tsp"), setup);
        await writeFile(join(fixture, "tspconfig.yaml"), "");
      }
    },
  );
  const currentContractAvailable =
    installedRule !== undefined &&
    "providerDecorator" in installedRule.messages &&
    "invalidOperationType" in installedRule.messages;

  it.runIf(currentContractAvailable)(
    "enables only the selected rule even when ARM all disables it, with positive and clean fixtures",
    async () => {
      const rule = getRuleDefinition("use-operation-decorator");
      const request: WorkerRequest = {
        repositoryRoot: root,
        project,
        sourceSha,
        sourceLockHash: "source-lock",
        reportLockHash: "report-lock",
        projectInputHash: "inputs",
        toolVersion: "1.7.0",
        toolSourceCommit: "tool",
        toolSourceHash: "tool-hash",
        compilerVersion: "installed",
        armLibraryVersion: "installed",
        rulesetVersion: "installed",
        analysis: {
          ruleCode: rule.code,
          ruleSourceCommit: useOperationDecoratorRuleBehaviorCommit,
          sourceCommitEvidence: "rule-baseline",
          operationCorrelationMode: rule.operationCorrelationMode,
          linterConfiguration: "selected-rule-only",
          configuredRulesetValidation: "without-running-rules",
        },
        reportDirectory: "operation-report",
      };
      await writeFile(
        join(fixture, "tspconfig.yaml"),
        `linter:\n  extends:\n    - "@azure-tools/typespec-azure-resource-manager/all"\n  disable:\n    "${useOperationDecoratorRuleCode}": "Test explicit selected-rule enable"\n`,
      );
      const setup = await readFile(join(fixture, "main.tsp"), "utf8");
      const positive = `
interface Operations { @put list is Azure.ResourceManager.Operations.list; }
@armResourceOperations interface HeadOperations {
  @head missing(): void;
  @Azure.ResourceManager.Private.legacyResourceOperation(Widget, "read")
  @head wrongType(...ResourceInstanceParameters<Widget>): ArmResourceExistsResponse;
}
@head @route("/standalone") op standalone(): void;
`;
      await writeFile(join(fixture, "main.tsp"), setup + positive);
      const result = await runWorker(request);
      expect(
        result.status,
        result.error
          ? await readFile(join(fixture, "operation-report", "errors.md"), "utf8")
          : undefined,
      ).toBe("succeeded-findings");
      expect(result.targetDiagnostics.map((item) => item.diagnosticVariant).sort()).toEqual([
        "invalid-operation-type",
        "invalid-provider-verb",
        "missing-provider-decorator",
        "missing-resource-decorator",
      ]);
      const provider = result.targetDiagnostics.filter((item) => item.operation?.name === "list");
      expect(provider).toHaveLength(2);
      expect(new Set(provider.map((item) => item.findingId)).size).toBe(2);
      expect(createProjectReadme(result)).toContain("**Operation:**");
      expect(createProjectReadme(result)).toContain("## Findings");

      await writeFile(
        join(fixture, "main.tsp"),
        setup +
          `
interface Operations {
  @armResourceCollectionAction list is Azure.ResourceManager.Operations.list;
}
@armResourceOperations interface HeadOperations {
  @armResourceCheckExistence(Widget)
  @head exists(...ResourceInstanceParameters<Widget>): ArmResourceExistsResponse;
}
`,
      );
      const clean = await runWorker(request);
      expect(
        clean.status,
        clean.error
          ? await readFile(join(fixture, "operation-report", "errors.md"), "utf8")
          : undefined,
      ).toBe("succeeded-clean");
      expect(clean.targetDiagnostics).toEqual([]);
    },
  );
});
