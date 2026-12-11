import { describe, expect, it } from "vitest";
import { parseModelAsResourceDiagnostic } from "../src/model-as-resource-diagnostic.ts";

const decoratorsByVerb = [
  ["GET", "@armResourceRead"],
  ["GET", "@armResourceList"],
  ["PUT", "@armResourceCreateOrUpdate"],
  ["PATCH", "@armResourceUpdate"],
  ["DELETE", "@armResourceDelete"],
] as const;

describe("model-as-resource diagnostic contract", () => {
  it.each(decoratorsByVerb)("extracts the suggested %s decorator", (verb, decorator) => {
    expect(
      parseModelAsResourceDiagnostic(
        `This ${verb} operation looks like a resource operation. Use ${decorator} or the corresponding standard ARM resource operation template instead of an action or unregistered operation.`,
      ),
    ).toEqual({
      variant: "model-as-resource",
      inferredOperationScope: "resource",
      diagnosticVerb: verb,
      recommendedDecorator: decorator,
    });
  });

  it.each([
    ["PUT", "@armResourceRead"],
    ["GET", "@armResourceUpdate"],
    ["PATCH", "@armResourceList"],
    ["DELETE", "@armResourceCreateOrUpdate"],
    ["POST", "@armResourceAction"],
  ])("fails closed for an invalid %s decorator pairing", (verb, decorator) => {
    expect(
      parseModelAsResourceDiagnostic(
        `This ${verb} operation looks like a resource operation. Use ${decorator} or the corresponding standard ARM resource operation template instead of an action or unregistered operation.`,
      ),
    ).toEqual({ variant: "unexpected-message" });
  });

  it.each([
    "Unexpected future rule message.",
    "This GET operation looks like a resource operation.",
    "This GET operation looks like a resource operation. Use @armResourceRead or a template.",
  ])("retains unknown wording without interpretation: %s", (message) => {
    expect(parseModelAsResourceDiagnostic(message)).toEqual({
      variant: "unexpected-message",
    });
  });
});
