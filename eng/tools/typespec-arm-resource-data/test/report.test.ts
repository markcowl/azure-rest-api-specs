import {
  $linter,
  getArmResources,
  resolveArmResources,
  type ResolvedResource,
} from "@azure-tools/typespec-azure-resource-manager";
import {
  compile,
  NodeHost,
  NoTarget,
  type Diagnostic,
  type Operation,
  type Program,
} from "@typespec/compiler";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { join, relative, resolve } from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { assessResponse } from "../src/categories.ts";
import {
  applyDuplicateResourceErrorAnalysis,
  applyNameClashAnalysis,
  collectRows,
  collectTargetDiagnostics,
  getDuplicateResourceErrorGroups,
  getNameClashGroups,
  getOperationKey,
  getResourceKey,
  normalizeArmPath,
  operationsCsv,
  resourcesCsv,
  toCsv,
  type ReportRows,
} from "../src/report.ts";
import {
  actionAttachmentRuleCode,
  providerOrResourceRuleCode,
  type ProjectInventory,
  type ResourceRow,
  type TargetRuleDiagnostic,
} from "../src/types.ts";

describe("report canonicalization", () => {
  it("normalizes literal ARM segments and parameter names", () => {
    expect(
      normalizeArmPath(
        "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Example/widgets/{widgetName}",
      ),
    ).toBe("/subscriptions/{}/resourcegroups/{}/providers/microsoft.example/widgets/{}");
    expect(
      getResourceKey(
        "Microsoft.Example/Widgets",
        "/subscriptions/{sub}/providers/Microsoft.Example/widgets/{name}",
      ),
    ).toBe("microsoft.example/widgets|/subscriptions/{}/providers/microsoft.example/widgets/{}");
    expect(getOperationKey("GET", "/subscriptions/{subscriptionId}/widgets/{name}")).toBe(
      "get|/subscriptions/{}/widgets/{}",
    );
  });

  describe("provider or resource operation findings", () => {
    const root = resolve(import.meta.dirname, "../../../..");
    const sourceSha = "a".repeat(40);
    const operationRuleAvailable = $linter.rules.some(
      (rule) => rule.name === "provider-or-resource-operation",
    );
    let fixture: string;
    let project: ProjectInventory;
    let program: Program;
    let rows: ReportRows;
    let raw: Diagnostic[];
    let findings: TargetRuleDiagnostic[];

    beforeAll(async () => {
      fixture = await mkdtemp(join(import.meta.dirname, "operation-findings-"));
      const projectRoot = relative(root, fixture).replaceAll("\\", "/");
      project = {
        service: "test",
        root: projectRoot,
        tspconfig: `${projectRoot}/tspconfig.yaml`,
        classification: "main-bearing",
        main: `${projectRoot}/main.tsp`,
        client: null,
      };
      await writeFile(
        join(fixture, "main.tsp"),
        `
  import "@azure-tools/typespec-azure-resource-manager";
  using TypeSpec.Http;
  using Azure.ResourceManager;
  @armProviderNamespace("Microsoft.Test") namespace Microsoft.Test;
  model Widget is ProxyResource<{}> { ...ResourceNameParameter<Widget>; }
  @Legacy.customAzureResource model Custom {}
  @armResourceOperations interface Widgets {
    ${operationRuleAvailable ? "@providerOperation" : ""} mixed is ArmResourceRead<Widget>;
  }
  interface Others {
    @armResourceRead(Custom) @get @route("/information") bad(): void;
  }
  model UnregisteredArmResource extends Azure.ResourceManager.Foundations.Resource {}
  model ProviderInfo { message: string; }
  @get @route("/response-resource") op responseResource(): Widget;
  @get @route("/response-list") op responseList(): Widget[];
  @get @route("/response-unregistered") op responseUnregistered(): UnregisteredArmResource;
  @get @route("/response-info") op responseInfo(): ProviderInfo;
  @get @route("/response-unknown") op responseUnknown(): unknown;
  @get @route("/response-void") op responseVoid(): void;
  @post @route("/subscriptions/{subscriptionId}/providers/Microsoft.Test/widgets/{widgetName}/tasks/{taskName}/run") op nestedAction(@path subscriptionId: string, @path widgetName: string, @path taskName: string): void;
  @get @route("/subscriptions/{subscriptionId}/providers/Microsoft.Test/tasks/{id}") op first(@path subscriptionId: string, @path id: string): void; @get @route("/subscriptions/{subscriptionId}/providers/Microsoft.Test/reports/{id}") op second(@path subscriptionId: string, @path id: string): void;
  @get @route("/subscriptions/{subscriptionId}/providers/Microsoft.Test/ghosts") op possibleList(@path subscriptionId: string): void;
  `,
      );
      program = await compile(NodeHost, join(fixture, "main.tsp"), {
        noEmit: true,
        emit: [],
        ...(operationRuleAvailable
          ? { linterRuleSet: { enable: { [providerOrResourceRuleCode]: true } } }
          : {}),
      });
      expect(
        program.diagnostics
          .filter((diagnostic) => diagnostic.severity === "error")
          .map((diagnostic) => `${diagnostic.code}: ${diagnostic.message}`),
      ).toEqual([]);
      if (operationRuleAvailable) {
        raw = program.diagnostics.filter(
          (diagnostic) => diagnostic.code === providerOrResourceRuleCode,
        );
      } else {
        const namespace = program
          .getGlobalNamespaceType()
          .namespaces.get("Microsoft")
          ?.namespaces.get("Test");
        const operation = (name: string, interfaceName?: string): Operation => {
          const value = interfaceName
            ? namespace?.interfaces.get(interfaceName)?.operations.get(name)
            : namespace?.operations.get(name);
          if (!value) throw new Error(`Missing fixture operation ${name}.`);
          return value;
        };
        raw = [
          {
            code: providerOrResourceRuleCode,
            severity: "warning",
            message:
              "This operation is registered as both a provider operation and a resource operation. Remove @providerOperation or the resource operation registration.",
            target: operation("mixed", "Widgets"),
          },
          {
            code: providerOrResourceRuleCode,
            severity: "warning",
            message:
              'The resource "Custom" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.',
            target: operation("bad", "Others"),
          },
          ...["first", "second"].map((name): Diagnostic => ({
            code: providerOrResourceRuleCode,
            severity: "warning",
            message:
              "This read operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.",
            target: operation(name),
          })),
          {
            code: providerOrResourceRuleCode,
            severity: "warning",
            message:
              "This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.",
            target: operation("possibleList"),
          },
        ];
      }
      rows = collectRows(program, resolveArmResources(program).resources ?? [], root, sourceSha);
      findings = collectTargetDiagnostics(
        raw,
        rows,
        project,
        root,
        sourceSha,
        providerOrResourceRuleCode,
        program,
      );
    }, 90_000);

    afterAll(async () => {
      if (fixture) await rm(fixture, { recursive: true, force: true });
    });

    it("preserves same-line operations with semantic HTTP metadata and stable distinct IDs", () => {
      const sameLine = findings.filter((finding) =>
        ["first", "second"].includes(finding.operation?.name ?? ""),
      );
      expect(sameLine).toHaveLength(2);
      expect(sameLine[0].line).toBe(sameLine[1].line);
      expect(new Set(sameLine.map((finding) => finding.column)).size).toBe(2);
      expect(new Set(sameLine.map((finding) => finding.findingId)).size).toBe(2);
      for (const finding of sameLine) {
        expect(finding.operation).toMatchObject({
          verb: "get",
          path: `/subscriptions/{subscriptionId}/providers/Microsoft.Test/${finding.operation?.name === "first" ? "tasks" : "reports"}/{id}`,
        });
        expect(finding.sourceUrl).toContain(
          `/blob/${sourceSha}/${project.root}/main.tsp#L${finding.line}`,
        );
        expect(finding.correlationState).toBe("unmatched");
        expect(finding.recommendation.text).toContain("`@armResourceRead`");
        expect(finding.recommendation.text).toContain("Only if it is genuinely provider-scoped");
        expect(finding.recommendation.text).toContain("has not been validated");
      }
      const reversed = collectTargetDiagnostics(
        [...raw].reverse(),
        rows,
        project,
        root,
        sourceSha,
        providerOrResourceRuleCode,
        program,
      );
      expect(reversed.map((finding) => finding.findingId)).toEqual(
        findings.map((finding) => finding.findingId),
      );
    });

    it("correlates only the identical semantic operation and makes conditional recommendations", () => {
      const mixed = findings.find((finding) => finding.operation?.name === "mixed")!;
      expect(mixed).toMatchObject({
        diagnosticVariant: "mixed-registration",
        correlationState: "matched",
        recommendation: { kind: "resolve-mixed-registration" },
      });
      expect(mixed.correlatedResources.some((resource) => resource.resourceName === "Widget")).toBe(
        true,
      );

      const unregistered = findings.find((finding) => finding.operation?.name === "bad")!;
      expect(unregistered).toMatchObject({
        diagnosticVariant: "unregistered-resource",
        referencedModelName: "Custom",
        recommendation: { kind: "register-resource-model" },
      });
      expect(unregistered.recommendation.text).toContain("exact referenced model `Custom`");
      expect(unregistered.recommendation.text).toContain("`ProxyResource`");
      expect(unregistered.recommendation.text).toContain("alone does not register");

      const possibleList = findings.find((finding) => finding.operation?.name === "possibleList")!;
      expect(possibleList.diagnosticVariant).toBe("unclassified");
      expect(possibleList.recommendation.text).toContain("only for a genuine provider operation");
      expect(possibleList.recommendation.text).toContain("If it belongs to a resource");
      expect(possibleList.recommendation.text).toContain("`@armResourceList`");

      const mixedRaw = raw.find(
        (diagnostic) =>
          diagnostic.target !== NoTarget &&
          "kind" in diagnostic.target &&
          diagnostic.target.kind === "Operation" &&
          diagnostic.target.name === "mixed",
      )!;
      const lookalike = {
        ...mixedRaw,
        target: { ...(mixedRaw.target as Operation) } as Operation,
      };
      const [notMatched] = collectTargetDiagnostics(
        [lookalike],
        rows,
        project,
        root,
        sourceSha,
        providerOrResourceRuleCode,
        program,
      );
      expect(notMatched.correlationState).toBe("unmatched");
      expect(notMatched.correlatedResources).toEqual([]);
    });

    it("retains action attachment diagnostics with the terminal child resource recommendation", () => {
      const namespace = program
        .getGlobalNamespaceType()
        .namespaces.get("Microsoft")
        ?.namespaces.get("Test");
      const action = namespace?.operations.get("nestedAction");
      if (!action) throw new Error("Missing fixture operation nestedAction.");
      const [finding] = collectTargetDiagnostics(
        [
          {
            code: actionAttachmentRuleCode,
            severity: "warning",
            message:
              "The action should be attached to the appropriate resource. The operation path contains the resource segment 'tasks/{taskName}' beyond the instance path of resource 'Widget'. Correct the path, or attach the action operation to the appropriate resource, creating intermediate resources if necessary.",
            target: action,
          },
        ],
        rows,
        project,
        root,
        sourceSha,
        actionAttachmentRuleCode,
        program,
      );
      expect(finding).toMatchObject({
        diagnosticVariant: "ancestor-resource-action",
        operation: {
          name: "nestedAction",
          verb: "post",
          path: "/subscriptions/{subscriptionId}/providers/Microsoft.Test/widgets/{widgetName}/tasks/{taskName}/run",
        },
        correlationState: "unmatched",
        recommendation: { kind: "reattach-resource-action" },
      });
      expect(finding.findingId).toMatch(/^ARAA-/);
      expect(finding.sourceUrl).toContain(
        `/blob/${sourceSha}/${project.root}/main.tsp#L${finding.line}`,
      );
      expect(finding.recommendation.text).toContain("last child type/{name} segment");
      expect(finding.recommendation.text).toContain("`tasks/{taskName}`");
      expect(finding.recommendation.text).toContain("register intermediate resources");
      expect(finding.recommendation.text).toContain("has not been validated");
    });

    it("retains unexpected messages, repeated diagnostics, and unavailable semantic targets", () => {
      const diagnostic = {
        ...raw[0],
        message: "Unexpected future rule message.",
      };
      const captured = collectTargetDiagnostics(
        [diagnostic, diagnostic, { ...diagnostic, target: NoTarget }],
        rows,
        project,
        root,
        sourceSha,
        providerOrResourceRuleCode,
        program,
      );
      expect(captured).toHaveLength(3);
      expect(new Set(captured.map((finding) => finding.findingId)).size).toBe(3);
      expect(captured.every((finding) => finding.message === diagnostic.message)).toBe(true);
      expect(captured.every((finding) => finding.diagnosticVariant === "unexpected-message")).toBe(
        true,
      );
      expect(captured.every((finding) => finding.recommendation.kind === "indeterminate")).toBe(
        true,
      );
      expect(
        captured.some((finding) =>
          finding.correlationReason?.includes("not an available semantic Operation"),
        ),
      ).toBe(true);
    });

    it("distinguishes resource and resource-list responses from provider and unknown responses", () => {
      const namespace = program
        .getGlobalNamespaceType()
        .namespaces.get("Microsoft")
        ?.namespaces.get("Test");
      const registered = new Set(getArmResources(program).map((resource) => resource.typespecType));
      const response = (name: string) => {
        const operation = namespace?.operations.get(name);
        if (!operation) throw new Error(`Missing fixture operation ${name}.`);
        return assessResponse(program, operation, registered);
      };
      expect(response("responseResource")).toMatchObject({
        kind: "resource",
        resourceModels: [{ name: "Microsoft.Test.Widget", registered: true }],
      });
      expect(response("responseList")).toMatchObject({
        kind: "resource-list",
        resourceModels: [{ name: "Microsoft.Test.Widget", registered: true }],
      });
      expect(response("responseUnregistered")).toMatchObject({
        kind: "resource",
        resourceModels: [
          { name: "Microsoft.Test.UnregisteredArmResource", registered: false, armBase: true },
        ],
      });
      expect(response("responseInfo").kind).toBe("other");
      expect(response("responseVoid").kind).toBe("other");
      expect(response("responseUnknown").kind).toBe("unknown");
    });
  });

  it("quotes CSV fields using RFC-compatible escaping", () => {
    expect(toCsv(["value"], [{ value: 'one,"two"\nthree' }])).toBe('value\n"one,""two""\nthree"\n');
  });

  it("separates case-only duplicates from genuine name clashes", () => {
    const row = (resourceKey: string): ResourceRow => ({
      resourceKey,
      resourceType: "Microsoft.Example/widgets",
      resourceInstancePath: "/widgets/{name}",
      resourceName: "Widget",
      resourceDefinition: "",
      bicepResource: false,
      readOperation: "",
      createOrUpdateOperation: "",
      nameClash: false,
      nameClashAnalysis: "",
      duplicateResourceError: false,
      duplicateResourceErrorAnalysis: "",
    });

    const caseOnly = [
      row("MICROSOFT.EXAMPLE/WIDGETS|/WIDGETS/{}"),
      row("microsoft.example/widgets|/widgets/{}"),
    ];
    applyNameClashAnalysis(caseOnly);
    expect(caseOnly.every((item) => item.nameClashAnalysis.startsWith("case-only"))).toBe(true);

    const genuine = [
      row("microsoft.example/widgets|/widgets/{}"),
      row("microsoft.other/widgets|/widgets/{}"),
    ];
    applyNameClashAnalysis(genuine);
    expect(genuine.every((item) => item.nameClashAnalysis.startsWith("genuine"))).toBe(true);
  });

  it("builds deterministic name clash groups with prioritized links and missing links", () => {
    const row = (
      resourceKey: string,
      resourceType: string,
      resourceInstancePath: string,
      resourceDefinition: string,
      readOperation: string,
      createOrUpdateOperation: string,
    ): ResourceRow => ({
      resourceKey,
      resourceType,
      resourceInstancePath,
      resourceName: "Widget",
      resourceDefinition,
      bicepResource: false,
      readOperation,
      createOrUpdateOperation,
      nameClash: true,
      nameClashAnalysis: "genuine",
      duplicateResourceError: false,
      duplicateResourceErrorAnalysis: "",
    });
    const rows = [
      row(
        "microsoft.z/z|/z/{}",
        "Microsoft.Z/z",
        "/z/{name}",
        "",
        "",
        "https://example.test/create",
      ),
      row(
        "microsoft.a/a|/a/{}",
        "Microsoft.A/a",
        "/a/{name}",
        "https://example.test/definition",
        "https://example.test/read",
        "https://example.test/create-ignored",
      ),
      row(
        "microsoft.b/b|/b/{}",
        "Microsoft.B/b",
        "/b/{name}",
        "",
        "https://example.test/read-first;https://example.test/read-second",
        "https://example.test/create-ignored",
      ),
      row("microsoft.c/c|/c/{}", "Microsoft.C/c", "/c/{name}", "", "", ""),
    ];

    expect(getNameClashGroups(rows)).toEqual([
      {
        resourceName: "Widget",
        classification: "genuine",
        resources: [
          {
            resourceType: "Microsoft.A/a",
            resourceInstancePath: "/a/{name}",
            sourceUrl: "https://example.test/definition",
          },
          {
            resourceType: "Microsoft.B/b",
            resourceInstancePath: "/b/{name}",
            sourceUrl: "https://example.test/read-first",
          },
          {
            resourceType: "Microsoft.C/c",
            resourceInstancePath: "/c/{name}",
            sourceUrl: "",
          },
          {
            resourceType: "Microsoft.Z/z",
            resourceInstancePath: "/z/{name}",
            sourceUrl: "https://example.test/create",
          },
        ],
      },
    ]);
  });

  it("classifies lowercased resource keys as a case-only name clash group", () => {
    const rows = [
      "MICROSOFT.EXAMPLE/WIDGETS|/WIDGETS/{}",
      "microsoft.example/widgets|/widgets/{}",
    ].map((resourceKey, index): ResourceRow => ({
      resourceKey,
      resourceType: index === 0 ? "MICROSOFT.EXAMPLE/WIDGETS" : "microsoft.example/widgets",
      resourceInstancePath: index === 0 ? "/WIDGETS/{Name}" : "/widgets/{name}",
      resourceName: "Widget",
      resourceDefinition: `https://example.test/${index}`,
      bicepResource: false,
      readOperation: "",
      createOrUpdateOperation: "",
      nameClash: true,
      nameClashAnalysis: "case-only",
      duplicateResourceError: false,
      duplicateResourceErrorAnalysis: "",
    }));

    expect(getNameClashGroups(rows)[0].classification).toBe("case-only");
    expect(getNameClashGroups(rows)[0].resources).toHaveLength(2);
  });

  it("orders name clash groups by exact resource name", () => {
    const rows = ["Zulu", "Alpha"].flatMap((resourceName) =>
      ["one", "two"].map((suffix): ResourceRow => ({
        resourceKey: `microsoft.example/${suffix}|/${suffix}/{}`,
        resourceType: `Microsoft.Example/${suffix}`,
        resourceInstancePath: `/${suffix}/{name}`,
        resourceName,
        resourceDefinition: `https://example.test/${resourceName}/${suffix}`,
        bicepResource: false,
        readOperation: "",
        createOrUpdateOperation: "",
        nameClash: true,
        nameClashAnalysis: "genuine",
        duplicateResourceError: false,
        duplicateResourceErrorAnalysis: "",
      })),
    );

    expect(getNameClashGroups(rows).map((group) => group.resourceName)).toEqual(["Alpha", "Zulu"]);
  });

  it("groups duplicate resource errors by normalized instance path", () => {
    const row = (resourceName: string, resourceInstancePath: string): ResourceRow => ({
      resourceKey: `${resourceName}|${resourceInstancePath}`,
      resourceType: "Microsoft.Example/widgets",
      resourceInstancePath,
      resourceName,
      resourceDefinition: "",
      bicepResource: false,
      readOperation: "",
      createOrUpdateOperation: "",
      nameClash: false,
      nameClashAnalysis: "",
      duplicateResourceError: false,
      duplicateResourceErrorAnalysis: "",
    });
    const rows = [
      row(
        "ZuluWidget",
        "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Example/widgets/{widgetName}",
      ),
      row(
        "AlphaWidget",
        "/SUBSCRIPTIONS/{sub}/RESOURCEGROUPS/{group}/PROVIDERS/microsoft.example/WIDGETS/{name}",
      ),
      row("SameName", "/providers/Microsoft.Example/same/{first}"),
      row("SameName", "/PROVIDERS/microsoft.example/SAME/{second}"),
    ];

    applyDuplicateResourceErrorAnalysis(rows);

    expect(rows.slice(0, 2).every((item) => item.duplicateResourceError)).toBe(true);
    expect(rows[0].duplicateResourceErrorAnalysis).toBe(
      "duplicate ARM resource instance path: /subscriptions/{}/resourcegroups/{}/providers/microsoft.example/widgets/{}; resource names: AlphaWidget; ZuluWidget",
    );
    expect(rows[1].duplicateResourceErrorAnalysis).toBe(rows[0].duplicateResourceErrorAnalysis);
    expect(rows.slice(2).every((item) => !item.duplicateResourceError)).toBe(true);
    expect(rows.slice(2).every((item) => item.duplicateResourceErrorAnalysis === "")).toBe(true);
  });

  it("produces deterministic duplicate resource analysis regardless of input order", () => {
    const rows = ["Beta", "Alpha"].map((resourceName): ResourceRow => ({
      resourceKey: resourceName,
      resourceType: "Microsoft.Example/widgets",
      resourceInstancePath:
        resourceName === "Alpha"
          ? "/providers/Microsoft.Example/widgets/{widgetName}"
          : "/PROVIDERS/microsoft.example/WIDGETS/{name}",
      resourceName,
      resourceDefinition: "",
      bicepResource: false,
      readOperation: "",
      createOrUpdateOperation: "",
      nameClash: false,
      nameClashAnalysis: "",
      duplicateResourceError: false,
      duplicateResourceErrorAnalysis: "",
    }));
    const reversed = structuredClone(rows).reverse();

    applyDuplicateResourceErrorAnalysis(rows);
    applyDuplicateResourceErrorAnalysis(reversed);

    expect(rows.map((row) => row.duplicateResourceErrorAnalysis).sort()).toEqual(
      reversed.map((row) => row.duplicateResourceErrorAnalysis).sort(),
    );
  });

  it("builds ordered duplicate groups with definition and operation fallback links", () => {
    const row = (
      resourceName: string,
      resourceType: string,
      resourceDefinition: string,
      readOperation: string,
      createOrUpdateOperation = "",
    ): ResourceRow => ({
      resourceKey: resourceName,
      resourceType,
      resourceInstancePath: "/PROVIDERS/Microsoft.Example/widgets/{name}",
      resourceName,
      resourceDefinition,
      bicepResource: false,
      readOperation,
      createOrUpdateOperation,
      nameClash: false,
      nameClashAnalysis: "",
      duplicateResourceError: true,
      duplicateResourceErrorAnalysis: "duplicate",
    });
    const rows = [
      row("Zulu", "Microsoft.Example/zulus", "", "", "https://example.test/zulu-create"),
      row(
        "Alpha",
        "Microsoft.Example/alphas",
        "https://example.test/alpha-definition",
        "https://example.test/alpha-read",
      ),
      row("Beta", "Microsoft.Example/betas", "", "https://example.test/beta-read"),
    ];

    expect(getDuplicateResourceErrorGroups(rows)).toEqual([
      {
        normalizedInstancePath: "/providers/microsoft.example/widgets/{}",
        resources: [
          {
            resourceName: "Alpha",
            resourceType: "Microsoft.Example/alphas",
            sourceUrl: "https://example.test/alpha-definition",
          },
          {
            resourceName: "Beta",
            resourceType: "Microsoft.Example/betas",
            sourceUrl: "https://example.test/beta-read",
          },
          {
            resourceName: "Zulu",
            resourceType: "Microsoft.Example/zulus",
            sourceUrl: "https://example.test/zulu-create",
          },
        ],
      },
    ]);
  });

  it("sorts resource and operation output deterministically", () => {
    const resource = (
      resourceName: string,
      resourceType: string,
      operationName: string,
      verb: string,
    ) =>
      ({
        resourceName,
        resourceType: { provider: "Microsoft.Example", types: [resourceType] },
        resourceInstancePath: `/widgets/{${resourceName}}`,
        operations: {
          lifecycle: {
            read: [
              {
                name: operationName,
                path: `/widgets/{${resourceName}}`,
                httpOperation: { verb },
              },
            ],
          },
          lists: [],
          actions: [],
        },
        associatedOperations: [],
      }) as unknown as ResolvedResource;
    const rows = collectRows(
      {} as Program,
      [
        resource("Zulu", "zulus", "readZulu", "get"),
        resource("Alpha", "alphas", "readAlpha", "get"),
      ],
      "C:\\repo",
      "abc",
    );

    expect(rows.resources.map((row) => row.resourceName)).toEqual(["Alpha", "Zulu"]);
    expect(rows.operations.map((row) => row.operationName)).toEqual(["readAlpha", "readZulu"]);
    expect(resourcesCsv(rows.resources).split("\n").slice(1, 3)).toEqual([
      "microsoft.example/alphas|/widgets/{},Microsoft.Example/alphas,/widgets/{Alpha},Alpha,,false,,,false,,true,duplicate ARM resource instance path: /widgets/{}; resource names: Alpha; Zulu",
      "microsoft.example/zulus|/widgets/{},Microsoft.Example/zulus,/widgets/{Zulu},Zulu,,false,,,false,,true,duplicate ARM resource instance path: /widgets/{}; resource names: Alpha; Zulu",
    ]);
    expect(operationsCsv(rows.operations).split("\n").slice(1, 3)).toEqual([
      "get|/widgets/{},readAlpha,get,/widgets/{Alpha},read,,microsoft.example/alphas|/widgets/{},Microsoft.Example/alphas,/widgets/{Alpha},Alpha",
      "get|/widgets/{},readZulu,get,/widgets/{Zulu},read,,microsoft.example/zulus|/widgets/{},Microsoft.Example/zulus,/widgets/{Zulu},Zulu",
    ]);
  });
});
