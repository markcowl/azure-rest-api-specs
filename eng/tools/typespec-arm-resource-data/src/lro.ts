import { getLroMetadata } from "@azure-tools/typespec-azure-core";
import { getArmResources } from "@azure-tools/typespec-azure-resource-manager";
import { getTypeName, type Operation, type Program, type Type } from "@typespec/compiler";
import { getHttpOperation } from "@typespec/http";
import type {
  FindingRecommendation,
  OperationDiagnosticVariant,
  TargetRuleDiagnostic,
} from "./types.ts";

export function parseLroDiagnostic(message: string): { variant: OperationDiagnosticVariant } {
  if (
    message ===
    "A POST operation should not contain both a 204 (NoContent) response and a 200 (OK) response with a non-empty body."
  ) {
    return { variant: "conflictingResponses" };
  }
  if (
    message ===
    "The final result type of a long-running POST operation does not match the response. Specify the FinalResult in the LroHeaders parameter to match the response type. For example: 'LroHeaders = ArmLroLocationHeader<FinalResult = ResponseType>'."
  ) {
    return { variant: "default" };
  }
  if (
    /^The final result type of operation .+ does not match the resource type\. Please use standard Async templates or set the FinalResult type in the 201 response\.$/.test(
      message,
    )
  ) {
    return { variant: "mismatchedPutOperation" };
  }
  if (
    /^The final result type of operation .+ does not match the resource type\. Please use standard Async templates or set the FinalResult type in the 202 response\.$/.test(
      message,
    )
  ) {
    return { variant: "mismatchedPatchOperation" };
  }
  if (
    /^The final result type of operation .+ does not match the resource type\. Please use standard Async templates or set the FinalResult type in the 202 response to void\.$/.test(
      message,
    )
  ) {
    return { variant: "mismatchedDeleteOperation" };
  }
  return { variant: "unexpected-message" };
}

export function describeLro(
  program: Program | undefined,
  operation: Operation | undefined,
  variant: OperationDiagnosticVariant,
): { lro?: TargetRuleDiagnostic["lro"]; recommendation: FindingRecommendation } {
  const unavailable: FindingRecommendation = {
    kind: "indeterminate",
    text: "Inspect the original diagnostic and operation; semantic metadata or the recognized message variant is unavailable. No automatic fix is proposed.",
    evidence: [],
  };
  if (!program || !operation || variant === "unexpected-message") {
    return { recommendation: unavailable };
  }
  const [http, diagnostics] = getHttpOperation(program, operation);
  if (diagnostics.some((diagnostic) => diagnostic.severity === "error")) {
    return {
      recommendation: {
        ...unavailable,
        evidence: diagnostics.map((diagnostic) => diagnostic.message),
      },
    };
  }
  const metadata = getLroMetadata(program, operation);
  const finalResult = metadata?.finalResult;
  const name = (type: Type | "void" | undefined): string | null =>
    type === undefined ? null : type === "void" ? "void" : getTypeName(type);
  const responses = http.responses.map((response) => ({
    status:
      typeof response.statusCodes === "object"
        ? `${response.statusCodes.start}-${response.statusCodes.end}`
        : String(response.statusCodes),
    body: name(response.responses[0]?.body?.type) ?? "void",
  }));
  let expectedResult: string | null = null;
  if (variant === "mismatchedDeleteOperation") {
    expectedResult = "void";
  } else if (variant === "mismatchedPutOperation" || variant === "mismatchedPatchOperation") {
    const resource = getArmResources(program).find((resource) => {
      const lifecycle = resource.operations.lifecycle;
      return (
        lifecycle.createOrUpdate?.operation === operation ||
        lifecycle.update?.operation === operation
      );
    });
    expectedResult = resource ? getTypeName(resource.typespecType) : null;
  } else if (variant === "default") {
    const ok = responses.find((response) => response.status === "200");
    if (ok) expectedResult = ok.body;
    else if (responses.some((response) => response.status === "204")) expectedResult = "void";
    else {
      const source = operation.sourceOperation;
      const index =
        source?.node?.templateParameters.findIndex((parameter) => parameter.id.sv === "Response") ??
        -1;
      const response = source?.templateMapper?.args[index];
      if (response && "kind" in response) expectedResult = name(response);
    }
  }
  const lro: NonNullable<TargetRuleDiagnostic["lro"]> = {
    finalResult: name(finalResult),
    expectedResult,
    responses,
    declaration: "",
  };
  const evidence = [
    `Resolved LRO final result: \`${lro.finalResult ?? "unavailable"}\`.`,
    `HTTP responses: ${responses.map((response) => `\`${response.status}: ${response.body}\``).join(", ")}.`,
    ...(expectedResult ? [`Rule-expected result: \`${expectedResult}\`.`] : []),
  ];
  if (variant === "conflictingResponses") {
    return {
      lro,
      recommendation: {
        kind: "review-conflicting-responses",
        text: "Confirm the service's shipped POST response contract. Keep either the body-bearing 200 response or the 204 response only if that matches runtime behavior; then align the LRO final result with that response. Do not remove a shipped response solely to silence the rule. If both responses are intentional, treat this as a policy/rule review blocker before changing the contract. Suggested fix requires service-owner confirmation and has not been applied.",
        evidence,
      },
    };
  }
  if (!expectedResult) return { lro, recommendation: { ...unavailable, evidence } };
  const responseStatus = variant === "mismatchedPutOperation" ? "201" : "202";
  return {
    lro,
    recommendation: {
      kind: "align-lro-final-result",
      text: `Preserve the HTTP response contract and existing polling headers. Set the final result to \`${expectedResult}\` in the ${responseStatus} LRO response metadata, preferably through the standard async template. For an existing location-header override, use \`ArmLroLocationHeader<FinalResult = ${expectedResult}>\` within the existing \`LroHeaders\` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.`,
      evidence,
    },
  };
}
