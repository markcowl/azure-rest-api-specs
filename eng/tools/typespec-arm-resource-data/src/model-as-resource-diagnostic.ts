import type { ParsedOperationDiagnostic } from "./types.ts";

const decoratorsByVerb: Record<string, string[]> = {
  GET: ["@armResourceRead", "@armResourceList"],
  PUT: ["@armResourceCreateOrUpdate"],
  PATCH: ["@armResourceUpdate"],
  DELETE: ["@armResourceDelete"],
};

/** Match the pinned rule contract exactly; changed messages require review, not guessed fixes. */
export function parseModelAsResourceDiagnostic(message: string): ParsedOperationDiagnostic {
  const match =
    /^This (GET|PUT|PATCH|DELETE) operation looks like a resource operation\. Use (@armResourceRead|@armResourceCreateOrUpdate|@armResourceUpdate|@armResourceDelete|@armResourceList) or the corresponding standard ARM resource operation template instead of an action or unregistered operation\.$/.exec(
      message,
    );
  if (!match) return { variant: "unexpected-message" };

  const [, verb, decorator] = match;
  if (!decoratorsByVerb[verb]?.includes(decorator)) {
    return { variant: "unexpected-message" };
  }

  return {
    variant: "model-as-resource",
    diagnosticVerb: verb,
    recommendedDecorator: decorator,
    inferredOperationScope: "resource",
  };
}
