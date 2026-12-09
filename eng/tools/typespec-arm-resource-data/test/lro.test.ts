import { getArmResources, resolveArmResources } from "@azure-tools/typespec-azure-resource-manager";
import { compile, NodeHost, NoTarget } from "@typespec/compiler";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { join, relative, resolve } from "node:path";
import { expect, it } from "vitest";
import { collectRows, collectTargetDiagnostics } from "../src/report.ts";
import { lroRuleCode, type ProjectInventory } from "../src/types.ts";
import { describeLro, parseLroDiagnostic } from "../src/lro.ts";

it("captures real LRO mismatches, preserves unknown messages, and validates the suggested header correction", async () => {
  const root = resolve(import.meta.dirname, "../../../..");
  const fixture = await mkdtemp(join(import.meta.dirname, "lro-fixture-"));
  const projectRoot = relative(root, fixture).replaceAll("\\", "/");
  const project: ProjectInventory = {
    root: projectRoot,
    service: "test",
    main: `${projectRoot}/main.tsp`,
    client: null,
    tspconfig: `${projectRoot}/tspconfig.yaml`,
    classification: "main-bearing",
  };
  try {
    const entrypoint = join(fixture, "main.tsp");
    const source = (finalResult: string) => `
      import "@azure-tools/typespec-azure-resource-manager";
      using TypeSpec.Http;
      using Azure.ResourceManager;
      @armProviderNamespace("Microsoft.Test") namespace Microsoft.Test;
      model Widget is ProxyResource<{}> { ...ResourceNameParameter<Widget>; }
      model Result { message: string; }
      @armResourceOperations interface Widgets {
        get is ArmResourceRead<Widget>;
        create is ArmResourceCreateOrUpdateAsync<Widget,
          LroHeaders = ArmAsyncOperationHeader<FinalResult = ${finalResult === "Result" ? "Widget" : "Result"}>>;
        update is ArmResourcePatchAsync<Widget, {},
          LroHeaders = ArmLroLocationHeader<FinalResult = ${finalResult === "Result" ? "Widget" : "Result"}>>;
        delete is ArmResourceDeleteWithoutOkAsync<Widget,
          LroHeaders = ArmLroLocationHeader<FinalResult = ${finalResult === "Result" ? "void" : "Widget"}>>;
        generate is ArmResourceActionAsync<Widget, void, Result,
          LroHeaders = ArmLroLocationHeader<FinalResult = ${finalResult}>>;
      }
    `;
    await writeFile(entrypoint, source("void"));
    const options = { noEmit: true, emit: [], linterRuleSet: { enable: { [lroRuleCode]: true } } };
    const program = await compile(NodeHost, entrypoint, options);
    expect(program.diagnostics.filter((diagnostic) => diagnostic.severity === "error")).toEqual([]);
    const raw = program.diagnostics.filter((diagnostic) => diagnostic.code === lroRuleCode);
    expect(raw).toHaveLength(4);
    const rows = collectRows(
      program,
      resolveArmResources(program).resources ?? [],
      root,
      "a".repeat(40),
    );
    const findings = collectTargetDiagnostics(
      raw,
      rows,
      project,
      root,
      "a".repeat(40),
      lroRuleCode,
      program,
    );
    expect(findings).toHaveLength(4);
    const post = findings.find((finding) => finding.operation?.name === "generate");
    expect(post).toMatchObject({
      diagnosticVariant: "default",
      correlationState: "matched",
      lro: { finalResult: "void", expectedResult: "Microsoft.Test.Result" },
    });
    expect(post?.suggestedFix).toContain(
      "ArmLroLocationHeader<FinalResult = Microsoft.Test.Result>",
    );
    expect(findings.find((finding) => finding.operation?.name === "create")).toMatchObject({
      diagnosticVariant: "mismatchedPutOperation",
      lro: { finalResult: "Microsoft.Test.Result", expectedResult: "Microsoft.Test.Widget" },
    });
    expect(findings.find((finding) => finding.operation?.name === "update")).toMatchObject({
      diagnosticVariant: "mismatchedPatchOperation",
      lro: { finalResult: "Microsoft.Test.Result", expectedResult: "Microsoft.Test.Widget" },
    });
    expect(findings.find((finding) => finding.operation?.name === "delete")).toMatchObject({
      diagnosticVariant: "mismatchedDeleteOperation",
      lro: { finalResult: "Microsoft.Test.Widget", expectedResult: "void" },
    });
    expect(findings[0].sourceUrl).toContain(`/blob/${"a".repeat(40)}/`);
    const unknown = collectTargetDiagnostics(
      [{ ...raw[0], message: "future rule message", target: NoTarget }],
      rows,
      project,
      root,
      "a".repeat(40),
      lroRuleCode,
      program,
    );
    expect(unknown[0]).toMatchObject({
      diagnosticVariant: "unexpected-message",
      correlationState: "unmatched",
      recommendation: { kind: "indeterminate" },
    });
    const operation = getArmResources(program)[0].operations.actions.generate.operation;
    expect(describeLro(program, operation, "conflictingResponses").recommendation.text).toContain(
      "policy/rule review blocker",
    );
    expect(
      parseLroDiagnostic(
        "A POST operation should not contain both a 204 (NoContent) response and a 200 (OK) response with a non-empty body.",
      ).variant,
    ).toBe("conflictingResponses");
    await writeFile(entrypoint, source("Result"));
    const corrected = await compile(NodeHost, entrypoint, options);
    expect(
      corrected.diagnostics.filter(
        (diagnostic) => diagnostic.severity === "error" || diagnostic.code === lroRuleCode,
      ),
    ).toEqual([]);
  } finally {
    await rm(fixture, { recursive: true, force: true });
  }
}, 30000);
