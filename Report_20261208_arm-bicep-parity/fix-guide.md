# Fix guide

[← summary](README.md)

General guidance per fix type. Each spec page gives the specific fix for each issue.

## 🔧 TypeSpec encoding changes

An existing TypeSpec spec must change (API-neutral) before it can generate the same Bicep types. One PR per spec.

<a id="register-resource"></a>
### Register an unregistered resource

*64 issues · size 🟢 simple*

**What it means.** The TypeSpec declares the resource's GET/PUT routes, but as provider operations or plain operations that are not attached to a registered ARM resource model. `resolveArmResources` therefore returns no resource for the Bicep type, so Bicep would lose the resource.

**How to fix.**

- Make the response model an ARM resource: `model X is TrackedResource<XProperties>` / `ProxyResource<…>` / `ExtensionResource<…>`, with `...ResourceNameParameter<X, KeyName = "…", SegmentName = "…">`. If the body has no `properties` envelope (flat body), keep the model shape and mark it `@Azure.ResourceManager.Legacy.customAzureResource` instead of using the resource templates.
- Set `SegmentName` when the type segment Bicep expects differs from the default (camelCase plural of the model name); set `KeyName` to the existing path parameter name to keep the API unchanged.
- Add `@parentResource(Parent)` for child resources (register the parent first), `@singleton("default")` for literal names, `@subscriptionResource`/`@tenantResource`/`Extension` templates for non-resource-group scopes.
- Move the operations into an `@armResourceOperations interface Xs { get is ArmResourceRead<X>; createOrUpdate is ArmResourceCreateOrReplaceAsync<X>; … }` (keep `@operationId`/`@route` overrides if needed), then recompile and diff the swagger (should be unchanged).

**provider-or-resource-operation.** `provider-or-resource-operation` (category `unregistered-resource`) flags most of these operations. Resolving the violation by registering the resource fixes the Bicep issue when the type segment and parent produce the Bicep type (see each issue's registration details). **Rule gap:** GET/PUT declared with ARM *action* templates (`ArmResourceActionSync`, `ArmProviderActionSync`, custom ops templates) plus `@get`/`@put` and `@route`/`@action` overrides are exempt from the rule and are not flagged; those issues are marked as rule gaps.

**Prevention.** Promote `provider-or-resource-operation` to error for new specs, and extend it to flag ARM action templates used with a non-POST verb or on a child-resource instance path.

<a id="fixed-by-registration"></a>
### Resource action fixed by registering its resource (no extra work)

*22 issues · size —*

**What it means.** A Bicep function (POST action) is missing only because its resource is unregistered. The POST already sits on the same interface as the resource's GET/PUT, so registering the resource (see the linked register-resource issue) also makes it a resource action.

**How to fix.**

- No separate work: fix the register-resource issue for the same type. If the POST is a plain `op` rather than an ARM action template, declare it with `ArmResourceActionSync<>` while registering.

**provider-or-resource-operation.** Covered by the register-resource issue's `unregistered-resource` violations.

<a id="list-function"></a>
### list* function not a resource action

*78 issues · size 🟢 simple*

**What it means.** Bicep exposes a function (e.g. `listKeys`) for the resource or provider from a POST action, but TypeSpec has no matching resource/provider action - the POST is missing, or it exists but resolveArmResources drops it (or reports it as a provider operation on a resource path).

**How to fix.**

- POST exists but is dropped/provider: declare it on the resource's interface: `listKeys is ArmResourceActionSync<X, void, XKeys>` (or `@armResourceAction`); for provider-level functions use `ArmProviderActionSync<>`.
- If the owning resource is itself unregistered, register it first (see register-resource); the function is then fixed with it.
- POST missing: add the action matching the swagger operation for those versions.

**provider-or-resource-operation.** Yes when a `provider-or-resource-operation` violation is on the POST itself (resolving it makes the POST a resource/provider action); Unknown when the violation is only on related paths.

**Prevention.** Covered by `provider-or-resource-operation` for unattached POSTs; missing POSTs need a swagger-parity check.

<a id="resource-name"></a>
### Resource name constraint differs

*21 issues · size 🟢 simple*

**What it means.** Bicep's `name` constraint for the resource differs from what TypeSpec produces (literal singleton names, or type-name casing).

**How to fix.**

- Literal names: mark the resource `@singleton("<name>")`; for several allowed literals, type the key parameter as a union of literals.
- Casing: make the key `SegmentName`/`@segment` casing match the published path.

**provider-or-resource-operation.** Not covered by `provider-or-resource-operation`.

**Prevention.** New rule: when the instance path's name segment is a literal, the resource must be `@singleton` with that literal.

<a id="scope"></a>
### Deployment scopes differ

*15 issues · size 🟢 simple*

**What it means.** Bicep's readable/writable scopes come from the scopes (tenant, management group, subscription, resource group, extension) at which the GET/PUT paths exist. TypeSpec attaches GET/PUT to the resource at a different set of scopes, or doesn't attach them at all.

**How to fix.**

- Attach the missing GET/PUT to the resource's interface (`ArmResourceRead`, `ArmResourceCreateOrReplaceAsync`), or add the scope variant (`Extension.ScopeParameter`, `@subscriptionResource`, `@tenantResource`, resource-group default).
- Where TypeSpec declares a scope the swagger doesn't, remove it or confirm the swagger change is intended.

**provider-or-resource-operation.** Related `provider-or-resource-operation` violations are shown when present (verdict Unknown).

**Prevention.** New rule: a resource with a PUT at a scope must also have a GET at that scope; resource GET/PUT should be attached to the resource (subset of `provider-or-resource-operation`).

<a id="wrong-model"></a>
### Operation attached to the wrong resource model

*20 issues · size 🟢 simple*

**What it means.** A Bicep resource's body comes from a model that belongs to another resource: the operation is attached to (or returns) the wrong resource model in TypeSpec, so `resolveArmResources` reports that model's properties for this type.

**How to fix.**

- Give the resource its own model (`model X is ProxyResource<XProperties>` with the correct segment) and make its GET/PUT use it via the resource's `@armResourceOperations` interface.
- If the operation is really an action on another resource (e.g. a `test…` or `…/certificates` PUT that is not a resource), declare it as an action instead.

**provider-or-resource-operation.** Partially covered: `provider-or-resource-operation` flags operations not attached to a resource, but not operations attached to the wrong one.

**Prevention.** New check: a resource GET/PUT response/request model must be the resource's own model (operation route type == model resource type).

<a id="function-versioning"></a>
### Resource action missing from some TypeSpec versions

*1 issue · size 🟢 simple*

**What it means.** The action is declared on the right resource, but the version projection for these api-versions doesn't include it, while Bicep (from the swagger) has the function in those versions.

**How to fix.**

- Fix `@added`/`@removed` on the action and its request/response models so the projection matches the swagger for those versions.

**provider-or-resource-operation.** n/a (versioning).

**Prevention.** A swagger-vs-TypeSpec per-version operation parity check (the comparison already done by `tsp compile` + swagger diff) catches this.

<a id="properties"></a>
### Resource body properties differ

*1 issue · size 🟡 moderate*

**What it means.** The resource body differs from Bicep: top-level envelope properties (identity, sku, etag, kind, zones, plan, extendedLocation, …) or the `properties` bag for specific api-versions.

**How to fix.**

- Add or remove envelope spreads (`...ManagedServiceIdentityProperty`, `...ResourceSkuProperty`, `...EntityTagProperty`, `...ExtendedLocationProperty`, `...ResourceKindProperty`, `...AvailabilityZonesProperty`, `...ResourcePlanProperty`).
- For `properties`-bag drift, fix `@added`/`@removed`/`@renamedFrom` on the listed properties so each version's projection matches that version's swagger.

**provider-or-resource-operation.** Not covered by `provider-or-resource-operation`.

**Prevention.** Swagger diff of TypeSpec output against the last hand-written swagger per version during conversion (existing breaking-change tooling).

<a id="library-namespace-drop"></a>
### Resource model declared in a library namespace (dropped by versioned resolveArmResources)

*1 issue · size 🟢 simple*

**What it means.** The operations are in the RP namespace, but the resource model is declared in a versioned `@armLibraryNamespace` (e.g. `LiftrBase.Storage`). Unversioned `resolveArmResources` returns the resource; every per-version call drops it, even though the RP versions map the library version with `@useDependency`.

**How to fix.**

- Spec: declare the resource model in the RP namespace (shared property models can stay in the library namespace).
- Library (tracked separately): versioned `resolveArmResources` should follow `@useDependency` into `@armLibraryNamespace` resource models.

**provider-or-resource-operation.** Not reported by `provider-or-resource-operation` (which runs unversioned). Candidate check: ARM resource models must be declared in the `@armProviderNamespace`.

**Prevention.** New lint rule: resource models (and their operations) must be declared in the RP namespace. Library test: a resource model in a versioned library namespace appears in every versioned result.

<a id="generator-function-owner"></a>
### Action attached to an ancestor resource (path has an unmodeled resource)

*38 issues · size 🟡 moderate*

**What it means.** The POST is declared as an action on an ancestor resource, but its path continues through resource segments (e.g. `users/{userId}/confirmations/password/send` is a `users` action in TypeSpec; Bicep has a `users/confirmations` function). The intermediate resource is not modeled, so the action is attached to the wrong resource.

**How to fix.**

- Encoding fix (API-neutral): model the intermediate resource (often a singleton, e.g. `@singleton("default")`) and declare the action on it with `ArmResourceActionSync`/`ArmResourceActionAsync`.
- Same family as provider-or-resource-operation `wrong-resource`: the action path must equal the owning resource instance path plus the action name.

**provider-or-resource-operation.** Rule gap: provider-or-resource-operation does not flag actions whose path has resource segments after the decorated resource.

**Prevention.** New check (proposed `action-path-matches-resource`): a resource action's path must be `<resource instance path>/<action>`.

## 📚 Library changes

The specs are correct; `resolveArmResources` (typespec-azure-resource-manager) must change.

<a id="parameterized-type"></a>
### Resource type segment is an enum-valued path parameter (needs library/emitter design)

*5 issues · size 🔴 complex*

**What it means.** The resource's type segment is a path parameter (e.g. DNS `dnsZones/{zoneName}/{recordType}/{relativeRecordSetName}`, where `recordType` is A, AAAA, CNAME, ...; `zoneName` is just the parent zone name). resolveArmResources returns no resource for these operations. The Bicep generator (`parseResourceTypes` in bicep-types-az `src/autorest.bicep/src/resources.ts`) requires such a parameter to be an enum and emits one resource type per value (`dnsZones/A`, `dnsZones/CNAME`, ...).

**How to fix.**

- Needs a library/emitter design decision (tracked as a design issue) before editing specs:
- (a) Model each literal value as its own ARM resource (one model per record type with `@segment("A")` etc., sharing a base properties model). This changes operation ids/SDK shape; check SDK impact.
- (b) Add ARM library support for an enum-valued type segment, and have resolveArmResources expand it to one resource per value; specs then only need to constrain the parameter to an enum/union.

**provider-or-resource-operation.** Rule gap: not flagged by provider-or-resource-operation.

**Prevention.** Extend provider-or-resource-operation (or a new rule) to flag GET/PUT whose resource type segment is a path parameter.

## ⚙️ Bicep emitter changes

The metadata is sufficient; a Bicep emitter built on `resolveArmResources` needs a mapping or filter rule. No spec change.

<a id="generator-multi-schema"></a>
### Mapping: one resource type, different schemas per scope

*2 issues · size —*

**What it means.** The same resource type is declared at several scopes with different body models. Bicep's swagger-based generator keeps a single schema per type, so the TypeSpec metadata (which is correct) disagrees with Bicep for some scopes.

**How to fix.**

- No spec change. Emitter mapping: decide a rule (union of bodies, or per-scope types) and document it; the metadata already carries the per-scope models.

**provider-or-resource-operation.** n/a

<a id="generator-patch-scope"></a>
### Mapping: PATCH-only resources are writable

*1 issue · size —*

**What it means.** Bicep marks a resource writable at a scope where only PATCH exists. The metadata is present; the generator needs the rule writable = PUT ∪ PATCH scopes.

**How to fix.**

- Generator mapping rule; no spec change.

**provider-or-resource-operation.** n/a

<a id="generator-filter"></a>
### TypeSpec-only resources removed by a clear filter rule

*35 issues · size —*

**What it means.** resolveArmResources returns resources Bicep doesn't emit (no lifecycle ops, list/read-only, parameterized types). A clear filter (keep resources with a PUT, or GET-only resources Bicep keeps as `existing`) removes them.

**How to fix.**

- Generator filter rule; no spec change.

**provider-or-resource-operation.** n/a

<a id="generator-filter-unclear"></a>
### TypeSpec-only resources with no clear filter rule

*7 issues · size —*

**What it means.** TypeSpec has GET and PUT for a resource Bicep doesn't emit for that version. No simple filter explains it; the Bicep generator may exclude it explicitly, or Bicep's readme tag omits it.

**How to fix.**

- Confirm the Bicep exclusion; the generator may need an explicit exclusion list.

**provider-or-resource-operation.** n/a

<a id="generator-stricter-name"></a>
### TypeSpec name stricter than Bicep (discuss with the Bicep team)

*6 issues · size —*

**What it means.** TypeSpec constrains the resource name to literal(s) where Bicep allows any string. Bicep output would become stricter (usually more correct).

**How to fix.**

- No spec change yet. Needs a decision with the Bicep team: accept the stricter (wire-accurate) Bicep type, or relax names in the generator. Tracked as a Bicep discussion issue.

**provider-or-resource-operation.** n/a

<a id="generator-body-source"></a>
### Mapping: body comes from PUT request + GET response, not the resource model

*8 issues · size —*

**What it means.** Bicep has no body for this resource (the swagger PUT has no request body and there is no instance GET), while the TypeSpec resource model has properties. The generator must take the body from the PUT request / GET response, not from the resource model.

**How to fix.**

- No spec change. Generator mapping: Bicep body = PUT request body ∪ instance GET response; when both are absent, emit no body.

**provider-or-resource-operation.** n/a

<a id="generator-casing"></a>
### Provider namespace casing differs (case-insensitive)

*1 issue · size —*

**What it means.** Only the casing of the provider namespace differs between the TypeSpec type and the Bicep type (Bicep takes the casing from the published swagger path; TypeSpec uses `@armProviderNamespace`). ARM types are case-insensitive.

**How to fix.**

- No spec change. The generator either keeps the published Bicep casing for existing types or accepts the canonical `@armProviderNamespace` casing.

**provider-or-resource-operation.** n/a

<a id="generator-function-name"></a>
### Function named after the operation, not the @action segment

*1 issue · size —*

**What it means.** The action exists in TypeSpec, but its `@action("…")` path segment differs from the operation name. Bicep (from swagger) names the function after the operation (operationId suffix), so comparing by path segment misses it.

**How to fix.**

- No spec change. Generator mapping: name Bicep functions after the operation name, which is in the operation metadata.

**provider-or-resource-operation.** n/a

## ⏸ Missing APIs (not covered by TypeSpec)

TypeSpec does not describe the API: no TypeSpec project, Bicep api-versions older than the TypeSpec conversion, or a resource still only in hand-written swagger. Bicep keeps generating these from swagger until TypeSpec covers them.

<a id="swagger-fallback"></a>
### TypeSpec registers no resources: Bicep generates from swagger

*6 issues · size —*

**What it means.** The TypeSpec project compiles and has operations, but registers no resources at all (common in Microsoft.Network-family specs such as FrontDoor and TrafficManager, which declare operations with custom/legacy templates). `resolveArmResources` returns nothing, so the Bicep generator should fall back to the swagger for the whole folder.

**How to fix.**

- Bicep: none; keep swagger-based generation for this folder.
- Optional, to enable metadata-based generation: register every resource (the provider-or-resource-operation rule lists each unregistered operation). This is a larger, API-neutral change best done in one PR per spec.

**provider-or-resource-operation.** provider-or-resource-operation flags the operations; no new rule needed.

<a id="no-typespec"></a>
### No TypeSpec project

*104 issues · size —*

**What it means.** No ARM TypeSpec project generates the swagger Bicep uses for this folder. Nothing to fix in TypeSpec until the service converts.

**How to fix.**

- Out of scope for spec fixes; track as conversion backlog.

**provider-or-resource-operation.** n/a

<a id="version-not-in-typespec"></a>
### Bicep api-versions not in TypeSpec

*170 issues · size —*

**What it means.** Bicep generates these api-versions from hand-written swagger that predates the TypeSpec conversion. TypeSpec doesn't describe them, so Bicep must keep generating them from swagger (hybrid).

**How to fix.**

- None in TypeSpec.

**provider-or-resource-operation.** n/a

<a id="version-not-in-owning-project"></a>
### Version not in the TypeSpec project that defines the resource

*78 issues · size —*

**What it means.** The Bicep folder correlates with several TypeSpec projects. The Bicep api-version exists in one of them, but not in the project that defines this resource, so this resource in that version is still swagger-generated.

**How to fix.**

- None in TypeSpec (out of scope), unless the version should be added to the owning project.

**provider-or-resource-operation.** n/a

<a id="add-resource"></a>
### Resource not in TypeSpec (still only in hand-written swagger)

*5 issues · size —*

**What it means.** The resource is still defined only in a hand-written swagger file that Bicep includes for this api-version; the TypeSpec project doesn't declare it at all. These are incomplete TypeSpec conversions (hybrid swagger + TypeSpec).

**How to fix.**

- Add the resource model, properties and `@armResourceOperations` interface to the TypeSpec project, converting from the listed swagger (tsp-client convert can scaffold it), with `@added` for its first version.
- Emit the swagger from TypeSpec and remove the hand-written file from the readme tag for the TypeSpec-covered versions.

**provider-or-resource-operation.** Not covered by `provider-or-resource-operation` (nothing to lint: the operations aren't in TypeSpec).

**Prevention.** Readme/CI check: an api-version tag for a TypeSpec project must not also pull in hand-written swagger files that define ARM resources.

<a id="handwritten-swagger"></a>
### Bicep version generated from hand-written swagger, not TypeSpec output

*4 issues · size —*

**What it means.** TypeSpec has this api-version, but the Bicep types for it are generated from a hand-written swagger file (the readme tag Bicep uses still points to it), so the TypeSpec output and Bicep legitimately differ.

**How to fix.**

- None in TypeSpec. Point the readme tag at the TypeSpec-generated swagger once it is complete, then re-compare.

**provider-or-resource-operation.** n/a

## ℹ️ No Bicep impact

Operations the resolver drops where Bicep has no resource or function. Listed for completeness only.

<a id="no-bicep-impact"></a>
### Operations dropped by resolveArmResources with no Bicep resource/function

*248 issues · size —*

**What it means.** Operations resolveArmResources drops or can't associate, where Bicep has no corresponding resource or function. They don't affect Bicep parity.

**How to fix.**

- None for Bicep.

**provider-or-resource-operation.** n/a
