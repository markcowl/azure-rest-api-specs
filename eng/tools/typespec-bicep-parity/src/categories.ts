/**
 * Registry of finding categories: which user question each answers, who owns
 * the fix, and the preventive check we would propose.
 */
export interface CategoryInfo {
  title: string;
  question: "Q1 correlation" | "Q2 coverage" | "Q3 metadata sufficiency" | "Q4 extra resources" | "Q5 encoding gaps" | "Q6 naming";
  owner: "spec" | "converter" | "bicep-generator" | "typespec-library";
  blocker: boolean;
  summary: string;
  fix: string;
  prevention?: string;
}

export const categories: Record<string, CategoryInfo> = {
  "coverage.no-typespec": {
    title: "No TypeSpec project",
    question: "Q2 coverage",
    owner: "spec",
    blocker: true,
    summary: "The swagger readme(s) that Bicep generates from have no ARM TypeSpec project in the repo.",
    fix: "Convert with tsp-client/`@autorest/openapi-to-typespec`, then fix conversion findings below before Bicep switches.",
  },
  "coverage.extract-failed": {
    title: "TypeSpec project fails to compile/resolve",
    question: "Q2 coverage",
    owner: "spec",
    blocker: true,
    summary: "The correlated project did not compile cleanly or resolveArmResources threw.",
    fix: "Fix compile errors; rerun the tool for the project with `--filter <dir> --force`.",
  },
  "coverage.missing-versions": {
    title: "Bicep api-versions not present in TypeSpec",
    question: "Q2 coverage",
    owner: "bicep-generator",
    blocker: false,
    summary: "TypeSpec only declares newer versions; older versions are swagger-only.",
    fix: "Hybrid generation: TypeSpec for declared versions, autorest for the rest (Bicep already supports the `_tsp`/`_legacy` split).",
  },
  "resource.not-recognized": {
    title: "Operations exist but no ARM resource is resolved",
    question: "Q5 encoding gaps",
    owner: "spec",
    blocker: true,
    summary:
      "Bicep has a resource whose GET/PUT paths exist in TypeSpec, but they are modeled as provider operations, custom routes or actions on another resource, so resolveArmResources does not return a resource.",
    fix: "Model as a resource (`@armResourceOperations` interface over TrackedResource/ProxyResource/ExtensionResource with `ArmResourceRead`/`ArmResourceCreateOrReplace*`).",
    prevention:
      "Lint: `arm-resource-path-not-resource` — flag GET+PUT operation pairs on an ARM instance path (`.../providers/NS/type/{name}`) that are not part of any resolved resource.",
  },
  "resource.missing-in-typespec": {
    title: "Resource absent from TypeSpec",
    question: "Q5 encoding gaps",
    owner: "spec",
    blocker: true,
    summary: "Bicep resource type has no TypeSpec resource and no operation path with that type in the same api-version.",
    fix: "Verify the swagger for that version; add the resource (often a separately-maintained swagger file pulled in by the readme tag).",
    prevention: "CI: compare TypeSpec-emitted swagger path set against the readme tag's input-file path set for the same version.",
  },
  "resource.extra-no-lifecycle": {
    title: "Synthetic resource (list/action-only paths)",
    question: "Q4 extra resources",
    owner: "bicep-generator",
    blocker: false,
    summary: "resolveArmResources groups operations by instance path and returns resources that have no GET/PUT/PATCH/DELETE.",
    fix: "Filter rule: a Bicep resource requires a lifecycle `read` or `createOrUpdate` operation.",
  },
  "resource.extra-no-get-put": {
    title: "Resource with only PATCH/DELETE",
    question: "Q4 extra resources",
    owner: "bicep-generator",
    blocker: false,
    summary: "Resolved resource has lifecycle ops but neither GET nor PUT.",
    fix: "Filter rule (same as above). If it should be deployable, the spec is missing a GET.",
  },
  "resource.extra-parameterized": {
    title: "Parameterized type segment",
    question: "Q4 extra resources",
    owner: "bicep-generator",
    blocker: false,
    summary: "Resource type contains a `{param}` segment (e.g. `.../{childType}/{name}`).",
    fix: "Bicep expands parameterized segments into literal types (`expandParameterizedSegments`); the expansion values must come from the parameter's enum/union.",
    prevention: "Lint: `arm-resource-type-segment-parameter` — warn when a resource type segment is a parameter without a closed enum.",
  },
  "resource.extra-unexplained": {
    title: "TypeSpec-only resource with GET/PUT",
    question: "Q4 extra resources",
    owner: "spec",
    blocker: false,
    summary: "TypeSpec returns a GET/PUT resource that Bicep doesn't publish for that version.",
    fix: "Usually the swagger for that version is missing the path (TypeSpec is a superset), a readme tag excludes the file, or the type key differs. Review per spec.",
  },
  "resource.extra-read-only": {
    title: "TypeSpec-only GET-only resource",
    question: "Q4 extra resources",
    owner: "converter",
    blocker: false,
    summary:
      "resolveArmResources returns a GET-only resource (often an operation-status/operationResults endpoint or a read-only child) that Bicep skips because the swagger GET response is not marked x-ms-azure-resource.",
    fix: "Filter: emit GET-only types only when the model is a true ARM resource envelope. Long term, avoid modeling operation-status endpoints as resources (use LRO headers / non-resource operations).",
    prevention: "Lint: flag resources whose only lifecycle op is read and whose last segment matches /operation(s|Results|Status)|azureAsyncOperations/i.",
  },
  "scope.underivable": {
    title: "Scope not derivable from instance path",
    question: "Q3 metadata sufficiency",
    owner: "spec",
    blocker: true,
    summary: "The prefix before `/providers/{ns}` is not tenant/MG/subscription/RG or a scope parameter.",
    fix: "Use standard parent/scope templates; avoid hand-written route prefixes.",
    prevention: "Lint: `arm-resource-scope-derivable` — the instance path prefix must be one of the five ARM scopes.",
  },
  "scope.readable-missing": {
    title: "No readable scope (GET not associated)",
    question: "Q5 encoding gaps",
    owner: "spec",
    blocker: true,
    summary: "Bicep says the type is readable but the TypeSpec resource has no lifecycle read operation.",
    fix: "Put `get is ArmResourceRead<T>` in the resource's interface (not as an action or custom op).",
  },
  "scope.readable-mismatch": {
    title: "Readable scopes differ",
    question: "Q3 metadata sufficiency",
    owner: "spec",
    blocker: false,
    summary: "Scopes derived from TypeSpec read operations differ from Bicep readableScopes.",
    fix: "Add missing scoped GET routes (e.g. MG/tenant variants) or check `Extension` vs fixed-scope modeling.",
  },
  "scope.writable-missing": {
    title: "No writable scope (PUT not associated)",
    question: "Q5 encoding gaps",
    owner: "spec",
    blocker: true,
    summary: "Bicep says the type is deployable, but no createOrUpdate operation is attached to the TypeSpec resource.",
    fix: "Use `ArmResourceCreateOrReplaceAsync/Sync` (or `ArmResourceCreateOrUpdateAsync`) in the resource interface.",
    prevention: "Lint: `arm-resource-put-associated` — a PUT on an instance path must resolve as the createOrUpdate of that path's resource.",
  },
  "scope.writable-patch-only": {
    title: "Writable via PATCH only",
    question: "Q3 metadata sufficiency",
    owner: "bicep-generator",
    blocker: false,
    summary: "Bicep marks the type writable, TypeSpec has PATCH but no PUT.",
    fix: "Mapping rule: writableScopes = scopes(createOrUpdate ∪ update). Matches Bicep's TypeSpec generator.",
  },
  "scope.writable-mismatch": {
    title: "Writable scopes differ",
    question: "Q3 metadata sufficiency",
    owner: "spec",
    blocker: false,
    summary: "Scopes derived from TypeSpec PUT operations differ from Bicep writableScopes.",
    fix: "Add/remove scope-specific PUT routes; check that extension resources use `Extension.ScopeParameter`.",
  },
  "name.singleton-missing": {
    title: "Singleton name not encoded",
    question: "Q5 encoding gaps",
    owner: "spec",
    blocker: true,
    summary: "Bicep constrains `name` to literal(s) (from a swagger path enum/constant); the TypeSpec resource key is free-form. Common cause: the enum is applied only through an operation `Parameters = { <key>: Enum }` override, which resolveArmResources does not surface on the resource.",
    fix: "Put the closed set on the resource key: `@singleton(\"default\")`, or `ResourceNameParameter<..., Type = ChannelName>` / a literal-union key type, and drop per-operation key overrides.",
    prevention: "Lint: flag ArmResource* operations whose `Parameters` override the resource key with a different (enum/union) type than the resource's key property.",
  },
  "name.literal-mismatch": {
    title: "Name literal values differ",
    question: "Q6 naming",
    owner: "spec",
    blocker: false,
    summary: "Both sides constrain the name, with different values.",
    fix: "Align literal values with the swagger enum.",
  },
  "name.literal-extra": {
    title: "TypeSpec name stricter than Bicep",
    question: "Q6 naming",
    owner: "bicep-generator",
    blocker: false,
    summary: "TypeSpec encodes literal name values that the swagger doesn't (informational).",
    fix: "None — Bicep improves on regeneration.",
  },
  "name.type-casing": {
    title: "Resource type casing differs",
    question: "Q6 naming",
    owner: "spec",
    blocker: false,
    summary: "Same type case-insensitively, different casing.",
    fix: "Algorithmic mapping exists (case-insensitive key); align casing to avoid churn in Bicep type names.",
    prevention: "Lint: `arm-resource-type-casing` — resource type segments are camelCase and match across versions.",
  },
  "model.top-level-properties": {
    title: "Top-level envelope properties differ",
    question: "Q3 metadata sufficiency",
    owner: "spec",
    blocker: false,
    summary: "Top-level body properties (identity, sku, etag, kind, zones, extendedLocation, ...) differ from the Bicep body.",
    fix: "Use the standard envelope property templates matching the swagger.",
  },
  "model.properties-bag": {
    title: "`properties` bag differs",
    question: "Q3 metadata sufficiency",
    owner: "spec",
    blocker: false,
    summary: "Property names inside `properties` differ between TypeSpec projection and Bicep for the same version.",
    fix: "Check @added/@removed versioning, `@visibility` and polymorphic bags.",
  },
  "library.operation-dropped": {
    title: "Operation dropped by resolveArmResources",
    question: "Q3 metadata sufficiency",
    owner: "typespec-library",
    blocker: true,
    summary:
      "An HTTP operation in the program is neither a resource operation nor a provider operation in resolveArmResources output — chiefly operations declared at namespace level (getResourceOperation requires `operation.interface`).",
    fix: "typespec-azure: return interface-less ARM operations in `providerOperations`. Spec workaround: move ops into an `interface` (also satisfies `arm-resource-interface-requires-decorator`, currently suppressed).",
    prevention: "Stop suppressing `arm-resource-interface-requires-decorator`; add a resolver self-check that every HTTP operation is accounted for.",
  },
  "operation.unassociated": {
    title: "Interface operation not associated with any resource",
    question: "Q5 encoding gaps",
    owner: "spec",
    blocker: false,
    summary:
      "An operation inside an interface has a path that matches no resolved resource and is not returned as a provider operation, so resolveArmResources output omits it.",
    fix: "Use ArmResource* templates scoped to the right resource/parent (or `@armResourceOperations(Resource)`), so the path aligns with a resource instance path.",
    prevention: "Resolver self-check (CI): every HTTP operation must appear in resolveArmResources output.",
  },
  "function.missing": {
    title: "Resource function (list*) not attached",
    question: "Q3 metadata sufficiency",
    owner: "spec",
    blocker: false,
    summary: "Bicep exposes a list* function for the type but the TypeSpec POST isn't an action/list on that resource.",
    fix: "Model `listKeys`-style POSTs as `ArmResourceActionSync` on the resource interface.",
    prevention: "Lint: `arm-list-action-associated` — POST `.../{name}/list*` must be an action of the parent resource.",
  },
};

export function category(id: string): CategoryInfo {
  return (
    categories[id] ?? {
      title: id,
      question: "Q3 metadata sufficiency",
      owner: "spec",
      blocker: false,
      summary: id,
      fix: "",
    }
  );
}
