# Fix guide

[← summary](README.md)

General guidance per fix type. Each spec page gives the specific fix for each issue.

<a id="register-resource"></a>
## Register an unregistered resource

*🔧 Needs a TypeSpec change · 80 issues in this snapshot*

**What it means.** The TypeSpec declares the resource's GET/PUT routes, but as provider operations or plain operations that are not attached to a registered ARM resource model. `resolveArmResources` therefore returns no resource for the Bicep type, so Bicep would lose the resource.

**How to fix.**

- Make the response model an ARM resource: `model X is TrackedResource<XProperties>` / `ProxyResource<…>` / `ExtensionResource<…>`, with `...ResourceNameParameter<X, KeyName = "…", SegmentName = "…">`. If the body has no `properties` envelope (flat body), keep the model shape and mark it `@Azure.ResourceManager.Legacy.customAzureResource` instead of using the resource templates.
- Set `SegmentName` when the type segment Bicep expects differs from the default (camelCase plural of the model name); set `KeyName` to the existing path parameter name to keep the API unchanged.
- Add `@parentResource(Parent)` for child resources (register the parent first), `@singleton("default")` for literal names, `@subscriptionResource`/`@tenantResource`/`Extension` templates for non-resource-group scopes.
- Move the operations into an `@armResourceOperations interface Xs { get is ArmResourceRead<X>; createOrUpdate is ArmResourceCreateOrReplaceAsync<X>; … }` (keep `@operationId`/`@route` overrides if needed), then recompile and diff the swagger (should be unchanged).

**Effort.** S–M (≈3 h per resource; more when parents also need registering or the operations are spread across files).

**provider-or-resource-operation.** `provider-or-resource-operation` (category `unregistered-resource`) flags these operations. Resolving the violation by registering the resource fixes the Bicep issue when the type segment and parent produce the Bicep type (see each issue's registration details).

**Prevention.** Promote `provider-or-resource-operation` to error for new specs; it is the direct guard for this pattern.

<a id="add-resource"></a>
## Resource not in TypeSpec (still only in hand-written swagger)

*🔧 Needs a TypeSpec change · 5 issues in this snapshot*

**What it means.** The resource is still defined only in a hand-written swagger file that Bicep includes for this api-version; the TypeSpec project doesn't declare it at all. These are incomplete TypeSpec conversions (hybrid swagger + TypeSpec).

**How to fix.**

- Add the resource model, properties and `@armResourceOperations` interface to the TypeSpec project, converting from the listed swagger (tsp-client convert can scaffold it), with `@added` for its first version.
- Emit the swagger from TypeSpec and remove the hand-written file from the readme tag for the TypeSpec-covered versions.

**Effort.** M–L (≈12 h per resource; larger for resources with many models). Hard item.

**provider-or-resource-operation.** Not covered by `provider-or-resource-operation` (nothing to lint: the operations aren't in TypeSpec).

**Prevention.** Readme/CI check: an api-version tag for a TypeSpec project must not also pull in hand-written swagger files that define ARM resources.

<a id="resource-name"></a>
## Resource name constraint differs

*🔧 Needs a TypeSpec change · 21 issues in this snapshot*

**What it means.** Bicep's `name` constraint for the resource differs from what TypeSpec produces (literal singleton names, or type-name casing).

**How to fix.**

- Literal names: mark the resource `@singleton("<name>")`; for several allowed literals, type the key parameter as a union of literals.
- Casing: make the key `SegmentName`/`@segment` casing match the published path.

**Effort.** S (≈1 h).

**provider-or-resource-operation.** Not covered by `provider-or-resource-operation`.

**Prevention.** New rule: when the instance path's name segment is a literal, the resource must be `@singleton` with that literal.

<a id="scope"></a>
## Deployment scopes differ

*🔧 Needs a TypeSpec change · 18 issues in this snapshot*

**What it means.** Bicep's readable/writable scopes come from the scopes (tenant, management group, subscription, resource group, extension) at which the GET/PUT paths exist. TypeSpec attaches GET/PUT to the resource at a different set of scopes, or doesn't attach them at all.

**How to fix.**

- Attach the missing GET/PUT to the resource's interface (`ArmResourceRead`, `ArmResourceCreateOrReplaceAsync`), or add the scope variant (`Extension.ScopeParameter`, `@subscriptionResource`, `@tenantResource`, resource-group default).
- Where TypeSpec declares a scope the swagger doesn't, remove it or confirm the swagger change is intended.

**Effort.** M (≈4 h).

**provider-or-resource-operation.** Related `provider-or-resource-operation` violations are shown when present (verdict Unknown).

**Prevention.** New rule: a resource with a PUT at a scope must also have a GET at that scope; resource GET/PUT should be attached to the resource (subset of `provider-or-resource-operation`).

<a id="properties"></a>
## Resource body properties differ

*🔧 Needs a TypeSpec change · 70 issues in this snapshot*

**What it means.** The resource body differs from Bicep: top-level envelope properties (identity, sku, etag, kind, zones, plan, extendedLocation, …) or the `properties` bag for specific api-versions.

**How to fix.**

- Add or remove envelope spreads (`...ManagedServiceIdentityProperty`, `...ResourceSkuProperty`, `...EntityTagProperty`, `...ExtendedLocationProperty`, `...ResourceKindProperty`, `...AvailabilityZonesProperty`, `...ResourcePlanProperty`).
- For `properties`-bag drift, fix `@added`/`@removed`/`@renamedFrom` on the listed properties so each version's projection matches that version's swagger.

**Effort.** S–M (≈2 h).

**provider-or-resource-operation.** Not covered by `provider-or-resource-operation`.

**Prevention.** Swagger diff of TypeSpec output against the last hand-written swagger per version during conversion (existing breaking-change tooling).

<a id="list-function"></a>
## list* function not a resource action

*🔧 Needs a TypeSpec change · 81 issues in this snapshot*

**What it means.** Bicep exposes a function (e.g. `listKeys`) for the resource or provider from a POST action, but TypeSpec has no matching resource/provider action - the POST is missing, or it exists but resolveArmResources drops it (or reports it as a provider operation on a resource path).

**How to fix.**

- POST exists but is dropped/provider: declare it on the resource's interface: `listKeys is ArmResourceActionSync<X, void, XKeys>` (or `@armResourceAction`); for provider-level functions use `ArmProviderActionSync<>`.
- If the owning resource is itself unregistered, register it first (see register-resource); the function is then fixed with it.
- POST missing: add the action matching the swagger operation for those versions.

**Effort.** S (≈1 h).

**provider-or-resource-operation.** Yes when a `provider-or-resource-operation` violation is on the POST itself (resolving it makes the POST a resource/provider action); Unknown when the violation is only on related paths.

**Prevention.** Covered by `provider-or-resource-operation` for unattached POSTs; missing POSTs need a swagger-parity check.

<a id="no-typespec"></a>
## No TypeSpec project

*⏸ Out of scope for TypeSpec fixes · 138 issues in this snapshot*

**What it means.** No ARM TypeSpec project generates the swagger Bicep uses for this folder. Nothing to fix in TypeSpec until the service converts.

**How to fix.**

- Out of scope for spec fixes; track as conversion backlog.

**Effort.** n/a

**provider-or-resource-operation.** n/a

<a id="version-not-in-typespec"></a>
## Bicep api-versions not in TypeSpec

*⏸ Out of scope for TypeSpec fixes · 170 issues in this snapshot*

**What it means.** Bicep generates these api-versions from hand-written swagger that predates the TypeSpec conversion. TypeSpec doesn't describe them, so Bicep must keep generating them from swagger (hybrid).

**How to fix.**

- None in TypeSpec.

**Effort.** n/a

**provider-or-resource-operation.** n/a

<a id="generator-patch-scope"></a>
## Mapping: PATCH-only resources are writable

*⚙️ Bicep generator rule (no spec change) · 1 issue in this snapshot*

**What it means.** Bicep marks a resource writable at a scope where only PATCH exists. The metadata is present; the generator needs the rule writable = PUT ∪ PATCH scopes.

**How to fix.**

- Generator mapping rule; no spec change.

**Effort.** n/a

**provider-or-resource-operation.** n/a

<a id="generator-filter"></a>
## TypeSpec-only resources removed by a clear filter rule

*⚙️ Bicep generator rule (no spec change) · 148 issues in this snapshot*

**What it means.** resolveArmResources returns resources Bicep doesn't emit (no lifecycle ops, list/read-only, parameterized types). A clear filter (keep resources with a PUT, or GET-only resources Bicep keeps as `existing`) removes them.

**How to fix.**

- Generator filter rule; no spec change.

**Effort.** n/a

**provider-or-resource-operation.** n/a

<a id="generator-filter-unclear"></a>
## TypeSpec-only resources with no clear filter rule

*⚙️ Bicep generator rule (no spec change) · 7 issues in this snapshot*

**What it means.** TypeSpec has GET and PUT for a resource Bicep doesn't emit for that version. No simple filter explains it; the Bicep generator may exclude it explicitly, or Bicep's readme tag omits it.

**How to fix.**

- Confirm the Bicep exclusion; the generator may need an explicit exclusion list.

**Effort.** n/a

**provider-or-resource-operation.** n/a

<a id="generator-stricter-name"></a>
## TypeSpec name stricter than Bicep (Bicep output would tighten)

*⚙️ Bicep generator rule (no spec change) · 6 issues in this snapshot*

**What it means.** TypeSpec constrains the resource name to literal(s) where Bicep allows any string. Bicep output would become stricter (usually more correct).

**How to fix.**

- No spec change; accept the stricter Bicep type or relax in the generator.

**Effort.** n/a

**provider-or-resource-operation.** n/a

<a id="generator-function-owner"></a>
## Mapping: attach functions to the type parsed from the action path

*⚙️ Bicep generator rule (no spec change) · 40 issues in this snapshot*

**What it means.** The POST is a resource action in TypeSpec, but on a different resource than the type Bicep derives from the action's path (e.g. `users/{userId}/confirmations/password/send` is a `users` action in TypeSpec but a `users/confirmations` function in Bicep).

**How to fix.**

- No spec change. The generator should attach each function to the type parsed from the action's path, which is available in the operation metadata.

**Effort.** n/a (generator)

**provider-or-resource-operation.** n/a

<a id="version-not-in-owning-project"></a>
## Version not in the TypeSpec project that defines the resource

*⏸ Out of scope for TypeSpec fixes · 78 issues in this snapshot*

**What it means.** The Bicep folder correlates with several TypeSpec projects. The Bicep api-version exists in one of them, but not in the project that defines this resource, so this resource in that version is still swagger-generated.

**How to fix.**

- None in TypeSpec (out of scope), unless the version should be added to the owning project.

**Effort.** n/a

**provider-or-resource-operation.** n/a

<a id="parameterized-type"></a>
## Resource type segment is a path parameter (not resolvable)

*🔧 Needs a TypeSpec change · 6 issues in this snapshot*

**What it means.** The resource's type segment is a path parameter (e.g. DNS `dnsZones/{zoneName}/{recordType}/{relativeRecordSetName}`). resolveArmResources returns no resource for these operations, and Bicep has one resource type per literal value (`dnsZones/A`, `dnsZones/CNAME`, ...). The provider-or-resource-operation rule does not flag these operations.

**How to fix.**

- Pick one approach per provider before editing specs (blocker - needs ARM library/design input):
- (a) Model each literal value as its own ARM resource (one model per record type with `@segment("A")` etc., sharing a base properties model). This changes operation ids/SDK shape; check SDK impact.
- (b) Add ARM library support for an enum-valued type segment, and have resolveArmResources expand it to one resource per value; specs then only need to constrain the parameter to an enum/union.

**Effort.** L (≈8 h per provider, after the approach is decided).

**provider-or-resource-operation.** Rule gap: not flagged by provider-or-resource-operation.

**Prevention.** Extend provider-or-resource-operation (or a new rule) to flag GET/PUT whose resource type segment is a path parameter.

<a id="function-versioning"></a>
## Resource action missing from some TypeSpec versions

*🔧 Needs a TypeSpec change · 1 issue in this snapshot*

**What it means.** The action is declared on the right resource, but the version projection for these api-versions doesn't include it, while Bicep (from the swagger) has the function in those versions.

**How to fix.**

- Fix `@added`/`@removed` on the action and its request/response models so the projection matches the swagger for those versions.

**Effort.** S (≈1 h).

**provider-or-resource-operation.** n/a (versioning).

**Prevention.** A swagger-vs-TypeSpec per-version operation parity check (the comparison already done by `tsp compile` + swagger diff) catches this.

<a id="fixed-by-registration"></a>
## Resource action fixed by registering its resource (no extra work)

*🔧 Needs a TypeSpec change · 26 issues in this snapshot*

**What it means.** A Bicep function (POST action) is missing only because its resource is unregistered. The POST already sits on the same interface as the resource's GET/PUT, so registering the resource (see the linked register-resource issue) also makes it a resource action.

**How to fix.**

- No separate work: fix the register-resource issue for the same type. If the POST is a plain `op` rather than an ARM action template, declare it with `ArmResourceActionSync<>` while registering.

**Effort.** 0 (counted in register-resource).

**provider-or-resource-operation.** Covered by the register-resource issue's `unregistered-resource` violations.

<a id="generator-body-source"></a>
## Mapping: body comes from PUT request + GET response, not the resource model

*⚙️ Bicep generator rule (no spec change) · 6 issues in this snapshot*

**What it means.** Bicep has no body for this resource (the swagger PUT has no request body and there is no instance GET), while the TypeSpec resource model has properties. The generator must take the body from the PUT request / GET response, not from the resource model.

**How to fix.**

- No spec change. Generator mapping: Bicep body = PUT request body ∪ instance GET response; when both are absent, emit no body.

**Effort.** n/a (generator)

**provider-or-resource-operation.** n/a

<a id="generator-casing"></a>
## Provider namespace casing differs (case-insensitive)

*⚙️ Bicep generator rule (no spec change) · 1 issue in this snapshot*

**What it means.** Only the casing of the provider namespace differs between the TypeSpec type and the Bicep type (Bicep takes the casing from the published swagger path; TypeSpec uses `@armProviderNamespace`). ARM types are case-insensitive.

**How to fix.**

- No spec change. The generator either keeps the published Bicep casing for existing types or accepts the canonical `@armProviderNamespace` casing.

**Effort.** n/a (generator)

**provider-or-resource-operation.** n/a

<a id="generator-function-name"></a>
## Function named after the operation, not the @action segment

*⚙️ Bicep generator rule (no spec change) · 1 issue in this snapshot*

**What it means.** The action exists in TypeSpec, but its `@action("…")` path segment differs from the operation name. Bicep (from swagger) names the function after the operation (operationId suffix), so comparing by path segment misses it.

**How to fix.**

- No spec change. Generator mapping: name Bicep functions after the operation name, which is in the operation metadata.

**Effort.** n/a (generator)

**provider-or-resource-operation.** n/a

<a id="no-bicep-impact"></a>
## Operations dropped by resolveArmResources with no Bicep resource/function

*ℹ️ No Bicep impact · 273 issues in this snapshot*

**What it means.** Operations resolveArmResources drops or can't associate, where Bicep has no corresponding resource or function. They don't affect Bicep parity.

**How to fix.**

- None for Bicep.

**Effort.** n/a

**provider-or-resource-operation.** n/a
