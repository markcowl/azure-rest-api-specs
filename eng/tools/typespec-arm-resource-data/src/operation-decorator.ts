import type { ParsedOperationDiagnostic } from "./types.ts";

const genericDecorators = [
  "@extensionResourceOperation",
  "@legacyResourceOperation",
  "@builtInResourceOperation",
  "@legacyExtensionResourceOperation",
];

const resourceContracts: Record<string, { decorators: string[]; operationTypes: string[] }> = {
  PUT: { decorators: ["@armResourceCreateOrUpdate"], operationTypes: ["createOrUpdate"] },
  GET: {
    decorators: ["@armResourceRead", "@armResourceList", "@armResourceAction"],
    operationTypes: ["read", "list", "action"],
  },
  PATCH: { decorators: ["@armResourceUpdate"], operationTypes: ["update"] },
  DELETE: { decorators: ["@armResourceDelete"], operationTypes: ["delete"] },
  POST: { decorators: ["@armResourceAction"], operationTypes: ["action"] },
  HEAD: { decorators: ["@armResourceCheckExistence"], operationTypes: ["checkExistence"] },
};

/** Match the pinned rule contract exactly; changed messages require review, not guessed fixes. */
export function parseOperationDecoratorDiagnostic(message: string): ParsedOperationDiagnostic {
  if (
    message ===
    "Provider operations must be decorated with @providerOperation or @armResourceCollectionAction."
  ) {
    return {
      variant: "missing-provider-decorator",
      inferredOperationScope: "provider",
      requiredDecorators: ["@providerOperation", "@armResourceCollectionAction"],
    };
  }
  const providerVerb = /^Provider (PUT|PATCH|DELETE|HEAD) operation must use GET or POST\.$/.exec(
    message,
  );
  if (providerVerb) {
    return {
      variant: "invalid-provider-verb",
      inferredOperationScope: "provider",
      diagnosticVerb: providerVerb[1],
    };
  }
  const missing =
    /^Resource ([A-Z]+) operation must be decorated with (.+)\. Generic ARM resource operation decorators must use operationType (.+)\.$/.exec(
      message,
    );
  if (missing) {
    const [, verb, decorators, operationTypes] = missing;
    const contract = resourceContracts[verb];
    if (
      contract &&
      decorators === [...contract.decorators, ...genericDecorators].join(" or ") &&
      operationTypes === contract.operationTypes.map((value) => `"${value}"`).join(" or ")
    ) {
      return {
        variant: "missing-resource-decorator",
        inferredOperationScope: "resource",
        diagnosticVerb: verb,
        requiredDecorators: decorators.split(" or "),
        allowedOperationTypes: contract.operationTypes.slice(),
      };
    }
  }
  const invalid =
    /^Resource ([A-Z]+) operation decorator (@\w+) must use operationType (.+)\.$/.exec(message);
  if (invalid) {
    const [, verb, decorator, operationTypes] = invalid;
    const contract = resourceContracts[verb];
    if (
      contract &&
      genericDecorators.includes(decorator) &&
      operationTypes === contract.operationTypes.map((value) => `"${value}"`).join(" or ")
    ) {
      return {
        variant: "invalid-operation-type",
        inferredOperationScope: "resource",
        diagnosticVerb: verb,
        operationDecorator: decorator,
        allowedOperationTypes: contract.operationTypes.slice(),
      };
    }
  }
  return { variant: "unexpected-message" };
}
