/** Human guidance per fix type: what it means, how to fix it, lint coverage, prevention. */
export interface Guide {
  meaning: string;
  fix: string[];
  lint: string;
  prevention?: string;
}

export const guides: Record<string, Guide> = {
  "register-resource": {
    meaning:
      "The TypeSpec declares the resource's GET/PUT routes, but as provider operations or plain operations that are not attached to a registered ARM resource model. `resolveArmResources` therefore returns no resource for the Bicep type, so Bicep would lose the resource.",
    fix: [
      "Make the response model an ARM resource: `model X is TrackedResource<XProperties>` / `ProxyResource<…>` / `ExtensionResource<…>`, with `...ResourceNameParameter<X, KeyName = \"…\", SegmentName = \"…\">`. If the body has no `properties` envelope (flat body), keep the model shape and mark it `@Azure.ResourceManager.Legacy.customAzureResource` instead of using the resource templates.",
      "Set `SegmentName` when the type segment Bicep expects differs from the default (camelCase plural of the model name); set `KeyName` to the existing path parameter name to keep the API unchanged.",
      "Add `@parentResource(Parent)` for child resources (register the parent first), `@singleton(\"default\")` for literal names, `@subscriptionResource`/`@tenantResource`/`Extension` templates for non-resource-group scopes.",
      "Move the operations into an `@armResourceOperations interface Xs { get is ArmResourceRead<X>; createOrUpdate is ArmResourceCreateOrReplaceAsync<X>; … }` (keep `@operationId`/`@route` overrides if needed), then recompile and diff the swagger (should be unchanged).",
    ],
    lint: "`provider-or-resource-operation` (category `unregistered-resource`) flags most of these operations. Resolving the violation by registering the resource fixes the Bicep issue when the type segment and parent produce the Bicep type (see each issue's registration details). **Rule gap:** GET/PUT declared with ARM *action* templates (`ArmResourceActionSync`, `ArmProviderActionSync`, custom ops templates) plus `@get`/`@put` and `@route`/`@action` overrides are exempt from the rule and are not flagged; those issues are marked as rule gaps.",
    prevention: "Promote `provider-or-resource-operation` to error for new specs, and extend it to flag ARM action templates used with a non-POST verb or on a child-resource instance path.",
  },
  "wrong-resource-type": {
    meaning:
      "The GET/PUT for the Bicep type are attached to a registered resource, but that resource's type (from its key segments and parent chain) is different from the type the instance path implies, so Bicep would get the wrong type name.",
    fix: [
      "Compare the registered resource's type with the instance path: fix the model's `SegmentName`/`@segment` and `@parentResource` so the type segments equal the path's type segments.",
      "If the operations belong to another (unregistered) resource, register that resource and move the operations to its interface.",
    ],
    lint: "Not reliably flagged by `provider-or-resource-operation`; related violations are shown when present, with verdict Unknown.",
    prevention: "New check: a resource operation's route type segments must equal the resource's type segments (resource key segment ↔ path segment consistency).",
  },
  versioning: {
    meaning:
      "The resource exists in TypeSpec for some api-versions but not for an api-version where the swagger (and Bicep) has it — usually an incorrect `@added`/`@removed`, or versioned interface/operations.",
    fix: [
      "Set `@added(Versions.vX)` on the resource model and its interface/operations to the first version the swagger has it; remove incorrect `@removed`.",
      "Recompile and confirm the emitted swagger for each listed version contains the resource's paths.",
    ],
    lint: "Not covered by `provider-or-resource-operation`.",
    prevention: "Conversion check: for every api-version emitted by TypeSpec, the set of resource instance paths must be a superset of the previously published swagger for that version.",
  },
  "add-resource": {
    meaning:
      "The resource is still defined only in a hand-written swagger file that Bicep includes for this api-version; the TypeSpec project doesn't declare it at all. These are incomplete TypeSpec conversions (hybrid swagger + TypeSpec).",
    fix: [
      "Add the resource model, properties and `@armResourceOperations` interface to the TypeSpec project, converting from the listed swagger (tsp-client convert can scaffold it), with `@added` for its first version.",
      "Emit the swagger from TypeSpec and remove the hand-written file from the readme tag for the TypeSpec-covered versions.",
    ],
    lint: "Not covered by `provider-or-resource-operation` (nothing to lint: the operations aren't in TypeSpec).",
    prevention: "Readme/CI check: an api-version tag for a TypeSpec project must not also pull in hand-written swagger files that define ARM resources.",
  },
  "resource-name": {
    meaning: "Bicep's `name` constraint for the resource differs from what TypeSpec produces (literal singleton names, or type-name casing).",
    fix: [
      "Literal names: mark the resource `@singleton(\"<name>\")`; for several allowed literals, type the key parameter as a union of literals.",
      "Casing: make the key `SegmentName`/`@segment` casing match the published path.",
    ],
    lint: "Not covered by `provider-or-resource-operation`.",
    prevention: "New rule: when the instance path's name segment is a literal, the resource must be `@singleton` with that literal.",
  },
  scope: {
    meaning:
      "Bicep's readable/writable scopes come from the scopes (tenant, management group, subscription, resource group, extension) at which the GET/PUT paths exist. TypeSpec attaches GET/PUT to the resource at a different set of scopes, or doesn't attach them at all.",
    fix: [
      "Attach the missing GET/PUT to the resource's interface (`ArmResourceRead`, `ArmResourceCreateOrReplaceAsync`), or add the scope variant (`Extension.ScopeParameter`, `@subscriptionResource`, `@tenantResource`, resource-group default).",
      "Where TypeSpec declares a scope the swagger doesn't, remove it or confirm the swagger change is intended.",
    ],
    lint: "Related `provider-or-resource-operation` violations are shown when present (verdict Unknown).",
    prevention: "New rule: a resource with a PUT at a scope must also have a GET at that scope; resource GET/PUT should be attached to the resource (subset of `provider-or-resource-operation`).",
  },
  properties: {
    meaning:
      "The resource body differs from Bicep: top-level envelope properties (identity, sku, etag, kind, zones, plan, extendedLocation, …) or the `properties` bag for specific api-versions.",
    fix: [
      "Add or remove envelope spreads (`...ManagedServiceIdentityProperty`, `...ResourceSkuProperty`, `...EntityTagProperty`, `...ExtendedLocationProperty`, `...ResourceKindProperty`, `...AvailabilityZonesProperty`, `...ResourcePlanProperty`).",
      "For `properties`-bag drift, fix `@added`/`@removed`/`@renamedFrom` on the listed properties so each version's projection matches that version's swagger.",
    ],
    lint: "Not covered by `provider-or-resource-operation`.",
    prevention: "Swagger diff of TypeSpec output against the last hand-written swagger per version during conversion (existing breaking-change tooling).",
  },
  "list-function": {
    meaning:
      "Bicep exposes a function (e.g. `listKeys`) for the resource or provider from a POST action, but TypeSpec has no matching resource/provider action - the POST is missing, or it exists but resolveArmResources drops it (or reports it as a provider operation on a resource path).",
    fix: [
      "POST exists but is dropped/provider: declare it on the resource's interface: `listKeys is ArmResourceActionSync<X, void, XKeys>` (or `@armResourceAction`); for provider-level functions use `ArmProviderActionSync<>`.",
      "If the owning resource is itself unregistered, register it first (see register-resource); the function is then fixed with it.",
      "POST missing: add the action matching the swagger operation for those versions.",
    ],
    lint: "Yes when a `provider-or-resource-operation` violation is on the POST itself (resolving it makes the POST a resource/provider action); Unknown when the violation is only on related paths.",
    prevention: "Covered by `provider-or-resource-operation` for unattached POSTs; missing POSTs need a swagger-parity check.",
  },
  investigate: {
    meaning: "The comparison couldn't determine a TypeSpec fix automatically (e.g. a TypeSpec-generated swagger contains the type but the correlated project's resolved output does not).",
    fix: ["Follow the specific instruction on the issue."],
    lint: "n/a",
  },
  "no-typespec": {
    meaning: "No ARM TypeSpec project generates the swagger Bicep uses for this folder. Nothing to fix in TypeSpec until the service converts.",
    fix: ["Out of scope for spec fixes; track as conversion backlog."],
    lint: "n/a",
  },
  "version-not-in-typespec": {
    meaning: "Bicep generates these api-versions from hand-written swagger that predates the TypeSpec conversion. TypeSpec doesn't describe them, so Bicep must keep generating them from swagger (hybrid).",
    fix: ["None in TypeSpec."],
    lint: "n/a",
  },
  "generator-patch-scope": {
    meaning: "Bicep marks a resource writable at a scope where only PATCH exists. The metadata is present; the generator needs the rule writable = PUT ∪ PATCH scopes.",
    fix: ["Generator mapping rule; no spec change."],
    lint: "n/a",
  },
  "generator-filter": {
    meaning:
      "resolveArmResources returns resources Bicep doesn't emit (no lifecycle ops, list/read-only, parameterized types). A clear filter (keep resources with a PUT, or GET-only resources Bicep keeps as `existing`) removes them.",
    fix: ["Generator filter rule; no spec change."],
    lint: "n/a",
  },
  "generator-filter-unclear": {
    meaning: "TypeSpec has GET and PUT for a resource Bicep doesn't emit for that version. No simple filter explains it; the Bicep generator may exclude it explicitly, or Bicep's readme tag omits it.",
    fix: ["Confirm the Bicep exclusion; the generator may need an explicit exclusion list."],
    lint: "n/a",
  },
  "generator-stricter-name": {
    meaning: "TypeSpec constrains the resource name to literal(s) where Bicep allows any string. Bicep output would become stricter (usually more correct).",
    fix: ["No spec change yet. Needs a decision with the Bicep team: accept the stricter (wire-accurate) Bicep type, or relax names in the generator. Tracked as a Bicep discussion issue."],
    lint: "n/a",
  },
  "generator-parameterized": {
    meaning: "TypeSpec models a family of resources as one resource whose type segment is a path parameter (e.g. DNS `dnsZones/{recordType}`); Bicep has one resource type per literal value (`dnsZones/A`, `dnsZones/AAAA`, ...).",
    fix: [
      "No spec change. The Bicep generator must expand the parameterized segment over the parameter's enum/union values and emit one resource type per value.",
      "If the parameter is not a closed enum/union in TypeSpec, constrain it so the expansion is derivable.",
    ],
    lint: "n/a",
  },
  "generator-function-owner": {
    meaning:
      "The POST is declared as an action on an ancestor resource, but its path continues through resource segments (e.g. `users/{userId}/confirmations/password/send` is a `users` action in TypeSpec; Bicep has a `users/confirmations` function). The intermediate resource is not modeled, so the action is attached to the wrong resource.",
    fix: [
      "Encoding fix (API-neutral): model the intermediate resource (often a singleton, e.g. `@singleton(\"default\")`) and declare the action on it with `ArmResourceActionSync`/`ArmResourceActionAsync`.",
      "Same family as provider-or-resource-operation `wrong-resource`: the action path must equal the owning resource instance path plus the action name.",
    ],
    lint: "Rule gap: provider-or-resource-operation does not flag actions whose path has resource segments after the decorated resource.",
    prevention: "New check (proposed `action-path-matches-resource`): a resource action's path must be `<resource instance path>/<action>`.",
  },
  "parameterized-type": {
    meaning:
      "The resource's type segment is a path parameter (e.g. DNS `dnsZones/{zoneName}/{recordType}/{relativeRecordSetName}`, where `recordType` is A, AAAA, CNAME, ...; `zoneName` is just the parent zone name). resolveArmResources returns no resource for these operations. The Bicep generator (`parseResourceTypes` in bicep-types-az `src/autorest.bicep/src/resources.ts`) requires such a parameter to be an enum and emits one resource type per value (`dnsZones/A`, `dnsZones/CNAME`, ...).",
    fix: [
      "Needs a library/emitter design decision (tracked as a design issue) before editing specs:",
      "(a) Model each literal value as its own ARM resource (one model per record type with `@segment(\"A\")` etc., sharing a base properties model). This changes operation ids/SDK shape; check SDK impact.",
      "(b) Add ARM library support for an enum-valued type segment, and have resolveArmResources expand it to one resource per value; specs then only need to constrain the parameter to an enum/union.",
    ],
    lint: "Rule gap: not flagged by provider-or-resource-operation.",
    prevention: "Extend provider-or-resource-operation (or a new rule) to flag GET/PUT whose resource type segment is a path parameter.",
  },
  "function-versioning": {
    meaning: "The action is declared on the right resource, but the version projection for these api-versions doesn't include it, while Bicep (from the swagger) has the function in those versions.",
    fix: ["Fix `@added`/`@removed` on the action and its request/response models so the projection matches the swagger for those versions."],
    lint: "n/a (versioning).",
    prevention: "A swagger-vs-TypeSpec per-version operation parity check (the comparison already done by `tsp compile` + swagger diff) catches this.",
  },
  "version-not-in-owning-project": {
    meaning:
      "The Bicep folder correlates with several TypeSpec projects. The Bicep api-version exists in one of them, but not in the project that defines this resource, so this resource in that version is still swagger-generated.",
    fix: ["None in TypeSpec (out of scope), unless the version should be added to the owning project."],
    lint: "n/a",
  },
  "no-bicep-impact": {
    meaning: "Operations resolveArmResources drops or can't associate, where Bicep has no corresponding resource or function. They don't affect Bicep parity.",
    fix: ["None for Bicep."],
    lint: "n/a",
  },
  "fixed-by-registration": {
    meaning:
      "A Bicep function (POST action) is missing only because its resource is unregistered. The POST already sits on the same interface as the resource's GET/PUT, so registering the resource (see the linked register-resource issue) also makes it a resource action.",
    fix: ["No separate work: fix the register-resource issue for the same type. If the POST is a plain `op` rather than an ARM action template, declare it with `ArmResourceActionSync<>` while registering."],
    lint: "Covered by the register-resource issue's `unregistered-resource` violations.",
  },
  "generator-body-source": {
    meaning:
      "Bicep has no body for this resource (the swagger PUT has no request body and there is no instance GET), while the TypeSpec resource model has properties. The generator must take the body from the PUT request / GET response, not from the resource model.",
    fix: ["No spec change. Generator mapping: Bicep body = PUT request body ∪ instance GET response; when both are absent, emit no body."],
    lint: "n/a",
  },
  "generator-casing": {
    meaning:
      "Only the casing of the provider namespace differs between the TypeSpec type and the Bicep type (Bicep takes the casing from the published swagger path; TypeSpec uses `@armProviderNamespace`). ARM types are case-insensitive.",
    fix: ["No spec change. The generator either keeps the published Bicep casing for existing types or accepts the canonical `@armProviderNamespace` casing."],
    lint: "n/a",
  },
  "generator-function-name": {
    meaning:
      "The action exists in TypeSpec, but its `@action(\"…\")` path segment differs from the operation name. Bicep (from swagger) names the function after the operation (operationId suffix), so comparing by path segment misses it.",
    fix: ["No spec change. Generator mapping: name Bicep functions after the operation name, which is in the operation metadata."],
    lint: "n/a",
  },
  "library-namespace-drop": {
    meaning:
      "The operations are in the RP namespace, but the resource model is declared in a versioned `@armLibraryNamespace` (e.g. `LiftrBase.Storage`). Unversioned `resolveArmResources` returns the resource; every per-version call drops it, even though the RP versions map the library version with `@useDependency`.",
    fix: [
      "Spec: declare the resource model in the RP namespace (shared property models can stay in the library namespace).",
      "Library (tracked separately): versioned `resolveArmResources` should follow `@useDependency` into `@armLibraryNamespace` resource models.",
    ],
    lint: "Not reported by `provider-or-resource-operation` (which runs unversioned). Candidate check: ARM resource models must be declared in the `@armProviderNamespace`.",
    prevention: "New lint rule: resource models (and their operations) must be declared in the RP namespace. Library test: a resource model in a versioned library namespace appears in every versioned result.",
  },
  "library-phantom-resource": {
    meaning:
      "`resolveArmResources` returns an extra resource entry with no operations at the parent's instance path. It is a separate entry, not part of the parent; Bicep generates only from operations, so it has no Bicep impact.",
    fix: [
      "Library: do not emit resolved resources with zero operations.",
      "Emitter: ignore resolved resources that have no operations (never merge them into another entry).",
    ],
    lint: "Not a lint issue: the specs are correctly encoded.",
    prevention: "Add a library test: every resolved resource has at least one operation.",
  },
  "generator-multi-schema": {
    meaning:
      "The same resource type is declared at several scopes with different body models. Bicep's swagger-based generator keeps a single schema per type, so the TypeSpec metadata (which is correct) disagrees with Bicep for some scopes.",
    fix: ["No spec change. Emitter mapping: decide a rule (union of bodies, or per-scope types) and document it; the metadata already carries the per-scope models."],
    lint: "n/a",
  },
  "swagger-fallback": {
    meaning:
      "The TypeSpec project compiles and has operations, but registers no resources at all (common in Microsoft.Network-family specs such as FrontDoor and TrafficManager, which declare operations with custom/legacy templates). `resolveArmResources` returns nothing, so the Bicep generator should fall back to the swagger for the whole folder.",
    fix: [
      "Bicep: none; keep swagger-based generation for this folder.",
      "Optional, to enable metadata-based generation: register every resource (the provider-or-resource-operation rule lists each unregistered operation). This is a larger, API-neutral change best done in one PR per spec.",
    ],
    lint: "provider-or-resource-operation flags the operations; no new rule needed.",
  },
  "generator-discriminated": {
    meaning:
      "The resource body is polymorphic (`@discriminator(\"kind\")` with derived models). Bicep emits a discriminated object whose variants carry the properties; the base model alone has few or none. The metadata (base model + derived models) is present.",
    fix: ["No spec change. Emitter mapping: for a discriminated resource model, emit a discriminated object with one variant per derived model."],
    lint: "n/a",
  },
  "generator-empty-properties": {
    meaning: "TypeSpec declares a `properties` bag whose model has no properties (or only read-only ones Bicep drops); Bicep omits the empty bag.",
    fix: ["No spec change. Emitter mapping: omit an empty `properties` object, as the swagger-based generator does."],
    lint: "n/a",
  },
  "wrong-model": {
    meaning:
      "A Bicep resource's body comes from a model that belongs to another resource: the operation is attached to (or returns) the wrong resource model in TypeSpec, so `resolveArmResources` reports that model's properties for this type.",
    fix: [
      "Give the resource its own model (`model X is ProxyResource<XProperties>` with the correct segment) and make its GET/PUT use it via the resource's `@armResourceOperations` interface.",
      "If the operation is really an action on another resource (e.g. a `test…` or `…/certificates` PUT that is not a resource), declare it as an action instead.",
    ],
    lint: "Partially covered: `provider-or-resource-operation` flags operations not attached to a resource, but not operations attached to the wrong one.",
    prevention: "New check: a resource GET/PUT response/request model must be the resource's own model (operation route type == model resource type).",
  },
  "handwritten-swagger": {
    meaning:
      "TypeSpec has this api-version, but the Bicep types for it are generated from a hand-written swagger file (the readme tag Bicep uses still points to it), so the TypeSpec output and Bicep legitimately differ.",
    fix: ["None in TypeSpec. Point the readme tag at the TypeSpec-generated swagger once it is complete, then re-compare."],
    lint: "n/a",
  },
};
