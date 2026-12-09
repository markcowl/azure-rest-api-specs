# API-neutral fix plan: `provider-or-resource-operation` findings

Plan for fixing all findings in the [categorized report](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md) (source commit `8e8e976d`) without changing any service API. Covers 130 specs and 693 findings (667 rule diagnostics plus 26 supplementary-audit entries for 14 operations; some audit operations appear under two categories), grouped by priority tier (P0: latest api-version added on/after 2026-07-01; P1: 2026-01-01 - 2026-06-30; P2: earlier). Rule: [Azure/typespec-azure#6221](https://github.com/Azure/typespec-azure/pull/6221).

Per-spec suggestions are generated heuristically from the findings, registered-resource inventories (`resources.csv`) and model declarations; every spec section lists the open questions that need an owner decision. Treat "Suggested fix" as a starting point, not a final change.

## What "API-neutral" means here

1. Recompile the spec (`npx tsv <project>` / `tsp compile`) and confirm **zero diff** in every generated `openapi.json` (all api-versions). Spec CI enforces this.
2. Prefer adding decorators (`@providerOperation`, `@armResourceAction(R)`, registration decorators) over swapping operation or resource templates: decorators only change library metadata; templates can change parameters, responses, `allOf` and `x-ms-*` output.
3. Regenerate at least one management SDK (.NET mgmt is the most sensitive, since it consumes ARM resource metadata) and review the API surface diff. OpenAPI-neutral changes can still move operations between SDK resource/collection classes.
4. Keep existing `#suppress` justifications; add `#suppress "@azure-tools/typespec-azure-core/no-private-usage"` where a Private registration decorator is used (see L1).

## Recipe catalog

### A - Provider operation
Operation has no owning resource (subscription/tenant/location-level POST or GET returning non-resource data). Add `@providerOperation`. State-only; no emit effect.
```tsp
@providerOperation
@post
checkNameAvailability(...): CheckNameAvailabilityResponse | ErrorResponse;
```

### B - Unregistered resource model
The operation already references the model (via a template or decorator) but the model is not registered, so `getArmResources` does not return it.

- **B1 - Register a shared local template.** The model already `is` a spec-local template (e.g. `ProxyResourceShared`). Add the registration decorator to the template once; all models using it register with no shape change.
- **B2 - Register via a template that keeps the existing base.** Decorators do not flow through `extends`, but there is no need to change the base: declare a spec-local template that `extends` the current base and carries the registration decorator, then make the model `is` that template with its existing body. `allOf` still references the original base. (Putting the decorator directly on the model is equivalent for a single model.)
  ```tsp
  #suppress "@azure-tools/typespec-azure-core/no-private-usage" "Legacy resource registration"
  @Azure.ResourceManager.Private.armResourceInternal(Properties)
  model LegacyProxyResource<Properties extends {}> extends Foundations.ProxyResource {}

  @Azure.ResourceManager.Legacy.customAzureResource
  model ConfigData is LegacyProxyResource<ConfigDataProperties> { ...existing body... }
  ```
- **B2w - Writable `name`.** `armResourceInternal`, the standard templates and `@armVirtualResource` seal `name` to read-only, adding `readOnly: true` to OpenAPI. Put `@Azure.ResourceManager.Private.armResourceWithParameter(Properties, "<segment>", "<keyName>")` on the template instead; it skips sealing. This is the pattern the library uses for `CommonTypes.NspConfigurationResource` (`lib/common-types/nsp-operations.tsp`) and the private endpoint/link templates.
- **B3v - Parent in a different provider namespace.** Declare an `@armVirtualResource("Other.Namespace")` stub for the parent and register this spec's child with `@parentResource(Stub)`.
  ```tsp
  @armVirtualResource("Microsoft.Web")
  model Site { @key("siteName") @segment("sites") @path name: string; }
  ```
- **B3l - Parent in the same provider namespace, defined in another spec.** Do not use a virtual resource. Register the child/target model locally and expose operations through `Azure.ResourceManager.Legacy.LegacyOperations<ParentParameters, ResourceTypeParameter>` (or `RoutedOperations` for static routes), passing the parent's path parameters; operations are associated with the registered model through `@legacyResourceOperation`.
  ```tsp
  alias AnnotationOps = Azure.ResourceManager.Legacy.LegacyOperations<
    { ...ApiVersionParameter; ...SubscriptionIdParameter; ...ResourceGroupParameter; ...Azure.ResourceManager.Legacy.Provider; @path @segment("components") resourceName: string; },
    { @path @segment("Annotations") annotationId: string; }
  >;
  ```
- **B4 - Network security perimeter configuration.** Follow the [NSP sample](https://github.com/Azure/typespec-azure/blob/main/packages/samples/specs/resource-manager/resource-types/nsp/main.tsp): `model NspConfig is Azure.ResourceManager.NspConfiguration;` (registered, writable name preserved) with `Azure.ResourceManager.NspConfigurations<NspConfig>.Read/ListByParent<Parent>`; `reconcile` becomes an action on that model. `CommonTypes.NetworkSecurityPerimeterConfiguration` used directly as a response model is not registered.

### C - Missing operation decorator
Resource is registered but the hand-written operation has no association. Add `@armResourceRead/CreateOrUpdate/Update/Delete/List/Action(R)` matching the route; no OpenAPI effect.

### D - Needs review
The rule could not determine the category from the route/response. Suggestion is derived by matching the route against registered instance/collection paths; unmatched routes require an owner decision (register the resource, B3l/B3v for parents owned by another spec, or A).

### E - Wrong resource / wrong lifecycle decorator, E0 - non-resource model referenced
- **E**: re-point the decorator to the child resource (`@armResourceList(Child)` instead of `@armResourceAction(Parent)`), or the correct lifecycle (`@armResourceUpdate` for PATCH). Prefer changing the decorator over the template.
- **E0**: decorator/template references a list, status, page, or base model (`OperationStatus`, `Core.Page<>`, literally `ProxyResource`). Point it at the real resource or use A.

## Cross-cutting library questions

- **L1 - Public legacy registration.** B1/B2/B2w require Private decorators on a spec-local template. See *Proposed library additions* below and [Azure/typespec-azure#6295](https://github.com/Azure/typespec-azure/issues/6295).
- **L2 - NSP.** AppConfiguration uses `CommonTypes.NetworkSecurityPerimeterConfiguration` directly; Monitor already has a registered `NspConfigurationResource` model but its legacy operations return the common-types model. Moving to the NSP sample pattern may change response `$ref`s from common-types to a local definition: confirm whether that is acceptable or whether the library should offer an NSP operations template that keeps the common-types `$ref`.
- **L3 - `extends` templates.** `extends GenericResource`/`extends ProxyResource` silently skips registration. Should the rule (or a separate rule) flag this with a targeted message pointing at the B2 template pattern?
- **L4 - GET sub-views.** `use-operation-decorator` accepts `@armResourceAction` on GET. Confirm this is the preferred pattern for `/logs`, `/status`, `/keys`-style GETs versus `@providerOperation` or a singleton child resource.
- **L5 - Parents owned by another spec.** Same provider namespace → B3l (`LegacyOperations`/`RoutedOperations`); different namespace → B3v (`@armVirtualResource`). Confirm the SDK behavior of resources registered only through legacy routed operations in a spec that does not own the parent type.
- **L6 - HEAD.** No lifecycle decorator for HEAD existence checks; confirm `@armResourceRead` vs `@armResourceAction`.
- **L7 - SDK impact.** Registering previously unregistered resources changes ARM metadata consumed by mgmt SDK generators (resource/collection detection). Need SDK owner sign-off that this is acceptable or gated behind regeneration review.

## Proposed library additions

Tracked in [Azure/typespec-azure#6295](https://github.com/Azure/typespec-azure/issues/6295). Both a decorator and templates are needed. TypeSpec cannot `extends` a template parameter (`model Reg<B extends {}> extends B` fails with `extend-model`), so no single library template covers every base. The decorator handles the long tail; templates make the common bases a one-line change.

| # | Addition | Purpose | Evidence |
|---|---|---|---|
| 1 | `@Legacy.armResourceRegistration(properties, { segment?, keyName?, sealName? })` | Public, emit-neutral wrapper over `armResourceInternal` / `armResourceWithParameter`; usable on a model or a spec-local `extends` template; no `no-private-usage` suppression | All B1/B2/B2w (64 models, 29+ specs) |
| 2 | `Legacy.RegisteredProxyResource<Properties, ...>` | `extends` `Foundations.ProxyResource` / common-types `ProxyResource` and registers; `allOf` unchanged | 6 specs, 10 models |
| 3 | `Legacy.RegisteredResource<Properties, ...>` | Same for `Foundations.Resource` / common-types `Resource` | 7 specs, 14 models |
| 4 | `Legacy.RegisteredTrackedResource<Properties, ...>` | Same for `Foundations.TrackedResource` / common-types `TrackedResource` | Converted tracked resources |
| 5 | Writable-name variants of 2-4 (or a `WritableName` template parameter) | Registers without sealing `name` (like `NspConfigurationResource`) | B2w: 9 models |
| 6 | NSP operations option that keeps the common-types `$ref` | Lets Monitor/AppConfiguration use registered NSP models API-neutrally | L2 |
| 7 | Optional diagnostic for unregistered `extends` / `@customAzureResource` models used by resource operations | Points authors at #1-#5 | L3 |

Open questions are listed in the issue: whether templates own `properties`, naming and namespace (`Legacy` vs `Azure.ResourceManager`), and whether templates ship in the library or only in documentation.

## Summary

| Recipe | Operations |
|---|---|
| A | 237 |
| B2 | 183 |
| D | 80 |
| C | 43 |
| B3l | 35 |
| E | 34 |
| B2w | 30 |
| B1 | 17 |
| Q | 12 |
| B4 | 12 |
| E0 | 8 |
| B | 1 |
| B3v | 1 |

Specs with open questions: 87 of 130.

## Template opportunities

Specs where two or more unregistered models share the same base, so one spec-local registering template (B1/B2) fixes all of them. Shapes that recur across specs are candidates for a library template (L1).

| Spec | Shared base | Models | Writable name |
|---|---|---|---|
| frontdoor/resource-manager/Microsoft.Network/FrontDoor | `Resource` | `Experiment`, `FrontDoor`, `WebApplicationFirewallPolicy` | no |
| recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup | `Resource` | `ProtectableContainerResource`, `WorkloadProtectableItemResource`, `RPExtendedInfoResource` | no |
| consumption/resource-manager/Microsoft.Consumption/Consumption | `Foundations.Resource` | `ReservationSummary`, `ReservationDetail`, `ReservationTransaction`, `ModernReservationTransaction` | no |
| consumption/resource-manager/Microsoft.Consumption/Consumption | `Foundations.ProxyResource` | `EventSummary`, `LotSummary` | no |
| compute/resource-manager/Microsoft.Compute/Compute/Compute | `SubResourceReadOnly` | `VirtualMachineScaleSetExtension`, `VirtualMachineScaleSetVMExtension` | yes (B2w) |
| trafficmanager/resource-manager/Microsoft.Network/TrafficManager | `ProxyResource` | `Endpoint`, `HeatMapModel`, `TrafficManagerGeographicHierarchy`, `UserMetricsModel` | no |
| sql/resource-manager/Microsoft.Sql/SQL | `ProxyResourceWithWritableName` | `FirewallRule`, `IPv6FirewallRule` | yes (B2w) |
| solutions/resource-manager/Microsoft.Solutions/Solutions | `GenericResource` | `Application`, `ApplicationDefinition` | no |
| migrate/resource-manager/Microsoft.OffAzure/OffAzure | `BaseResource` | `ExportImportedMachinesJob`, `ImportMachinesJob` | no |

Bases shared across specs:

| Base | Writable name | Specs | Models |
|---|---|---|---|
| `Foundations.ProxyResource` | no | 4 | 5 |
| `Resource` | no | 3 | 7 |
| `CommonTypes.Resource` | no | 2 | 2 |
| `is ScheduledActionResource` | no | 2 | 2 |
| `Foundations.Resource` | no | 2 | 5 |
| `ProxyResource` | no | 2 | 5 |

Suggested sequencing: (1) settle L1/L2 (they change the recipe for ~300 findings); (2) land mechanical A and C fixes per spec; (3) B fixes with recompile + SDK diff review; (4) D/E items after owner answers.

## Priority 0 specs (62)

### frontdoor/resource-manager/Microsoft.Network/FrontDoor

- Priority: **P0** · latest `2026-04-01` (added 2026-09-14) · 35 findings (Unregistered resource: 35) · registered resources: 0 (+6 after recipe B) · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Resource models to fix**

| Model | Current shape | Ops | Recipe | Suggested API-neutral fix |
|---|---|---|---|---|
| [`Experiment`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/Experiment.tsp#L22) | extends:Resource,parentResource | 7 | B2 | Register without changing the base: declare `model Experiment is <Template><Props> { ...existing body }` where the template `extends Resource` and carries `@Azure.ResourceManager.Private.armResourceInternal(Props)` (`allOf` stays `Resource`), or put `@Azure.ResourceManager.Private.armResourceInternal(Props)` directly on the model. |
| [`FrontDoor`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/FrontDoor.tsp#L20) | extends:Resource | 7 | B2 | Register without changing the base: declare `model FrontDoor is <Template><Props> { ...existing body }` where the template `extends Resource` and carries `@Azure.ResourceManager.Private.armResourceInternal(Props)` (`allOf` stays `Resource`), or put `@Azure.ResourceManager.Private.armResourceInternal(Props)` directly on the model. |
| [`FrontendEndpoint`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/FrontendEndpoint.tsp#L22) | extends:BasicResourceWithSettableIDName,parentResource | 4 | B2w | Register without changing the base: declare `model FrontendEndpoint is <Template><Props> { ...existing body }` where the template `extends BasicResourceWithSettableIDName` and carries `@Azure.ResourceManager.Private.armResourceWithParameter(Props, "<segment>", "<keyName>")` (does not seal `name` to read-only) (`allOf` stays `BasicResourceWithSettableIDName`), or put `@Azure.ResourceManager.Private.armResourceWithParameter(Props, "<segment>", "<keyName>")` (does not seal `name` to read-only) directly on the model. |
| [`Profile`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/Profile.tsp#L20) | extends:ResourcewithSettableName | 7 | B2w | Register without changing the base: declare `model Profile is <Template><Props> { ...existing body }` where the template `extends ResourcewithSettableName` and carries `@Azure.ResourceManager.Private.armResourceWithParameter(Props, "<segment>", "<keyName>")` (does not seal `name` to read-only) (`allOf` stays `ResourcewithSettableName`), or put `@Azure.ResourceManager.Private.armResourceWithParameter(Props, "<segment>", "<keyName>")` (does not seal `name` to read-only) directly on the model. |
| [`RulesEngine`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/RulesEngine.tsp#L22) | extends:BasicResource,parentResource | 4 | B2 | Register without changing the base: declare `model RulesEngine is <Template><Props> { ...existing body }` where the template `extends BasicResource` and carries `@Azure.ResourceManager.Private.armResourceInternal(Props)` (`allOf` stays `BasicResource`), or put `@Azure.ResourceManager.Private.armResourceInternal(Props)` directly on the model. |
| [`WebApplicationFirewallPolicy`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/WebApplicationFirewallPolicy.tsp#L20) | extends:Resource | 6 | B2 | Register without changing the base: declare `model WebApplicationFirewallPolicy is <Template><Props> { ...existing body }` where the template `extends Resource` and carries `@Azure.ResourceManager.Private.armResourceInternal(Props)` (`allOf` stays `Resource`), or put `@Azure.ResourceManager.Private.armResourceInternal(Props)` directly on the model. |

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Unregistered resource | GET | [Experiments.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/Experiment.tsp#L40) `[resourceGroup] Microsoft.Network/NetworkExperimentProfiles/{profileName}/Experiments/{experimentName}` | B2 | Register `Experiment` (see model table) |
| Unregistered resource | PUT | [Experiments.createOrUpdate](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/Experiment.tsp#L49) `[resourceGroup] Microsoft.Network/NetworkExperimentProfiles/{profileName}/Experiments/{experimentName}` | B2 | Register `Experiment` (see model table) |
| Unregistered resource | PATCH | [Experiments.update](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/Experiment.tsp#L72) `[resourceGroup] Microsoft.Network/NetworkExperimentProfiles/{profileName}/Experiments/{experimentName}` | B2 | Register `Experiment` (see model table); then add `@armResourceUpdate(Experiment)` |
| Unregistered resource | DELETE | [Experiments.delete](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/Experiment.tsp#L91) `[resourceGroup] Microsoft.Network/NetworkExperimentProfiles/{profileName}/Experiments/{experimentName}` | B2 | Register `Experiment` (see model table) |
| Unregistered resource | GET | [Experiments.listByProfile](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/Experiment.tsp#L105) `[resourceGroup] Microsoft.Network/NetworkExperimentProfiles/{profileName}/Experiments` | B2 | Register `Experiment` (see model table) |
| Unregistered resource | GET | [Experiments.getLatencyScorecards](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/Experiment.tsp#L118) `[resourceGroup] Microsoft.Network/NetworkExperimentProfiles/{profileName}/Experiments/{experimentName}/latencyScorecard` | B2 | Register `Experiment` (see model table) |
| Unregistered resource | GET | [Experiments.getTimeseries](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/Experiment.tsp#L133) `[resourceGroup] Microsoft.Network/NetworkExperimentProfiles/{profileName}/Experiments/{experimentName}/timeseries` | B2 | Register `Experiment` (see model table) |
| Unregistered resource | GET | [FrontDoors.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/FrontDoor.tsp#L36) `[resourceGroup] Microsoft.Network/frontDoors/{frontDoorName}` | B2 | Register `FrontDoor` (see model table) |
| Unregistered resource | PUT | [FrontDoors.createOrUpdate](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/FrontDoor.tsp#L44) `[resourceGroup] Microsoft.Network/frontDoors/{frontDoorName}` | B2 | Register `FrontDoor` (see model table) |
| Unregistered resource | DELETE | [FrontDoors.delete](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/FrontDoor.tsp#L65) `[resourceGroup] Microsoft.Network/frontDoors/{frontDoorName}` | B2 | Register `FrontDoor` (see model table) |
| Unregistered resource | GET | [FrontDoors.listByResourceGroup](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/FrontDoor.tsp#L75) `[resourceGroup] Microsoft.Network/frontDoors` | B2 | Register `FrontDoor` (see model table) |
| Unregistered resource | GET | [FrontDoors.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/FrontDoor.tsp#L84) `[subscription] Microsoft.Network/frontDoors` | B2 | Register `FrontDoor` (see model table); then add `@armResourceList(FrontDoor)` |
| Unregistered resource | POST | [FrontDoors.validateCustomDomain](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/FrontDoor.tsp#L93) `[resourceGroup] Microsoft.Network/frontDoors/{frontDoorName}/validateCustomDomain` | B2 | Register `FrontDoor` (see model table) |
| Unregistered resource | POST | [FrontDoors.purgeContent](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/FrontDoor.tsp#L105) `[resourceGroup] Microsoft.Network/frontDoors/{frontDoorName}/purge` | B2 | Register `FrontDoor` (see model table) |
| Unregistered resource | GET | [FrontendEndpoints.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/FrontendEndpoint.tsp#L39) `[resourceGroup] Microsoft.Network/frontDoors/{frontDoorName}/frontendEndpoints/{frontendEndpointName}` | B2w | Register `FrontendEndpoint` (see model table) |
| Unregistered resource | GET | [FrontendEndpoints.listByFrontDoor](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/FrontendEndpoint.tsp#L45) `[resourceGroup] Microsoft.Network/frontDoors/{frontDoorName}/frontendEndpoints` | B2w | Register `FrontendEndpoint` (see model table) |
| Unregistered resource | POST | [FrontendEndpoints.enableHttps](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/FrontendEndpoint.tsp#L56) `[resourceGroup] Microsoft.Network/frontDoors/{frontDoorName}/frontendEndpoints/{frontendEndpointName}/enableHttps` | B2w | Register `FrontendEndpoint` (see model table) |
| Unregistered resource | POST | [FrontendEndpoints.disableHttps](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/FrontendEndpoint.tsp#L70) `[resourceGroup] Microsoft.Network/frontDoors/{frontDoorName}/frontendEndpoints/{frontendEndpointName}/disableHttps` | B2w | Register `FrontendEndpoint` (see model table) |
| Unregistered resource | GET | [Profiles.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/Profile.tsp#L44) `[resourceGroup] Microsoft.Network/NetworkExperimentProfiles/{profileName}` | B2w | Register `Profile` (see model table) |
| Unregistered resource | PUT | [Profiles.createOrUpdate](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/Profile.tsp#L53) `[resourceGroup] Microsoft.Network/NetworkExperimentProfiles/{profileName}` | B2w | Register `Profile` (see model table) |
| Unregistered resource | PATCH | [Profiles.update](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/Profile.tsp#L76) `[resourceGroup] Microsoft.Network/NetworkExperimentProfiles/{profileName}` | B2w | Register `Profile` (see model table); then add `@armResourceUpdate(Profile)` |
| Unregistered resource | DELETE | [Profiles.delete](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/Profile.tsp#L95) `[resourceGroup] Microsoft.Network/NetworkExperimentProfiles/{profileName}` | B2w | Register `Profile` (see model table) |
| Unregistered resource | GET | [Profiles.listByResourceGroup](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/Profile.tsp#L109) `[resourceGroup] Microsoft.Network/NetworkExperimentProfiles` | B2w | Register `Profile` (see model table) |
| Unregistered resource | GET | [Profiles.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/Profile.tsp#L120) `[subscription] Microsoft.Network/NetworkExperimentProfiles` | B2w | Register `Profile` (see model table); then add `@armResourceList(Profile)` |
| Unregistered resource | GET | [Profiles.preconfiguredEndpointsList](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/Profile.tsp#L134) `[resourceGroup] Microsoft.Network/NetworkExperimentProfiles/{profileName}/preconfiguredEndpoints` | B2w | Register `Profile` (see model table) |
| Unregistered resource | GET | [RulesEngines.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/RulesEngine.tsp#L39) `[resourceGroup] Microsoft.Network/frontDoors/{frontDoorName}/rulesEngines/{rulesEngineName}` | B2 | Register `RulesEngine` (see model table) |
| Unregistered resource | PUT | [RulesEngines.createOrUpdate](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/RulesEngine.tsp#L48) `[resourceGroup] Microsoft.Network/frontDoors/{frontDoorName}/rulesEngines/{rulesEngineName}` | B2 | Register `RulesEngine` (see model table) |
| Unregistered resource | DELETE | [RulesEngines.delete](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/RulesEngine.tsp#L70) `[resourceGroup] Microsoft.Network/frontDoors/{frontDoorName}/rulesEngines/{rulesEngineName}` | B2 | Register `RulesEngine` (see model table) |
| Unregistered resource | GET | [RulesEngines.listByFrontDoor](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/RulesEngine.tsp#L81) `[resourceGroup] Microsoft.Network/frontDoors/{frontDoorName}/rulesEngines` | B2 | Register `RulesEngine` (see model table) |
| Unregistered resource | GET | [WebApplicationFirewallPolicies.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/WebApplicationFirewallPolicy.tsp#L47) `[resourceGroup] Microsoft.Network/FrontDoorWebApplicationFirewallPolicies/{policyName}` | B2 | Register `WebApplicationFirewallPolicy` (see model table) |
| Unregistered resource | PUT | [WebApplicationFirewallPolicies.createOrUpdate](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/WebApplicationFirewallPolicy.tsp#L54) `[resourceGroup] Microsoft.Network/FrontDoorWebApplicationFirewallPolicies/{policyName}` | B2 | Register `WebApplicationFirewallPolicy` (see model table) |
| Unregistered resource | PATCH | [WebApplicationFirewallPolicies.update](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/WebApplicationFirewallPolicy.tsp#L74) `[resourceGroup] Microsoft.Network/FrontDoorWebApplicationFirewallPolicies/{policyName}` | B2 | Register `WebApplicationFirewallPolicy` (see model table); then add `@armResourceUpdate(WebApplicationFirewallPolicy)` |
| Unregistered resource | DELETE | [WebApplicationFirewallPolicies.delete](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/WebApplicationFirewallPolicy.tsp#L87) `[resourceGroup] Microsoft.Network/FrontDoorWebApplicationFirewallPolicies/{policyName}` | B2 | Register `WebApplicationFirewallPolicy` (see model table) |
| Unregistered resource | GET | [WebApplicationFirewallPolicies.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/WebApplicationFirewallPolicy.tsp#L99) `[resourceGroup] Microsoft.Network/FrontDoorWebApplicationFirewallPolicies` | B2 | Register `WebApplicationFirewallPolicy` (see model table) |
| Unregistered resource | GET | [WebApplicationFirewallPolicies.listBySubscription](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/WebApplicationFirewallPolicy.tsp#L108) `[subscription] Microsoft.Network/FrontDoorWebApplicationFirewallPolicies` | B2 | Register `WebApplicationFirewallPolicy` (see model table); then add `@armResourceList(WebApplicationFirewallPolicy)` |

**Open questions / uncertainty**

- This spec registers **no** resources. Decide whether it owns any resource types (register them locally). For parents owned by another spec: same provider namespace → `Legacy.LegacyOperations`/`RoutedOperations` with the parent's path parameters; different provider namespace → `@armVirtualResource` stub.

### recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup

- Priority: **P0** · latest `2026-11-01` (added 2026-10-29) · 32 findings (Unregistered resource: 9, Provider operation: 3, Needs review: 20) · registered resources: 34 (+2 after recipe B) · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Resource models to fix**

| Model | Current shape | Ops | Recipe | Suggested API-neutral fix |
|---|---|---|---|---|
| [`OperationStatus`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/models.tsp#L2270) | plain-model | 6 | E0 | `OperationStatus` is not a resource; the operation decorator/template likely references the wrong model. Point it at the real resource, or mark the operation `@providerOperation`. |
| [`ProtectableContainerResource`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/models.tsp#L2997) | extends:Resource | 1 | B2 | Register without changing the base: declare `model ProtectableContainerResource is <Template><Props> { ...existing body }` where the template `extends Resource` and carries `@Azure.ResourceManager.Private.armResourceInternal(Props)` (`allOf` stays `Resource`), or put `@Azure.ResourceManager.Private.armResourceInternal(Props)` directly on the model. |
| [`WorkloadProtectableItemResource`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/models.tsp#L3224) | extends:Resource | 1 | B2 | Register without changing the base: declare `model WorkloadProtectableItemResource is <Template><Props> { ...existing body }` where the template `extends Resource` and carries `@Azure.ResourceManager.Private.armResourceInternal(Props)` (`allOf` stays `Resource`), or put `@Azure.ResourceManager.Private.armResourceInternal(Props)` directly on the model. |
| [`RPExtendedInfoResource`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/models.tsp#L5881) | extends:Resource | 1 | B2 | Register without changing the base: declare `model RPExtendedInfoResource is <Template><Props> { ...existing body }` where the template `extends Resource` and carries `@Azure.ResourceManager.Private.armResourceInternal(Props)` (`allOf` stays `Resource`), or put `@Azure.ResourceManager.Private.armResourceInternal(Props)` directly on the model. |

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Unregistered resource | GET | [BulkRestoreOperationStatusesFromCrossTenantVault.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/CrossTenantVaultMappingResource.tsp#L566) `[resourceGroup] Microsoft.RecoveryServices/vaults/{vaultName}/backupCrossTenantVaultMappings/{crossTenantVaultMappingName}/backupFabrics/{fabricName}/operationsStatus/{operationId}` | A | Referenced model `OperationStatus` is not the resource; Async operation status/result endpoint; mark `@providerOperation` |
| Unregistered resource | GET | [BulkRestorePreCheckOperationStatusesFromCrossTenantVault.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/CrossTenantVaultMappingResource.tsp#L604) `[resourceGroup] Microsoft.RecoveryServices/vaults/{vaultName}/backupCrossTenantVaultMappings/{crossTenantVaultMappingName}/backupFabrics/{fabricName}/validateBulkRestoreOperationsStatus/{operationId}` | A | Referenced model `OperationStatus` is not the resource; Async operation status/result endpoint; mark `@providerOperation` |
| Unregistered resource | GET | [ProtectedItemOperationStatusesFromCrossTenantVault.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/CrossTenantVaultMappingResource.tsp#L685) `[resourceGroup] Microsoft.RecoveryServices/vaults/{vaultName}/backupCrossTenantVaultMappings/{crossTenantVaultMappingName}/backupFabrics/{fabricName}/protectionContainers/{containerName}/protectedItems/{protectedItemName}/operationsStatus/{operationId}` | A | Referenced model `OperationStatus` is not the resource; Async operation status/result endpoint; mark `@providerOperation` |
| Unregistered resource | GET | [ValidateOperationStatusFromCrossTenantVault.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/CrossTenantVaultMappingResource.tsp#L935) `[resourceGroup] Microsoft.RecoveryServices/vaults/{vaultName}/backupCrossTenantVaultMappings/{crossTenantVaultMappingName}/backupValidateOperationsStatuses/{operationId}` | A | Referenced model `OperationStatus` is not the resource; Async operation status/result endpoint; mark `@providerOperation` |
| Unregistered resource | GET | [CrossTenantVaultCredentialOperationStatuses.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/CrossTenantVaultMappingResource.tsp#L1157) `[resourceGroup] Microsoft.RecoveryServices/vaults/{vaultName}/backupCrossTenantVaultMappings/{crossTenantVaultMappingName}/vaultCredentials/{certificateName}/operationStatus/{operationId}` | A | Referenced model `OperationStatus` is not the resource; Async operation status/result endpoint; mark `@providerOperation` |
| Unregistered resource | GET | [ProtectionPolicyOperationStatuses.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/ProtectionPolicyResource.tsp#L169) `[resourceGroup] Microsoft.RecoveryServices/vaults/{vaultName}/backupPolicies/{policyName}/operations/{operationId}` | A | Referenced model `OperationStatus` is not the resource; Async operation status/result endpoint; mark `@providerOperation` |
| Unregistered resource | GET | [ProtectableContainers.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L412) `[resourceGroup] Microsoft.RecoveryServices/vaults/{vaultName}/backupFabrics/{fabricName}/protectableContainers` | B2 | Register `ProtectableContainerResource` (see model table); then add Returns a list of child items: register `protectablecontainers` as a child resource (`@parentResource(BackupFabric)`) and use `@armResourceList(Child)`; if items are not individually addressable, `@armResourceAction(BackupFabric)` |
| Unregistered resource | GET | [BackupProtectableItems.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L550) `[resourceGroup] Microsoft.RecoveryServices/vaults/{vaultName}/backupProtectableItems` | B2 | Register `WorkloadProtectableItemResource` (see model table); then add Returns a list of child items: register `backupprotectableitems` as a child resource (`@parentResource(Vault)`) and use `@armResourceList(Child)`; if items are not individually addressable, `@armResourceAction(Vault)` |
| Unregistered resource | GET | [RecoveryPointsExtendedInfo.getRPExtendedInfoOperationResult](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L823) `[resourceGroup] Microsoft.RecoveryServices/vaults/{vaultName}/backupFabrics/{fabricName}/getRPExtendedInfoOperationResult/{operationId}` | B2 | Register `RPExtendedInfoResource` (see model table); then add `@armResourceRead(RPExtendedInfoResource)` |
| Provider operation | POST | [ProtectionIntentOperationGroup.validate](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L32) `[subscription] Microsoft.RecoveryServices/locations/{azureRegion}/backupPreValidateProtection` | A | Add `@providerOperation` |
| Provider operation | POST | [BackupStatus.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L60) `[subscription] Microsoft.RecoveryServices/locations/{azureRegion}/backupStatus` | A | Add `@providerOperation` |
| Provider operation | POST | [FeatureSupport.validate](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L88) `[subscription] Microsoft.RecoveryServices/locations/{azureRegion}/backupValidateFeatures` | A | Add `@providerOperation` |
| Needs review | GET | [BackupProtectionIntent.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L116) `[resourceGroup] Microsoft.RecoveryServices/vaults/{vaultName}/backupProtectionIntents` | D | Returns a list of child items: register `backupprotectionintents` as a child resource (`@parentResource(Vault)`) and use `@armResourceList(Child)`; if items are not individually addressable, `@armResourceAction(Vault)` |
| Needs review | GET | [BackupUsageSummaries.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L151) `[resourceGroup] Microsoft.RecoveryServices/vaults/{vaultName}/backupUsageSummaries` | D | `@armResourceAction(Vault)` (GET sub-view) or `@providerOperation` |
| Needs review | POST | [Jobs.export](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L186) `[resourceGroup] Microsoft.RecoveryServices/vaults/{vaultName}/backupJobsExport` | D | `@armResourceAction(Vault)` |
| Needs review | GET | [BackupProtectedItems.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L216) `[resourceGroup] Microsoft.RecoveryServices/vaults/{vaultName}/backupProtectedItems` | D | Returns a list of child items: register `backupprotecteditems` as a child resource (`@parentResource(Vault)`) and use `@armResourceList(Child)`; if items are not individually addressable, `@armResourceAction(Vault)` |
| Needs review | POST | [OperationOperationGroup.validate](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L250) `[resourceGroup] Microsoft.RecoveryServices/vaults/{vaultName}/backupValidateOperation` | D | `@armResourceAction(Vault)` |
| Needs review | POST | [ValidateOperation.trigger](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L278) `[resourceGroup] Microsoft.RecoveryServices/vaults/{vaultName}/backupTriggerValidateOperation` | D | `@armResourceAction(Vault)` |
| Needs review | GET | [ValidateOperationResults.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L312) `[resourceGroup] Microsoft.RecoveryServices/vaults/{vaultName}/backupValidateOperationResults/{operationId}` | D | Child of `Vault` (+2 segments): register the intermediate child resource with `@parentResource(Vault)`, then decorate |
| Needs review | GET | [ValidateOperationStatuses.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L345) `[resourceGroup] Microsoft.RecoveryServices/vaults/{vaultName}/backupValidateOperationsStatuses/{operationId}` | D | Child of `Vault` (+2 segments): register the intermediate child resource with `@parentResource(Vault)`, then decorate |
| Needs review | GET | [ProtectionContainerRefreshOperationResults.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L374) `[resourceGroup] Microsoft.RecoveryServices/vaults/{vaultName}/backupFabrics/{fabricName}/operationResults/{operationId}` | D | Child of `BackupFabric` (+2 segments): register the intermediate child resource with `@parentResource(BackupFabric)`, then decorate |
| Needs review | POST | [ProtectionContainersOperationGroup.refresh](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L446) `[resourceGroup] Microsoft.RecoveryServices/vaults/{vaultName}/backupFabrics/{fabricName}/refreshContainers` | D | `@armResourceAction(BackupFabric)` |
| Needs review | GET | [BackupOperationResults.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L486) `[resourceGroup] Microsoft.RecoveryServices/vaults/{vaultName}/backupOperationResults/{operationId}` | D | Child of `Vault` (+2 segments): register the intermediate child resource with `@parentResource(Vault)`, then decorate |
| Needs review | GET | [BackupOperationStatuses.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L520) `[resourceGroup] Microsoft.RecoveryServices/vaults/{vaultName}/backupOperations/{operationId}` | D | Child of `Vault` (+2 segments): register the intermediate child resource with `@parentResource(Vault)`, then decorate |
| Needs review | GET | [BackupProtectionContainers.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L585) `[resourceGroup] Microsoft.RecoveryServices/vaults/{vaultName}/backupProtectionContainers` | D | Returns a list of child items: register `backupprotectioncontainers` as a child resource (`@parentResource(Vault)`) and use `@armResourceList(Child)`; if items are not individually addressable, `@armResourceAction(Vault)` |
| Needs review | GET | [DeletedProtectionContainers.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L614) `[resourceGroup] Microsoft.RecoveryServices/vaults/{vaultName}/backupDeletedProtectionContainers` | D | Returns a list of child items: register `backupdeletedprotectioncontainers` as a child resource (`@parentResource(Vault)`) and use `@armResourceList(Child)`; if items are not individually addressable, `@armResourceAction(Vault)` |
| Needs review | POST | [SecurityPINs.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L642) `[resourceGroup] Microsoft.RecoveryServices/vaults/{vaultName}/backupSecurityPIN` | D | `@armResourceAction(Vault)` |
| Needs review | POST | [FetchTieringCost.post](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L676) `[resourceGroup] Microsoft.RecoveryServices/vaults/{vaultName}/backupTieringCost/default/fetchTieringCost` | D | Child of `Vault` (+3 segments): register the intermediate child resource with `@parentResource(Vault)`, then decorate |
| Needs review | GET | [GetTieringCostOperationResult.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L717) `[resourceGroup] Microsoft.RecoveryServices/vaults/{vaultName}/backupTieringCost/default/operationResults/{operationId}` | D | Child of `Vault` (+4 segments): register the intermediate child resource with `@parentResource(Vault)`, then decorate |
| Needs review | GET | [TieringCostOperationStatus.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L745) `[resourceGroup] Microsoft.RecoveryServices/vaults/{vaultName}/backupTieringCost/default/operationsStatus/{operationId}` | D | Child of `Vault` (+4 segments): register the intermediate child resource with `@parentResource(Vault)`, then decorate |
| Needs review | POST | [RecoveryPointsExtendedInfo.getRPExtendedInfo](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L777) `[resourceGroup] Microsoft.RecoveryServices/vaults/{vaultName}/backupFabrics/{fabricName}/getRPExtendedInfo` | D | `@armResourceAction(BackupFabric)` |
| Needs review | GET | [ProtectionContainerRefreshOperationStatuses.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L880) `[resourceGroup] Microsoft.RecoveryServices/vaults/{vaultName}/backupFabrics/{fabricName}/operationsStatus/{operationId}` | D | Child of `BackupFabric` (+2 segments): register the intermediate child resource with `@parentResource(BackupFabric)`, then decorate |

**Open questions / uncertainty**

- Which resource does the operation using `OperationStatus` belong to (if any)?
- `ProtectableContainerResource` has no `@key`/`@segment` name property; registration requires one. Adding `...ResourceNameParameter` may change the emitted `name` property - verify.
- `WorkloadProtectableItemResource` has no `@key`/`@segment` name property; registration requires one. Adding `...ResourceNameParameter` may change the emitted `name` property - verify.
- `RPExtendedInfoResource` has no `@key`/`@segment` name property; registration requires one. Adding `...ResourceNameParameter` may change the emitted `name` property - verify.
- Are `/backupprotectionintents` items under `Vault` addressable child resources (GET by name)?
- GET `/backupusagesummaries` on `Vault`: is it a singleton child resource, a read action, or a provider operation?
- Are `/backupprotecteditems` items under `Vault` addressable child resources (GET by name)?
- Unregistered child type under `Vault` (`/backupvalidateoperationresults/{}`); confirm whether it should be a registered resource.
- Unregistered child type under `Vault` (`/backupvalidateoperationsstatuses/{}`); confirm whether it should be a registered resource.
- Unregistered child type under `BackupFabric` (`/operationresults/{}`); confirm whether it should be a registered resource.
- Unregistered child type under `Vault` (`/backupoperationresults/{}`); confirm whether it should be a registered resource.
- Unregistered child type under `Vault` (`/backupoperations/{}`); confirm whether it should be a registered resource.
- Are `/backupprotectioncontainers` items under `Vault` addressable child resources (GET by name)?
- Are `/backupdeletedprotectioncontainers` items under `Vault` addressable child resources (GET by name)?
- Unregistered child type under `Vault` (`/backuptieringcost/default/fetchtieringcost`); confirm whether it should be a registered resource.
- Unregistered child type under `Vault` (`/backuptieringcost/default/operationresults/{}`); confirm whether it should be a registered resource.
- Unregistered child type under `Vault` (`/backuptieringcost/default/operationsstatus/{}`); confirm whether it should be a registered resource.
- Unregistered child type under `BackupFabric` (`/operationsstatus/{}`); confirm whether it should be a registered resource.

### cost-management/resource-manager/Microsoft.CostManagement/CostManagement

- Priority: **P0** · latest `2026-06-01` (added 2026-08-11) · 24 findings (Needs review: 19, Unregistered resource: 5) · registered resources: 15 · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Resource models to fix**

| Model | Current shape | Ops | Recipe | Suggested API-neutral fix |
|---|---|---|---|---|
| [`BenefitRecommendationModel`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/models.tsp#L1477) | extends:BenefitResource | 1 | B2 | Register without changing the base: declare `model BenefitRecommendationModel is <Template><Props> { ...existing body }` where the template `extends BenefitResource` and carries `@Azure.ResourceManager.Private.armResourceInternal(Props)` (`allOf` stays `BenefitResource`), or put `@Azure.ResourceManager.Private.armResourceInternal(Props)` directly on the model. |
| [`BenefitUtilizationSummary`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/models.tsp#L1684) | extends:CommonTypes.Resource | 4 | B2 | Register without changing the base: declare `model BenefitUtilizationSummary is <Template><Props> { ...existing body }` where the template `extends CommonTypes.Resource` and carries `@Azure.ResourceManager.Private.armResourceInternal(Props)` (`allOf` stays `CommonTypes.Resource`), or put `@Azure.ResourceManager.Private.armResourceInternal(Props)` directly on the model. |

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Unregistered resource | GET | [BenefitRecommendationsOperationGroup.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/routes.tsp#L70) `[extension] Microsoft.CostManagement/benefitRecommendations` | B2 | Register `BenefitRecommendationModel` (see model table); then add `@armResourceList(BenefitRecommendationModel)` |
| Unregistered resource | GET | [BenefitUtilizationSummariesOperationGroup.listByBillingAccountId](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/routes.tsp#L116) `[extension] Microsoft.CostManagement/benefitUtilizationSummaries` | B2 | Register `BenefitUtilizationSummary` (see model table); then add `@armResourceList(BenefitUtilizationSummary)` |
| Unregistered resource | GET | [BenefitUtilizationSummariesOperationGroup.listByBillingProfileId](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/routes.tsp#L160) `[extension] Microsoft.CostManagement/benefitUtilizationSummaries` | B2 | Register `BenefitUtilizationSummary` (see model table); then add `@armResourceList(BenefitUtilizationSummary)` |
| Unregistered resource | GET | [BenefitUtilizationSummariesOperationGroup.listBySavingsPlanOrder](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/routes.tsp#L211) `[extension] Microsoft.CostManagement/benefitUtilizationSummaries` | B2 | Register `BenefitUtilizationSummary` (see model table); then add `@armResourceList(BenefitUtilizationSummary)` |
| Unregistered resource | GET | [BenefitUtilizationSummariesOperationGroup.listBySavingsPlanId](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/routes.tsp#L254) `[extension] Microsoft.CostManagement/benefitUtilizationSummaries` | B2 | Register `BenefitUtilizationSummary` (see model table); then add `@armResourceList(BenefitUtilizationSummary)` |
| Needs review | POST | [CostAllocationRulesOperationGroup.checkNameAvailability](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/routes.tsp#L27) `[extension] Microsoft.CostManagement/costAllocationRules/checkNameAvailability` | A | RP-level action / name check with no owning resource instance; mark `@providerOperation` |
| Needs review | POST | [GenerateBenefitUtilizationSummariesReportOperationGroup.generateByBillingAccount](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/routes.tsp#L305) `[extension] Microsoft.CostManagement/generateBenefitUtilizationSummariesReport` | A | RP-level action / name check with no owning resource instance; mark `@providerOperation` |
| Needs review | POST | [GenerateBenefitUtilizationSummariesReportOperationGroup.generateByBillingProfile](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/routes.tsp#L343) `[extension] Microsoft.CostManagement/generateBenefitUtilizationSummariesReport` | A | RP-level action / name check with no owning resource instance; mark `@providerOperation` |
| Needs review | POST | [GenerateBenefitUtilizationSummariesReportOperationGroup.generateByReservationOrderId](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/routes.tsp#L388) `[extension] Microsoft.CostManagement/generateBenefitUtilizationSummariesReport` | A | RP-level action / name check with no owning resource instance; mark `@providerOperation` |
| Needs review | POST | [GenerateBenefitUtilizationSummariesReportOperationGroup.generateByReservationId](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/routes.tsp#L426) `[extension] Microsoft.CostManagement/generateBenefitUtilizationSummariesReport` | A | RP-level action / name check with no owning resource instance; mark `@providerOperation` |
| Needs review | POST | [GenerateBenefitUtilizationSummariesReportOperationGroup.generateBySavingsPlanOrderId](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/routes.tsp#L470) `[extension] Microsoft.CostManagement/generateBenefitUtilizationSummariesReport` | A | RP-level action / name check with no owning resource instance; mark `@providerOperation` |
| Needs review | POST | [GenerateBenefitUtilizationSummariesReportOperationGroup.generateBySavingsPlanId](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/routes.tsp#L507) `[extension] Microsoft.CostManagement/generateBenefitUtilizationSummariesReport` | A | RP-level action / name check with no owning resource instance; mark `@providerOperation` |
| Needs review | POST | [GenerateCostDetailsReportOperationGroup.createOperation](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/routes.tsp#L554) `[extension] Microsoft.CostManagement/generateCostDetailsReport` | A | RP-level action / name check with no owning resource instance; mark `@providerOperation` |
| Needs review | POST | [GenerateDetailedCostReportOperationGroup.createOperation](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/routes.tsp#L588) `[extension] Microsoft.CostManagement/generateDetailedCostReport` | A | RP-level action / name check with no owning resource instance; mark `@providerOperation` |
| Needs review | POST | [ForecastOperationGroup.usage](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/routes.tsp#L657) `[extension] Microsoft.CostManagement/forecast` | A | RP-level action / name check with no owning resource instance; mark `@providerOperation` |
| Needs review | GET | [DimensionsOperationGroup.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/routes.tsp#L729) `[extension] Microsoft.CostManagement/dimensions` | A | List over an arbitrary extension scope (`{scope}`/`{resourceUri}` prefix, or under another RP's resource) with no item instance path in this spec; mark `@providerOperation` unless the items are addressable extension resources (then register with `ExtensionResource<>`) |
| Needs review | POST | [QueryOperationGroup.usage](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/routes.tsp#L833) `[extension] Microsoft.CostManagement/query` | A | RP-level action / name check with no owning resource instance; mark `@providerOperation` |
| Needs review | POST | [GenerateReservationDetailsReportOperationGroup.byBillingAccountId](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/routes.tsp#L891) `[extension] Microsoft.CostManagement/generateReservationDetailsReport` | A | RP-level action / name check with no owning resource instance; mark `@providerOperation` |
| Needs review | POST | [GenerateReservationDetailsReportOperationGroup.byBillingProfileId](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/routes.tsp#L936) `[extension] Microsoft.CostManagement/generateReservationDetailsReport` | A | RP-level action / name check with no owning resource instance; mark `@providerOperation` |
| Needs review | POST | [PriceSheetOperationGroup.downloadByInvoice](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/routes.tsp#L991) `[extension] Microsoft.CostManagement/pricesheets/default/download` | D | No registered resource for `Microsoft.CostManagement/pricesheets`: register it (recipe B, with `@parentResource` as needed) and decorate this operation, or mark `@providerOperation` |
| Needs review | POST | [PriceSheetOperationGroup.downloadByBillingProfile](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/routes.tsp#L1048) `[extension] Microsoft.CostManagement/pricesheets/default/download` | D | No registered resource for `Microsoft.CostManagement/pricesheets`: register it (recipe B, with `@parentResource` as needed) and decorate this operation, or mark `@providerOperation` |
| Needs review | POST | [PriceSheetOperationGroup.downloadByBillingAccount](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/routes.tsp#L1108) `[extension] Microsoft.CostManagement/pricesheets/default/download` | D | No registered resource for `Microsoft.CostManagement/pricesheets`: register it (recipe B, with `@parentResource` as needed) and decorate this operation, or mark `@providerOperation` |
| Needs review | POST | [ScheduledActionsOperationGroup.checkNameAvailabilityByScope](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/routes.tsp#L1159) `[extension] Microsoft.CostManagement/checkNameAvailability` | A | RP-level action / name check with no owning resource instance; mark `@providerOperation` |
| Needs review | GET | [GenerateCostDetailsReport.getOperationResults](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/routes.tsp#L1187) `[extension] Microsoft.CostManagement/costDetailsOperationResults/{operationId}` | A | Async operation status/result endpoint; mark `@providerOperation` |

**Open questions / uncertainty**

- `BenefitRecommendationModel` has no `@key`/`@segment` name property; registration requires one. Adding `...ResourceNameParameter` may change the emitted `name` property - verify.
- `BenefitUtilizationSummary` has no `@key`/`@segment` name property; registration requires one. Adding `...ResourceNameParameter` may change the emitted `name` property - verify.
- Is each item returned by `dimensions` individually addressable as `{scope}/providers/Microsoft.CostManagement/dimensions/{name}`? If yes, it is an extension resource to register; otherwise `@providerOperation`.
- Is `Microsoft.CostManagement/pricesheets` a real resource type owned by this spec? Decide between registering it and `@providerOperation`.

### dataprotection/resource-manager/Microsoft.DataProtection/DataProtection

- Priority: **P0** · latest `2026-08-31-preview` (added 2026-10-15) · 24 findings (Unregistered resource: 14, Needs review: 8, Provider operation: 2) · registered resources: 17 (+3 after recipe B) · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Resource models to fix**

| Model | Current shape | Ops | Recipe | Suggested API-neutral fix |
|---|---|---|---|---|
| [`OperationResource`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/models.tsp#L1161) | plain-model | 1 | E0 | Plain model with no key/parent; likely not a resource. Fix the operation's resource reference or mark it `@providerOperation`. |
| [`OperationJobExtendedInfo`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/models.tsp#L1134) | extends:OperationExtendedInfo | 1 | B2 | Register without changing the base: declare `model OperationJobExtendedInfo is <Template><Props> { ...existing body }` where the template `extends OperationExtendedInfo` and carries `@Azure.ResourceManager.Private.armResourceInternal(Props)` (`allOf` stays `OperationExtendedInfo`), or put `@Azure.ResourceManager.Private.armResourceInternal(Props)` directly on the model. |
| [`DppBaseResource`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/DppBaseResource.tsp#L23) | extends:Foundations.ProxyResource,parentResource,nameParam | 12 | B2 | Register without changing the base: declare `model DppBaseResource is <Template><Props> { ...existing body }` where the template `extends Foundations.ProxyResource` and carries `@Azure.ResourceManager.Private.armResourceInternal(Props)` (`allOf` stays `Foundations.ProxyResource`), or put `@Azure.ResourceManager.Private.armResourceInternal(Props)` directly on the model. |

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Unregistered resource | GET | [BackupInstanceOperationStatusFromDppCrossTenantVault.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/CrossTenantVaultMappingResource.tsp#L583) `[resourceGroup] Microsoft.DataProtection/backupVaults/{vaultName}/crossTenantVaultMappings/{mappingName}/backupInstances/{backupInstanceName}/operationStatus/{operationId}` | A | Referenced model `OperationResource` is not the resource; Async operation status/result endpoint; mark `@providerOperation` |
| Unregistered resource | GET | [BackupInstanceOperationResultFromDppCrossTenantVault.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/CrossTenantVaultMappingResource.tsp#L655) `[resourceGroup] Microsoft.DataProtection/backupVaults/{vaultName}/crossTenantVaultMappings/{mappingName}/backupInstances/{backupInstanceName}/operationResults/{operationId}` | B2 | Register `OperationJobExtendedInfo` (see model table) |
| Unregistered resource | GET | [ResourceGuards.getDefaultDeleteResourceGuardProxyRequestsObject](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/DppBaseResource.tsp#L82) `[resourceGroup] Microsoft.DataProtection/resourceGuards/{resourceGuardsName}/deleteResourceGuardProxyRequests/{requestName}` | B2 | Register `DppBaseResource` (see model table) |
| Unregistered resource | GET | [ResourceGuards.getDeleteResourceGuardProxyRequestsObjects](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/DppBaseResource.tsp#L91) `[resourceGroup] Microsoft.DataProtection/resourceGuards/{resourceGuardsName}/deleteResourceGuardProxyRequests` | B2 | Register `DppBaseResource` (see model table) |
| Unregistered resource | GET | [DppBaseResourceOperationGroup.getDefaultDisableSoftDeleteRequestsObject](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/DppBaseResource.tsp#L195) `[resourceGroup] Microsoft.DataProtection/resourceGuards/{resourceGuardsName}/disableSoftDeleteRequests/{requestName}` | B2 | Register `DppBaseResource` (see model table) |
| Unregistered resource | GET | [DppBaseResourceOperationGroup.getDisableSoftDeleteRequestsObjects](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/DppBaseResource.tsp#L204) `[resourceGroup] Microsoft.DataProtection/resourceGuards/{resourceGuardsName}/disableSoftDeleteRequests` | B2 | Register `DppBaseResource` (see model table) |
| Unregistered resource | GET | [DppBaseResourceOperationGroup.getDefaultUpdateProtectedItemRequestsObject](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/DppBaseResource.tsp#L212) `[resourceGroup] Microsoft.DataProtection/resourceGuards/{resourceGuardsName}/updateProtectedItemRequests/{requestName}` | B2 | Register `DppBaseResource` (see model table) |
| Unregistered resource | GET | [DppBaseResourceOperationGroup.getUpdateProtectedItemRequestsObjects](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/DppBaseResource.tsp#L221) `[resourceGroup] Microsoft.DataProtection/resourceGuards/{resourceGuardsName}/updateProtectedItemRequests` | B2 | Register `DppBaseResource` (see model table) |
| Unregistered resource | GET | [DppBaseResourceOperationGroup.getDefaultUpdateProtectionPolicyRequestsObject](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/DppBaseResource.tsp#L230) `[resourceGroup] Microsoft.DataProtection/resourceGuards/{resourceGuardsName}/updateProtectionPolicyRequests/{requestName}` | B2 | Register `DppBaseResource` (see model table) |
| Unregistered resource | GET | [DppBaseResourceOperationGroup.getUpdateProtectionPolicyRequestsObjects](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/DppBaseResource.tsp#L239) `[resourceGroup] Microsoft.DataProtection/resourceGuards/{resourceGuardsName}/updateProtectionPolicyRequests` | B2 | Register `DppBaseResource` (see model table) |
| Unregistered resource | GET | [DppBaseResourceOperationGroup.getDefaultDeleteProtectedItemRequestsObject](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/DppBaseResource.tsp#L248) `[resourceGroup] Microsoft.DataProtection/resourceGuards/{resourceGuardsName}/deleteProtectedItemRequests/{requestName}` | B2 | Register `DppBaseResource` (see model table) |
| Unregistered resource | GET | [DppBaseResourceOperationGroup.getDeleteProtectedItemRequestsObjects](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/DppBaseResource.tsp#L257) `[resourceGroup] Microsoft.DataProtection/resourceGuards/{resourceGuardsName}/deleteProtectedItemRequests` | B2 | Register `DppBaseResource` (see model table) |
| Unregistered resource | GET | [DppBaseResourceOperationGroup.getDefaultBackupSecurityPINRequestsObject](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/DppBaseResource.tsp#L267) `[resourceGroup] Microsoft.DataProtection/resourceGuards/{resourceGuardsName}/getBackupSecurityPINRequests/{requestName}` | B2 | Register `DppBaseResource` (see model table) |
| Unregistered resource | GET | [DppBaseResourceOperationGroup.getBackupSecurityPINRequestsObjects](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/DppBaseResource.tsp#L277) `[resourceGroup] Microsoft.DataProtection/resourceGuards/{resourceGuardsName}/getBackupSecurityPINRequests` | B2 | Register `DppBaseResource` (see model table) |
| Provider operation | GET | [OperationResultOperationGroup.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/routes.tsp#L50) `[subscription] Microsoft.DataProtection/locations/{location}/operationResults/{operationId}` | A | Add `@providerOperation` |
| Provider operation | GET | [OperationStatusOperationGroup.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/routes.tsp#L84) `[subscription] Microsoft.DataProtection/locations/{location}/operationStatus/{operationId}` | A | Add `@providerOperation` |
| Needs review | POST | [BackupVaultsOperationGroup.checkNameAvailability](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/routes.tsp#L24) `[resourceGroup] Microsoft.DataProtection/locations/{location}/checkNameAvailability` | A | RP-level action / name check with no owning resource instance; mark `@providerOperation` |
| Needs review | GET | [OperationStatusResourceGroupContextOperationGroup.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/routes.tsp#L103) `[resourceGroup] Microsoft.DataProtection/operationStatus/{operationId}` | A | Async operation status/result endpoint; mark `@providerOperation` |
| Needs review | POST | [BackupInstancesOperationGroup.triggerCrossRegionRestore](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/routes.tsp#L137) `[resourceGroup] Microsoft.DataProtection/locations/{location}/crossRegionRestore` | A | Location-scoped operation; mark `@providerOperation` unless a location-based resource is modeled (`@locationResource`) |
| Needs review | POST | [BackupInstancesOperationGroup.validateCrossRegionRestore](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/routes.tsp#L158) `[resourceGroup] Microsoft.DataProtection/locations/{location}/validateCrossRegionRestore` | A | Location-scoped operation; mark `@providerOperation` unless a location-based resource is modeled (`@locationResource`) |
| Needs review | POST | [FetchSecondaryRecoveryPointsOperationGroup.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/routes.tsp#L183) `[resourceGroup] Microsoft.DataProtection/locations/{location}/fetchSecondaryRecoveryPoints` | A | Location-scoped operation; mark `@providerOperation` unless a location-based resource is modeled (`@locationResource`) |
| Needs review | POST | [FetchCrossRegionRestoreJobOperationGroup.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/routes.tsp#L218) `[resourceGroup] Microsoft.DataProtection/locations/{location}/fetchCrossRegionRestoreJob` | A | Location-scoped operation; mark `@providerOperation` unless a location-based resource is modeled (`@locationResource`) |
| Needs review | POST | [FetchCrossRegionRestoreJobsOperationGroup.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/routes.tsp#L240) `[resourceGroup] Microsoft.DataProtection/locations/{location}/fetchCrossRegionRestoreJobs` | A | Location-scoped operation; mark `@providerOperation` unless a location-based resource is modeled (`@locationResource`) |
| Needs review | GET | [BackupInstancesExtensionRoutingOperationGroup.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/routes.tsp#L269) `[extension] Microsoft.DataProtection/backupInstances` | A | List over an arbitrary extension scope (`{scope}`/`{resourceUri}` prefix, or under another RP's resource) with no item instance path in this spec; mark `@providerOperation` unless the items are addressable extension resources (then register with `ExtensionResource<>`) |

**Open questions / uncertainty**

- Is `OperationResource` really an ARM resource? It has no key or `@parentResource`.
- `OperationJobExtendedInfo` has no `@key`/`@segment` name property; registration requires one. Adding `...ResourceNameParameter` may change the emitted `name` property - verify.
- Is each item returned by `backupInstances` individually addressable as `{scope}/providers/Microsoft.DataProtection/backupInstances/{name}`? If yes, it is an extension resource to register; otherwise `@providerOperation`.

### compute/resource-manager/Microsoft.Compute/Bulkactions

- Priority: **P0** · latest `2026-10-16` (added 2026-11-20) · 18 findings (Needs review: 3, Unregistered resource: 3, Provider operation: 1, No operation decorator: 11) · registered resources: 6 · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/compute/resource-manager/Microsoft.Compute/Bulkactions/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Resource models to fix**

| Model | Current shape | Ops | Recipe | Suggested API-neutral fix |
|---|---|---|---|---|
| [`VirtualMachine`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Bulkactions/launchBulkInstancesOperation.tsp#L208) | plain-model | 1 | B2 | Add `@Azure.ResourceManager.Private.armResourceInternal(Props)` to the model. |
| [`ScheduledActionResource`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Bulkactions/recurringBulkActions.tsp#L435) | parentResource | 1 | B2 | Add `@Azure.ResourceManager.Private.armResourceInternal(Props)` to the model. |
| [`OccurrenceResource`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Bulkactions/recurringBulkActions.tsp#L706) | is:ScheduledActionResource,parentResource | 1 | B1 | Add `@Azure.ResourceManager.Private.armResourceInternal(Props)` to the local `ScheduledActionResource` template that this model `is`; every model using the template registers with no shape change. |

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Unregistered resource | GET | [LaunchBulkInstancesOperation.listVirtualMachines](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Bulkactions/launchBulkInstancesOperation.tsp#L414) `[resourceGroup] Microsoft.Compute/locations/{location}/launchBulkInstancesOperations/{name}/virtualMachines` | B2 | Register `VirtualMachine` (see model table) |
| Unregistered resource | GET | [ScheduledActions.listResources](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Bulkactions/recurringBulkActions.tsp#L837) `[resourceGroup] Microsoft.Compute/scheduledActions/{scheduledActionName}/resources` | B2 | Register `ScheduledActionResource` (see model table) |
| Unregistered resource | GET | [Occurrences.listResources](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Bulkactions/recurringBulkActions.tsp#L973) `[resourceGroup] Microsoft.Compute/scheduledActions/{scheduledActionName}/occurrences/{occurrenceId}/resources` | B1 | Register `OccurrenceResource` (see model table) |
| No operation decorator | POST | [VirtualMachineBulkOperations.bulkDeallocate](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Bulkactions/routes.tsp#L111) `[resourceGroup] Microsoft.Compute/locations/{location}/virtualMachinesBulkDeallocate` | C | Add `@armResourceAction(Location)` |
| No operation decorator | POST | [VirtualMachineBulkOperations.bulkHibernate](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Bulkactions/routes.tsp#L126) `[resourceGroup] Microsoft.Compute/locations/{location}/virtualMachinesBulkHibernate` | C | Add `@armResourceAction(Location)` |
| No operation decorator | POST | [VirtualMachineBulkOperations.bulkStart](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Bulkactions/routes.tsp#L142) `[resourceGroup] Microsoft.Compute/locations/{location}/virtualMachinesBulkStart` | C | Add `@armResourceAction(Location)` |
| No operation decorator | POST | [VirtualMachineBulkOperations.bulkCreate](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Bulkactions/routes.tsp#L161) `[resourceGroup] Microsoft.Compute/locations/{location}/virtualMachinesBulkCreate` | C | Add `@armResourceAction(Location)` |
| No operation decorator | POST | [VirtualMachineBulkOperations.bulkVdiFlexCreate](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Bulkactions/routes.tsp#L180) `[resourceGroup] Microsoft.Compute/locations/{location}/virtualMachinesBulkVdiFlexCreate` | C | Add `@armResourceAction(Location)` |
| No operation decorator | POST | [VirtualMachineBulkOperations.bulkDelete](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Bulkactions/routes.tsp#L196) `[resourceGroup] Microsoft.Compute/locations/{location}/virtualMachinesBulkDelete` | C | Add `@armResourceAction(Location)` |
| No operation decorator | POST | [VirtualMachineBulkOperations.bulkGetOperationsStatus](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Bulkactions/routes.tsp#L212) `[resourceGroup] Microsoft.Compute/locations/{location}/virtualMachinesBulkGetOperationStatus` | C | Add `@armResourceAction(Location)` |
| No operation decorator | POST | [VirtualMachineBulkOperations.bulkCancel](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Bulkactions/routes.tsp#L228) `[resourceGroup] Microsoft.Compute/locations/{location}/virtualMachinesBulkCancel` | C | Add `@armResourceAction(Location)` |
| No operation decorator | POST | [VirtualMachineBulkOperations.bulkReimage](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Bulkactions/routes.tsp#L251) `[resourceGroup] Microsoft.Compute/locations/{location}/virtualMachinesBulkReimage` | C | Add `@armResourceAction(Location)` |
| No operation decorator | GET | [VirtualMachineBulkOperations.bulkListOperationErrors](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Bulkactions/routes.tsp#L271) `[resourceGroup] Microsoft.Compute/locations/{location}/listBulkOperationErrors` | C | Add `@armResourceAction(Location)` (GET sub-view) or `@providerOperation` |
| No operation decorator | POST | [VirtualMachineBulkOperations.bulkAcknowledgeOperationErrors](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Bulkactions/routes.tsp#L291) `[resourceGroup] Microsoft.Compute/locations/{location}/acknowledgeBulkOperationErrors` | C | Add `@armResourceAction(Location)` |
| Provider operation | GET | [ScheduledActionOperationStatus.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Bulkactions/recurringBulkActions.tsp#L934) `[subscription] Microsoft.Compute/locations/{location}/scheduledActionsOperationStatuses/{operationId}` | A | Add `@providerOperation` |
| Needs review | GET | [BulkCreate.getAsyncOperationStatus](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Bulkactions/bulkCreate.tsp#L227) `[subscription] Microsoft.Compute/locations/{location}/bulkCreate/asyncOperations/{asyncOperationId}` | A | Location-scoped operation; mark `@providerOperation` unless a location-based resource is modeled (`@locationResource`) |
| Needs review | GET | [BulkCreateCustom.getAsyncOperationStatus](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Bulkactions/bulkCreateCustom.tsp#L340) `[subscription] Microsoft.Compute/locations/{location}/bulkCreateCustom/asyncOperations/{asyncOperationId}` | A | Location-scoped operation; mark `@providerOperation` unless a location-based resource is modeled (`@locationResource`) |
| Needs review | GET | [LaunchBulkInstancesOperation.getOperationStatus](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Bulkactions/launchBulkInstancesOperation.tsp#L345) `[subscription] Microsoft.Compute/locations/{location}/launchBulkInstancesOperations/asyncOperations/{asyncOperationId}` | A | Location-scoped operation; mark `@providerOperation` unless a location-based resource is modeled (`@locationResource`) |

**Open questions / uncertainty**

- `ScheduledActionResource` has no `@key`/`@segment` name property; registration requires one. Adding `...ResourceNameParameter` may change the emitted `name` property - verify.
- `OccurrenceResource` has no `@key`/`@segment` name property; registration requires one. Adding `...ResourceNameParameter` may change the emitted `name` property - verify.
- Location-scoped route `locations/{location}/bulkCreate/asyncOperations/{asyncOperationId}` nests resource-like segments; confirm whether these are registered location-based resources.
- Location-scoped route `locations/{location}/bulkCreateCustom/asyncOperations/{asyncOperationId}` nests resource-like segments; confirm whether these are registered location-based resources.
- Location-scoped route `locations/{location}/launchBulkInstancesOperations/asyncOperations/{asyncOperationId}` nests resource-like segments; confirm whether these are registered location-based resources.
- GET `/listbulkoperationerrors` on `Location`: is it a singleton child resource, a read action, or a provider operation?

### consumption/resource-manager/Microsoft.Consumption/Consumption

- Priority: **P0** · latest `2026-06-01` (added 2026-08-14) · 17 findings (Needs review: 6, Unregistered resource: 11) · registered resources: 7 · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Resource models to fix**

| Model | Current shape | Ops | Recipe | Suggested API-neutral fix |
|---|---|---|---|---|
| [`ReservationSummary`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/models.tsp#L1096) | extends:Foundations.Resource | 2 | B2 | Register without changing the base: declare `model ReservationSummary is <Template><Props> { ...existing body }` where the template `extends Foundations.Resource` and carries `@Azure.ResourceManager.Private.armResourceInternal(Props)` (`allOf` stays `Foundations.Resource`), or put `@Azure.ResourceManager.Private.armResourceInternal(Props)` directly on the model. |
| [`ReservationDetail`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/models.tsp#L1226) | extends:Foundations.Resource | 2 | B2 | Register without changing the base: declare `model ReservationDetail is <Template><Props> { ...existing body }` where the template `extends Foundations.Resource` and carries `@Azure.ResourceManager.Private.armResourceInternal(Props)` (`allOf` stays `Foundations.Resource`), or put `@Azure.ResourceManager.Private.armResourceInternal(Props)` directly on the model. |
| [`ReservationTransaction`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/models.tsp#L1677) | extends:Foundations.Resource | 1 | B2 | Register without changing the base: declare `model ReservationTransaction is <Template><Props> { ...existing body }` where the template `extends Foundations.Resource` and carries `@Azure.ResourceManager.Private.armResourceInternal(Props)` (`allOf` stays `Foundations.Resource`), or put `@Azure.ResourceManager.Private.armResourceInternal(Props)` directly on the model. |
| [`ModernReservationTransaction`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/models.tsp#L1845) | extends:Foundations.Resource | 1 | B2 | Register without changing the base: declare `model ModernReservationTransaction is <Template><Props> { ...existing body }` where the template `extends Foundations.Resource` and carries `@Azure.ResourceManager.Private.armResourceInternal(Props)` (`allOf` stays `Foundations.Resource`), or put `@Azure.ResourceManager.Private.armResourceInternal(Props)` directly on the model. |
| [`EventSummary`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/models.tsp#L2335) | extends:Foundations.ProxyResource | 2 | B2 | Register without changing the base: declare `model EventSummary is <Template><Props> { ...existing body }` where the template `extends Foundations.ProxyResource` and carries `@Azure.ResourceManager.Private.armResourceInternal(Props)` (`allOf` stays `Foundations.ProxyResource`), or put `@Azure.ResourceManager.Private.armResourceInternal(Props)` directly on the model. |
| [`LotSummary`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/models.tsp#L2586) | extends:Foundations.ProxyResource | 3 | B2 | Register without changing the base: declare `model LotSummary is <Template><Props> { ...existing body }` where the template `extends Foundations.ProxyResource` and carries `@Azure.ResourceManager.Private.armResourceInternal(Props)` (`allOf` stays `Foundations.ProxyResource`), or put `@Azure.ResourceManager.Private.armResourceInternal(Props)` directly on the model. |

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Unregistered resource | GET | [ReservationsSummariesOperationGroup.listByReservationOrder](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp#L297) `[extension] Microsoft.Consumption/reservationSummaries` | B2 | Register `ReservationSummary` (see model table); then add `@armResourceList(ReservationSummary)` |
| Unregistered resource | GET | [ReservationsSummariesOperationGroup.listByReservationOrderAndReservation](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp#L339) `[extension] Microsoft.Consumption/reservationSummaries` | B2 | Register `ReservationSummary` (see model table); then add `@armResourceList(ReservationSummary)` |
| Unregistered resource | GET | [ReservationsDetailsOperationGroup.listByReservationOrder](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp#L444) `[extension] Microsoft.Consumption/reservationDetails` | B2 | Register `ReservationDetail` (see model table); then add `@armResourceList(ReservationDetail)` |
| Unregistered resource | GET | [ReservationsDetailsOperationGroup.listByReservationOrderAndReservation](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp#L480) `[extension] Microsoft.Consumption/reservationDetails` | B2 | Register `ReservationDetail` (see model table); then add `@armResourceList(ReservationDetail)` |
| Unregistered resource | GET | [ReservationTransactionsOperationGroup.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp#L668) `[extension] Microsoft.Consumption/reservationTransactions` | B2 | Register `ReservationTransaction` (see model table); then add `@armResourceList(ReservationTransaction)` |
| Unregistered resource | GET | [ReservationTransactionsOperationGroup.listByBillingProfile](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp#L717) `[extension] Microsoft.Consumption/reservationTransactions` | B2 | Register `ModernReservationTransaction` (see model table); then add `@armResourceList(ModernReservationTransaction)` |
| Unregistered resource | GET | [EventsOperationGroup.listByBillingProfile](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp#L843) `[extension] Microsoft.Consumption/events` | B2 | Register `EventSummary` (see model table); then add `@armResourceList(EventSummary)` |
| Unregistered resource | GET | [EventsOperationGroup.listByBillingAccount](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp#L893) `[extension] Microsoft.Consumption/events` | B2 | Register `EventSummary` (see model table); then add `@armResourceList(EventSummary)` |
| Unregistered resource | GET | [LotsOperationGroup.listByBillingProfile](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp#L933) `[extension] Microsoft.Consumption/lots` | B2 | Register `LotSummary` (see model table); then add `@armResourceList(LotSummary)` |
| Unregistered resource | GET | [LotsOperationGroup.listByBillingAccount](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp#L971) `[extension] Microsoft.Consumption/lots` | B2 | Register `LotSummary` (see model table); then add `@armResourceList(LotSummary)` |
| Unregistered resource | GET | [LotsOperationGroup.listByCustomer](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp#L1007) `[extension] Microsoft.Consumption/lots` | B2 | Register `LotSummary` (see model table); then add `@armResourceList(LotSummary)` |
| Needs review | POST | [PriceSheetOperationGroup.downloadByBillingAccountPeriod](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp#L29) `[extension] Microsoft.Consumption/pricesheets/download` | A | List over an arbitrary extension scope (`{scope}`/`{resourceUri}` prefix, or under another RP's resource) with no item instance path in this spec; mark `@providerOperation` unless the items are addressable extension resources (then register with `ExtensionResource<>`) |
| Needs review | GET | [BalancesOperationGroup.getByBillingAccount](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp#L227) `[extension] Microsoft.Consumption/balances` | A | List over an arbitrary extension scope (`{scope}`/`{resourceUri}` prefix, or under another RP's resource) with no item instance path in this spec; mark `@providerOperation` unless the items are addressable extension resources (then register with `ExtensionResource<>`) |
| Needs review | GET | [BalancesOperationGroup.getForBillingPeriodByBillingAccount](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp#L256) `[extension] Microsoft.Consumption/balances` | A | List over an arbitrary extension scope (`{scope}`/`{resourceUri}` prefix, or under another RP's resource) with no item instance path in this spec; mark `@providerOperation` unless the items are addressable extension resources (then register with `ExtensionResource<>`) |
| Needs review | GET | [ReservationRecommendationDetailsOperationGroup.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp#L594) `[extension] Microsoft.Consumption/reservationRecommendationDetails` | A | List over an arbitrary extension scope (`{scope}`/`{resourceUri}` prefix, or under another RP's resource) with no item instance path in this spec; mark `@providerOperation` unless the items are addressable extension resources (then register with `ExtensionResource<>`) |
| Needs review | GET | [AggregatedCostOperationGroup.getByManagementGroup](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp#L763) `[extension] Microsoft.Consumption/aggregatedcost` | A | List over an arbitrary extension scope (`{scope}`/`{resourceUri}` prefix, or under another RP's resource) with no item instance path in this spec; mark `@providerOperation` unless the items are addressable extension resources (then register with `ExtensionResource<>`) |
| Needs review | GET | [AggregatedCostOperationGroup.getForBillingPeriodByManagementGroup](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp#L798) `[extension] Microsoft.Consumption/aggregatedCost` | A | List over an arbitrary extension scope (`{scope}`/`{resourceUri}` prefix, or under another RP's resource) with no item instance path in this spec; mark `@providerOperation` unless the items are addressable extension resources (then register with `ExtensionResource<>`) |

**Open questions / uncertainty**

- `ReservationSummary` has no `@key`/`@segment` name property; registration requires one. Adding `...ResourceNameParameter` may change the emitted `name` property - verify.
- `ReservationDetail` has no `@key`/`@segment` name property; registration requires one. Adding `...ResourceNameParameter` may change the emitted `name` property - verify.
- `ReservationTransaction` has no `@key`/`@segment` name property; registration requires one. Adding `...ResourceNameParameter` may change the emitted `name` property - verify.
- `ModernReservationTransaction` has no `@key`/`@segment` name property; registration requires one. Adding `...ResourceNameParameter` may change the emitted `name` property - verify.
- `EventSummary` has no `@key`/`@segment` name property; registration requires one. Adding `...ResourceNameParameter` may change the emitted `name` property - verify.
- `LotSummary` has no `@key`/`@segment` name property; registration requires one. Adding `...ResourceNameParameter` may change the emitted `name` property - verify.
- Is each item returned by `pricesheets/download` individually addressable as `{scope}/providers/Microsoft.Consumption/pricesheets/{name}`? If yes, it is an extension resource to register; otherwise `@providerOperation`.
- Is each item returned by `balances` individually addressable as `{scope}/providers/Microsoft.Consumption/balances/{name}`? If yes, it is an extension resource to register; otherwise `@providerOperation`.
- Is each item returned by `reservationRecommendationDetails` individually addressable as `{scope}/providers/Microsoft.Consumption/reservationRecommendationDetails/{name}`? If yes, it is an extension resource to register; otherwise `@providerOperation`.
- Is each item returned by `aggregatedcost` individually addressable as `{scope}/providers/Microsoft.Consumption/aggregatedcost/{name}`? If yes, it is an extension resource to register; otherwise `@providerOperation`.
- Is each item returned by `aggregatedCost` individually addressable as `{scope}/providers/Microsoft.Consumption/aggregatedCost/{name}`? If yes, it is an extension resource to register; otherwise `@providerOperation`.

### compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery

- Priority: **P0** · latest `2026-03-03` (added 2026-09-16) · 16 findings (Unregistered resource: 16) · registered resources: 9 (+6 after recipe B) · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Resource models to fix**

| Model | Current shape | Ops | Recipe | Suggested API-neutral fix |
|---|---|---|---|---|
| [`CommunityGallery`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/CommunityGallery.tsp#L20) | is:ProxyResourceCommunity,parentResource,scopeDecorator,nameParam | 1 | B1 | Add the registration decorator to the local `ProxyResourceShared`/`ProxyResourceCommunity` template; every model that `is` the template then registers, with no shape change. |
| [`CommunityGalleryImage`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/CommunityGalleryImage.tsp#L20) | is:ProxyResourceCommunity,parentResource,nameParam | 2 | B1 | Add the registration decorator to the local `ProxyResourceShared`/`ProxyResourceCommunity` template; every model that `is` the template then registers, with no shape change. |
| [`CommunityGalleryImageVersion`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/CommunityGalleryImageVersion.tsp#L20) | is:ProxyResourceCommunity,parentResource,nameParam | 2 | B1 | Add the registration decorator to the local `ProxyResourceShared`/`ProxyResourceCommunity` template; every model that `is` the template then registers, with no shape change. |
| [`GallerySoftDeletedResourceList`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/models.tsp#L1921) | is:Core.Page | 1 | E0 | `GallerySoftDeletedResourceList` is not a resource; the operation decorator/template likely references the wrong model. Point it at the real resource, or mark the operation `@providerOperation`. |
| [`SharedGallery`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/SharedGallery.tsp#L20) | is:ProxyResourceShared,parentResource,scopeDecorator,nameParam | 2 | B1 | Add the registration decorator to the local `ProxyResourceShared`/`ProxyResourceCommunity` template; every model that `is` the template then registers, with no shape change. |
| [`SharedGalleryImage`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/SharedGalleryImage.tsp#L20) | is:ProxyResourceShared,parentResource,nameParam | 2 | B1 | Add the registration decorator to the local `ProxyResourceShared`/`ProxyResourceCommunity` template; every model that `is` the template then registers, with no shape change. |
| [`SharedGalleryImageVersion`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/SharedGalleryImageVersion.tsp#L20) | is:ProxyResourceShared,parentResource,nameParam | 2 | B1 | Add the registration decorator to the local `ProxyResourceShared`/`ProxyResourceCommunity` template; every model that `is` the template then registers, with no shape change. |
| [`SharedGalleryInvite`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/SharedGalleryInvite.tsp#L23) | is:ProxyResourceShared,parentResource,scopeDecorator,nameParam | 2 | B1 | Add the registration decorator to the local `ProxyResourceShared`/`ProxyResourceCommunity` template; every model that `is` the template then registers, with no shape change. |
| [`TenantLevelSharedGalleryInvite`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/TenantLevelSharedGalleryInvite.tsp#L23) | is:ProxyResourceShared,parentResource,scopeDecorator,nameParam | 2 | B1 | Add the registration decorator to the local `ProxyResourceShared`/`ProxyResourceCommunity` template; every model that `is` the template then registers, with no shape change. |

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Unregistered resource | GET | [CommunityGalleries.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/CommunityGallery.tsp#L34) `[subscription] Microsoft.Compute/locations/{location}/communityGalleries/{publicGalleryName}` | B1 | Register `CommunityGallery` (see model table); then add `@armResourceRead(CommunityGallery)` |
| Unregistered resource | GET | [CommunityGalleryImages.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/CommunityGalleryImage.tsp#L35) `[subscription] Microsoft.Compute/locations/{location}/communityGalleries/{publicGalleryName}/images/{galleryImageName}` | B1 | Register `CommunityGalleryImage` (see model table); then add `@armResourceRead(CommunityGalleryImage)` |
| Unregistered resource | GET | [CommunityGalleryImages.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/CommunityGalleryImage.tsp#L40) `[subscription] Microsoft.Compute/locations/{location}/communityGalleries/{publicGalleryName}/images` | B1 | Register `CommunityGalleryImage` (see model table); then add `@armResourceList(CommunityGalleryImage)` |
| Unregistered resource | GET | [CommunityGalleryImageVersions.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/CommunityGalleryImageVersion.tsp#L35) `[subscription] Microsoft.Compute/locations/{location}/communityGalleries/{publicGalleryName}/images/{galleryImageName}/versions/{galleryImageVersionName}` | B1 | Register `CommunityGalleryImageVersion` (see model table); then add `@armResourceRead(CommunityGalleryImageVersion)` |
| Unregistered resource | GET | [CommunityGalleryImageVersions.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/CommunityGalleryImageVersion.tsp#L40) `[subscription] Microsoft.Compute/locations/{location}/communityGalleries/{publicGalleryName}/images/{galleryImageName}/versions` | B1 | Register `CommunityGalleryImageVersion` (see model table); then add `@armResourceList(CommunityGalleryImageVersion)` |
| Unregistered resource | GET | [Galleries.listByArtifactName](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/Gallery.tsp#L134) `[resourceGroup] Microsoft.Compute/galleries/{galleryName}/softdeletedartifacttypes/{artifactType}/artifacts/{artifactName}/versions` | E0 | Re-point to Child of `Gallery` (+5 segments): register the intermediate child resource with `@parentResource(Gallery)`, then decorate |
| Unregistered resource | GET | [SharedGalleries.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/SharedGallery.tsp#L34) `[subscription] Microsoft.Compute/locations/{location}/sharedGalleries/{galleryUniqueName}` | B1 | Register `SharedGallery` (see model table); then add `@armResourceRead(SharedGallery)` |
| Unregistered resource | GET | [SharedGalleries.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/SharedGallery.tsp#L42) `[subscription] Microsoft.Compute/locations/{location}/sharedGalleries` | B1 | Register `SharedGallery` (see model table); then add `@armResourceList(SharedGallery)` |
| Unregistered resource | GET | [SharedGalleryImages.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/SharedGalleryImage.tsp#L34) `[subscription] Microsoft.Compute/locations/{location}/sharedGalleries/{galleryUniqueName}/images/{galleryImageName}` | B1 | Register `SharedGalleryImage` (see model table); then add `@armResourceRead(SharedGalleryImage)` |
| Unregistered resource | GET | [SharedGalleryImages.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/SharedGalleryImage.tsp#L39) `[subscription] Microsoft.Compute/locations/{location}/sharedGalleries/{galleryUniqueName}/images` | B1 | Register `SharedGalleryImage` (see model table); then add `@armResourceList(SharedGalleryImage)` |
| Unregistered resource | GET | [SharedGalleryImageVersions.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/SharedGalleryImageVersion.tsp#L35) `[subscription] Microsoft.Compute/locations/{location}/sharedGalleries/{galleryUniqueName}/images/{galleryImageName}/versions/{galleryImageVersionName}` | B1 | Register `SharedGalleryImageVersion` (see model table); then add `@armResourceRead(SharedGalleryImageVersion)` |
| Unregistered resource | GET | [SharedGalleryImageVersions.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/SharedGalleryImageVersion.tsp#L40) `[subscription] Microsoft.Compute/locations/{location}/sharedGalleries/{galleryUniqueName}/images/{galleryImageName}/versions` | B1 | Register `SharedGalleryImageVersion` (see model table); then add `@armResourceList(SharedGalleryImageVersion)` |
| Unregistered resource | POST | [SharedGalleryInvites.gallerySharingAccept](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/SharedGalleryInvite.tsp#L43) `[subscription] Microsoft.Compute/locations/{location}/sharedGallerySubscriptions/{sharedGallerySubscriptionId}/sharedGalleries/{sharedGalleryName}/accept` | B1 | Register `SharedGalleryInvite` (see model table); then add `@armResourceAction(SharedGalleryInvite)` |
| Unregistered resource | POST | [SharedGalleryInvites.gallerySharingReject](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/SharedGalleryInvite.tsp#L61) `[subscription] Microsoft.Compute/locations/{location}/sharedGallerySubscriptions/{sharedGallerySubscriptionId}/sharedGalleries/{sharedGalleryName}/reject` | B1 | Register `SharedGalleryInvite` (see model table); then add `@armResourceAction(SharedGalleryInvite)` |
| Unregistered resource | POST | [TenantLevelSharedGalleryInvites.tenantLevelGallerySharingAccept](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/TenantLevelSharedGalleryInvite.tsp#L43) `[tenant] Microsoft.Compute/locations/{location}/tenantLevelSharedGallerySubscriptions/{sharedGallerySubscriptionId}/sharedGalleries/{sharedGalleryName}/accept` | B1 | Register `TenantLevelSharedGalleryInvite` (see model table); then add `@armResourceAction(TenantLevelSharedGalleryInvite)` |
| Unregistered resource | POST | [TenantLevelSharedGalleryInvites.tenantLevelGallerySharingReject](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/ComputeGallery/TenantLevelSharedGalleryInvite.tsp#L61) `[tenant] Microsoft.Compute/locations/{location}/tenantLevelSharedGallerySubscriptions/{sharedGallerySubscriptionId}/sharedGalleries/{sharedGalleryName}/reject` | B1 | Register `TenantLevelSharedGalleryInvite` (see model table); then add `@armResourceAction(TenantLevelSharedGalleryInvite)` |

**Open questions / uncertainty**

- Shared/community gallery resources are tenant-visible projections; confirm they should be modeled as registered resources rather than provider operations.
- Which resource does the operation using `GallerySoftDeletedResourceList` belong to (if any)?
- Unregistered child type under `Gallery` (`/softdeletedartifacttypes/{}/artifacts/{}/versions`); confirm whether it should be a registered resource.

### cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB

- Priority: **P0** · latest `2026-09-01-preview` (added 2026-11-17) · 16 findings (No operation decorator: 3, Needs review: 13) · registered resources: 59 · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| No operation decorator | PUT | [DatabaseAccounts.createOrUpdate](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/DatabaseAccountGetResults.tsp#L58) `[resourceGroup] Microsoft.DocumentDB/databaseAccounts/{accountName}` | C | Add `@armResourceCreateOrUpdate(DatabaseAccountGetResults)` |
| No operation decorator | PUT | [NotebookWorkspaces.createOrUpdate](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/NotebookWorkspace.tsp#L43) `[resourceGroup] Microsoft.DocumentDB/databaseAccounts/{accountName}/notebookWorkspaces/{notebookWorkspaceName}` | C | Add `@armResourceCreateOrUpdate(NotebookWorkspace)` |
| No operation decorator | GET | [SoftDeletedDatabaseAccounts.listByLocation](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L321) `[subscription] Microsoft.DocumentDB/locations/{location}/softDeletedDatabaseAccounts` | C | Add `@armResourceAction(LocationGetResult)` (GET sub-view) or `@providerOperation` |
| Needs review | HEAD | [DatabaseAccountsOperationGroup.checkNameExists](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/routes.tsp#L23) `[tenant] Microsoft.DocumentDB/databaseAccountNames/{accountName}` | A | RP-level action / name check with no owning resource instance; mark `@providerOperation` |
| Needs review | GET | [SoftDeletedDatabaseAccounts.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L292) `[resourceGroup] Microsoft.DocumentDB/locations/{location}/softDeletedDatabaseAccounts/{accountName}` | A | Location-scoped operation; mark `@providerOperation` unless a location-based resource is modeled (`@locationResource`) |
| Needs review | GET | [SoftDeletedDatabaseAccounts.listByResourceGroupAndLocation](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L337) `[resourceGroup] Microsoft.DocumentDB/locations/{location}/softDeletedDatabaseAccounts` | A | Location-scoped operation; mark `@providerOperation` unless a location-based resource is modeled (`@locationResource`) |
| Needs review | DELETE | [SoftDeletedDatabaseAccounts.restore](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L353) `[resourceGroup] Microsoft.DocumentDB/locations/{location}/softDeletedDatabaseAccounts/{accountName}?softDeleteActionKind=RestoreSoftDeletedResource` | A | Location-scoped operation; mark `@providerOperation` unless a location-based resource is modeled (`@locationResource`) |
| Needs review | DELETE | [SoftDeletedDatabaseAccounts.purge](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L386) `[resourceGroup] Microsoft.DocumentDB/locations/{location}/softDeletedDatabaseAccounts/{accountName}?softDeleteActionKind=PermanentDeleteResource` | A | Location-scoped operation; mark `@providerOperation` unless a location-based resource is modeled (`@locationResource`) |
| Needs review | GET | [SoftDeletedSqlDatabases.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L428) `[resourceGroup] Microsoft.DocumentDB/locations/{location}/softDeletedDatabaseAccounts/{accountName}/softDeletedSqlDatabases/{databaseName}` | A | Location-scoped operation; mark `@providerOperation` unless a location-based resource is modeled (`@locationResource`) |
| Needs review | GET | [SoftDeletedSqlDatabases.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L461) `[resourceGroup] Microsoft.DocumentDB/locations/{location}/softDeletedDatabaseAccounts/{accountName}/softDeletedSqlDatabases` | A | Location-scoped operation; mark `@providerOperation` unless a location-based resource is modeled (`@locationResource`) |
| Needs review | DELETE | [SoftDeletedSqlDatabases.restore](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L486) `[resourceGroup] Microsoft.DocumentDB/locations/{location}/softDeletedDatabaseAccounts/{accountName}/softDeletedSqlDatabases/{databaseName}?softDeleteActionKind=RestoreSoftDeletedResource` | A | Location-scoped operation; mark `@providerOperation` unless a location-based resource is modeled (`@locationResource`) |
| Needs review | DELETE | [SoftDeletedSqlDatabases.purge](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L526) `[resourceGroup] Microsoft.DocumentDB/locations/{location}/softDeletedDatabaseAccounts/{accountName}/softDeletedSqlDatabases/{databaseName}?softDeleteActionKind=PermanentDeleteResource` | A | Location-scoped operation; mark `@providerOperation` unless a location-based resource is modeled (`@locationResource`) |
| Needs review | GET | [SoftDeletedSqlContainers.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L575) `[resourceGroup] Microsoft.DocumentDB/locations/{location}/softDeletedDatabaseAccounts/{accountName}/softDeletedSqlDatabases/{databaseName}/softDeletedSqlContainers/{containerName}` | A | Location-scoped operation; mark `@providerOperation` unless a location-based resource is modeled (`@locationResource`) |
| Needs review | GET | [SoftDeletedSqlContainers.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L615) `[resourceGroup] Microsoft.DocumentDB/locations/{location}/softDeletedDatabaseAccounts/{accountName}/softDeletedSqlDatabases/{databaseName}/softDeletedSqlContainers` | A | Location-scoped operation; mark `@providerOperation` unless a location-based resource is modeled (`@locationResource`) |
| Needs review | DELETE | [SoftDeletedSqlContainers.restore](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L647) `[resourceGroup] Microsoft.DocumentDB/locations/{location}/softDeletedDatabaseAccounts/{accountName}/softDeletedSqlDatabases/{databaseName}/softDeletedSqlContainers/{containerName}?softDeleteActionKind=RestoreSoftDeletedResource` | A | Location-scoped operation; mark `@providerOperation` unless a location-based resource is modeled (`@locationResource`) |
| Needs review | DELETE | [SoftDeletedSqlContainers.purge](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L694) `[resourceGroup] Microsoft.DocumentDB/locations/{location}/softDeletedDatabaseAccounts/{accountName}/softDeletedSqlDatabases/{databaseName}/softDeletedSqlContainers/{containerName}?softDeleteActionKind=PermanentDeleteResource` | A | Location-scoped operation; mark `@providerOperation` unless a location-based resource is modeled (`@locationResource`) |

**Open questions / uncertainty**

- Location-scoped route `locations/{location}/softDeletedDatabaseAccounts/{accountName}` nests resource-like segments; confirm whether these are registered location-based resources.
- GET `/softdeleteddatabaseaccounts` on `LocationGetResult`: is it a singleton child resource, a read action, or a provider operation?
- Location-scoped route `locations/{location}/softDeletedDatabaseAccounts/{accountName}?softDeleteActionKind=RestoreSoftDeletedResource` nests resource-like segments; confirm whether these are registered location-based resources.
- Location-scoped route `locations/{location}/softDeletedDatabaseAccounts/{accountName}?softDeleteActionKind=PermanentDeleteResource` nests resource-like segments; confirm whether these are registered location-based resources.
- Location-scoped route `locations/{location}/softDeletedDatabaseAccounts/{accountName}/softDeletedSqlDatabases/{databaseName}` nests resource-like segments; confirm whether these are registered location-based resources.
- Location-scoped route `locations/{location}/softDeletedDatabaseAccounts/{accountName}/softDeletedSqlDatabases` nests resource-like segments; confirm whether these are registered location-based resources.
- Location-scoped route `locations/{location}/softDeletedDatabaseAccounts/{accountName}/softDeletedSqlDatabases/{databaseName}?softDeleteActionKind=RestoreSoftDeletedResource` nests resource-like segments; confirm whether these are registered location-based resources.
- Location-scoped route `locations/{location}/softDeletedDatabaseAccounts/{accountName}/softDeletedSqlDatabases/{databaseName}?softDeleteActionKind=PermanentDeleteResource` nests resource-like segments; confirm whether these are registered location-based resources.
- Location-scoped route `locations/{location}/softDeletedDatabaseAccounts/{accountName}/softDeletedSqlDatabases/{databaseName}/softDeletedSqlContainers/{containerName}` nests resource-like segments; confirm whether these are registered location-based resources.
- Location-scoped route `locations/{location}/softDeletedDatabaseAccounts/{accountName}/softDeletedSqlDatabases/{databaseName}/softDeletedSqlContainers` nests resource-like segments; confirm whether these are registered location-based resources.
- Location-scoped route `locations/{location}/softDeletedDatabaseAccounts/{accountName}/softDeletedSqlDatabases/{databaseName}/softDeletedSqlContainers/{containerName}?softDeleteActionKind=RestoreSoftDeletedResource` nests resource-like segments; confirm whether these are registered location-based resources.
- Location-scoped route `locations/{location}/softDeletedDatabaseAccounts/{accountName}/softDeletedSqlDatabases/{databaseName}/softDeletedSqlContainers/{containerName}?softDeleteActionKind=PermanentDeleteResource` nests resource-like segments; confirm whether these are registered location-based resources.

### compute/resource-manager/Microsoft.Compute/Compute/Compute

- Priority: **P0** · latest `2026-04-01` (added 2026-08-12) · 15 findings (Provider operation: 2, Needs review: 3, Unregistered resource: 10) · registered resources: 26 (+2 after recipe B) · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Resource models to fix**

| Model | Current shape | Ops | Recipe | Suggested API-neutral fix |
|---|---|---|---|---|
| [`VirtualMachineScaleSetExtension`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineScaleSetExtension.tsp#L25) | customAzureResource,extends:SubResourceReadOnly,parentResource | 5 | B2w | Register without changing the base: declare `model VirtualMachineScaleSetExtension is <Template><Props> { ...existing body }` where the template `extends SubResourceReadOnly` and carries `@Azure.ResourceManager.Private.armResourceWithParameter(Props, "<segment>", "<keyName>")` (does not seal `name` to read-only) (`allOf` stays `SubResourceReadOnly`), or put `@Azure.ResourceManager.Private.armResourceWithParameter(Props, "<segment>", "<keyName>")` (does not seal `name` to read-only) directly on the model. Keep `@customAzureResource`. |
| [`VirtualMachineScaleSetVMExtension`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineScaleSetVMExtension.tsp#L25) | customAzureResource,extends:SubResourceReadOnly,parentResource | 5 | B2 | Register without changing the base: declare `model VirtualMachineScaleSetVMExtension is <Template><Props> { ...existing body }` where the template `extends SubResourceReadOnly` and carries `@Azure.ResourceManager.Private.armResourceInternal(Props)` (`allOf` stays `SubResourceReadOnly`), or put `@Azure.ResourceManager.Private.armResourceInternal(Props)` directly on the model. Keep `@customAzureResource`. |

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Unregistered resource | GET | [VirtualMachineScaleSetExtensions.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineScaleSetExtension.tsp#L57) `[resourceGroup] Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}/extensions/{vmssExtensionName}` | B2w | Register `VirtualMachineScaleSetExtension` (see model table); then add `@armResourceRead(VirtualMachineScaleSetExtension)` |
| Unregistered resource | PUT | [VirtualMachineScaleSetExtensions.createOrUpdate](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineScaleSetExtension.tsp#L71) `[resourceGroup] Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}/extensions/{vmssExtensionName}` | B2w | Register `VirtualMachineScaleSetExtension` (see model table); then add `@armResourceCreateOrUpdate(VirtualMachineScaleSetExtension)` |
| Unregistered resource | PATCH | [VirtualMachineScaleSetExtensions.update](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineScaleSetExtension.tsp#L81) `[resourceGroup] Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}/extensions/{vmssExtensionName}` | B2w | Register `VirtualMachineScaleSetExtension` (see model table) |
| Unregistered resource | DELETE | [VirtualMachineScaleSetExtensions.delete](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineScaleSetExtension.tsp#L99) `[resourceGroup] Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}/extensions/{vmssExtensionName}` | B2w | Register `VirtualMachineScaleSetExtension` (see model table); then add `@armResourceDelete(VirtualMachineScaleSetExtension)` |
| Unregistered resource | GET | [VirtualMachineScaleSetExtensions.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineScaleSetExtension.tsp#L104) `[resourceGroup] Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}/extensions` | B2w | Register `VirtualMachineScaleSetExtension` (see model table); then add `@armResourceList(VirtualMachineScaleSetExtension)` |
| Unregistered resource | GET | [VirtualMachineScaleSetVMExtensions.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineScaleSetVMExtension.tsp#L97) `[resourceGroup] Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}/virtualMachines/{instanceId}/extensions/{vmExtensionName}` | B2 | Register `VirtualMachineScaleSetVMExtension` (see model table); then add `@armResourceRead(VirtualMachineScaleSetVMExtension)` |
| Unregistered resource | PUT | [VirtualMachineScaleSetVMExtensions.createOrUpdate](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineScaleSetVMExtension.tsp#L113) `[resourceGroup] Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}/virtualMachines/{instanceId}/extensions/{vmExtensionName}` | B2 | Register `VirtualMachineScaleSetVMExtension` (see model table); then add `@armResourceCreateOrUpdate(VirtualMachineScaleSetVMExtension)` |
| Unregistered resource | PATCH | [VirtualMachineScaleSetVMExtensions.update](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineScaleSetVMExtension.tsp#L125) `[resourceGroup] Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}/virtualMachines/{instanceId}/extensions/{vmExtensionName}` | B2 | Register `VirtualMachineScaleSetVMExtension` (see model table); then add `@armResourceUpdate(VirtualMachineScaleSetVMExtension)` |
| Unregistered resource | DELETE | [VirtualMachineScaleSetVMExtensions.delete](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineScaleSetVMExtension.tsp#L141) `[resourceGroup] Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}/virtualMachines/{instanceId}/extensions/{vmExtensionName}` | B2 | Register `VirtualMachineScaleSetVMExtension` (see model table); then add `@armResourceDelete(VirtualMachineScaleSetVMExtension)` |
| Unregistered resource | GET | [VirtualMachineScaleSetVMExtensions.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineScaleSetVMExtension.tsp#L148) `[resourceGroup] Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}/virtualMachines/{instanceId}/extensions` | B2 | Register `VirtualMachineScaleSetVMExtension` (see model table) |
| Provider operation | GET | [Operations.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/main.tsp#L98) `[tenant] Microsoft.Compute/operations` | A | Add `@providerOperation` |
| Provider operation | GET | [VirtualMachineRunCommandsOperationGroup.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/routes.tsp#L615) `[subscription] Microsoft.Compute/locations/{location}/runCommands/{commandId}` | A | Add `@providerOperation` |
| Needs review | GET | [VirtualMachineImagesEdgeZoneOperationGroup.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/routes.tsp#L270) `[subscription] Microsoft.Compute/locations/{location}/edgeZones/{edgeZone}/publishers/{publisherName}/artifacttypes/vmimage/offers/{offer}/skus/{skus}/versions/{version}` | D | Child of `Location` (+12 segments): register the intermediate child resource with `@parentResource(Location)`, then decorate |
| Needs review | GET | [VirtualMachineImagesOperationGroup.listWithProperties](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/routes.tsp#L471) `[subscription] Microsoft.Compute/locations/{location}/publishers/{publisherName}/artifacttypes/vmimage/offers/{offer}/skus/{skus}/versions?$expand=Properties` | D | Child of `Publisher` (+7 segments): register the intermediate child resource with `@parentResource(Publisher)`, then decorate |
| Needs review | GET | [VirtualMachineImagesOperationGroup.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/routes.tsp#L519) `[subscription] Microsoft.Compute/locations/{location}/publishers/{publisherName}/artifacttypes/vmimage/offers/{offer}/skus/{skus}/versions/{version}` | D | Child of `Publisher` (+8 segments): register the intermediate child resource with `@parentResource(Publisher)`, then decorate |

**Open questions / uncertainty**

- `VirtualMachineScaleSetExtension` has no `@key`/`@segment` name property; registration requires one. Adding `...ResourceNameParameter` may change the emitted `name` property - verify.
- `VirtualMachineScaleSetVMExtension` has no `@key`/`@segment` name property; registration requires one. Adding `...ResourceNameParameter` may change the emitted `name` property - verify.
- Unregistered child type under `Location` (`/edgezones/{}/publishers/{}/artifacttypes/vmimage/offers/{}/skus/{}/versions/{}`); confirm whether it should be a registered resource.
- Unregistered child type under `Publisher` (`/artifacttypes/vmimage/offers/{}/skus/{}/versions?$expand=properties`); confirm whether it should be a registered resource.
- Unregistered child type under `Publisher` (`/artifacttypes/vmimage/offers/{}/skus/{}/versions/{}`); confirm whether it should be a registered resource.

### trafficmanager/resource-manager/Microsoft.Network/TrafficManager

- Priority: **P0** · latest `2026-09-01` (added 2026-09-08) · 15 findings (Unregistered resource: 15) · registered resources: 0 (+5 after recipe B) · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Resource models to fix**

| Model | Current shape | Ops | Recipe | Suggested API-neutral fix |
|---|---|---|---|---|
| [`Endpoint`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/Endpoint.tsp#L23) | extends:ProxyResource,parentResource | 4 | B2 | Register without changing the base: declare `model Endpoint is <Template><Props> { ...existing body }` where the template `extends ProxyResource` and carries `@Azure.ResourceManager.Private.armResourceInternal(Props)` (`allOf` stays `ProxyResource`), or put `@Azure.ResourceManager.Private.armResourceInternal(Props)` directly on the model. |
| [`HeatMapModel`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/HeatMapModel.tsp#L21) | extends:ProxyResource,parentResource | 1 | B2 | Register without changing the base: declare `model HeatMapModel is <Template><Props> { ...existing body }` where the template `extends ProxyResource` and carries `@Azure.ResourceManager.Private.armResourceInternal(Props)` (`allOf` stays `ProxyResource`), or put `@Azure.ResourceManager.Private.armResourceInternal(Props)` directly on the model. |
| [`Profile`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/Profile.tsp#L21) | extends:TrackedResource | 6 | B2 | Register without changing the base: declare `model Profile is <Template><Props> { ...existing body }` where the template `extends TrackedResource` and carries `@Azure.ResourceManager.Private.armResourceInternal(Props)` (`allOf` stays `TrackedResource`), or put `@Azure.ResourceManager.Private.armResourceInternal(Props)` directly on the model. |
| [`TrafficManagerGeographicHierarchy`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/TrafficManagerGeographicHierarchy.tsp#L20) | extends:ProxyResource,scopeDecorator | 1 | B2 | Register without changing the base: declare `model TrafficManagerGeographicHierarchy is <Template><Props> { ...existing body }` where the template `extends ProxyResource` and carries `@Azure.ResourceManager.Private.armResourceInternal(Props)` (`allOf` stays `ProxyResource`), or put `@Azure.ResourceManager.Private.armResourceInternal(Props)` directly on the model. |
| [`UserMetricsModel`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/UserMetricsModel.tsp#L20) | extends:ProxyResource,scopeDecorator | 3 | B2 | Register without changing the base: declare `model UserMetricsModel is <Template><Props> { ...existing body }` where the template `extends ProxyResource` and carries `@Azure.ResourceManager.Private.armResourceInternal(Props)` (`allOf` stays `ProxyResource`), or put `@Azure.ResourceManager.Private.armResourceInternal(Props)` directly on the model. |

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Unregistered resource | GET | [Endpoints.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/Endpoint.tsp#L63) `[resourceGroup] Microsoft.Network/trafficmanagerprofiles/{profileName}/{endpointType}/{endpointName}` | B2 | Register `Endpoint` (see model table) |
| Unregistered resource | PUT | [Endpoints.createOrUpdate](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/Endpoint.tsp#L68) `[resourceGroup] Microsoft.Network/trafficmanagerprofiles/{profileName}/{endpointType}/{endpointName}` | B2 | Register `Endpoint` (see model table) |
| Unregistered resource | PATCH | [Endpoints.update](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/Endpoint.tsp#L74) `[resourceGroup] Microsoft.Network/trafficmanagerprofiles/{profileName}/{endpointType}/{endpointName}` | B2 | Register `Endpoint` (see model table) |
| Unregistered resource | DELETE | [Endpoints.delete](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/Endpoint.tsp#L80) `[resourceGroup] Microsoft.Network/trafficmanagerprofiles/{profileName}/{endpointType}/{endpointName}` | B2 | Register `Endpoint` (see model table) |
| Unregistered resource | GET | [HeatMapModels.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/HeatMapModel.tsp#L59) `[resourceGroup] Microsoft.Network/trafficmanagerprofiles/{profileName}/heatMaps/{heatMapType}` | B2 | Register `HeatMapModel` (see model table) |
| Unregistered resource | GET | [Profiles.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/Profile.tsp#L48) `[resourceGroup] Microsoft.Network/trafficmanagerprofiles/{profileName}` | B2 | Register `Profile` (see model table) |
| Unregistered resource | PUT | [Profiles.createOrUpdate](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/Profile.tsp#L53) `[resourceGroup] Microsoft.Network/trafficmanagerprofiles/{profileName}` | B2 | Register `Profile` (see model table) |
| Unregistered resource | PATCH | [Profiles.update](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/Profile.tsp#L59) `[resourceGroup] Microsoft.Network/trafficmanagerprofiles/{profileName}` | B2 | Register `Profile` (see model table) |
| Unregistered resource | DELETE | [Profiles.delete](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/Profile.tsp#L65) `[resourceGroup] Microsoft.Network/trafficmanagerprofiles/{profileName}` | B2 | Register `Profile` (see model table) |
| Unregistered resource | GET | [Profiles.listBySubscription](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/Profile.tsp#L74) `[subscription] Microsoft.Network/trafficmanagerprofiles` | B2 | Register `Profile` (see model table) |
| Unregistered resource | GET | [Profiles.listByResourceGroup](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/Profile.tsp#L87) `[resourceGroup] Microsoft.Network/trafficmanagerprofiles` | B2 | Register `Profile` (see model table) |
| Unregistered resource | GET | [TrafficManagerGeographicHierarchies.getDefault](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/TrafficManagerGeographicHierarchy.tsp#L46) `[tenant] Microsoft.Network/trafficManagerGeographicHierarchies/default` | B2 | Register `TrafficManagerGeographicHierarchy` (see model table) |
| Unregistered resource | GET | [UserMetricsModels.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/UserMetricsModel.tsp#L48) `[subscription] Microsoft.Network/trafficManagerUserMetricsKeys/default` | B2 | Register `UserMetricsModel` (see model table) |
| Unregistered resource | PUT | [UserMetricsModels.createOrUpdate](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/UserMetricsModel.tsp#L54) `[subscription] Microsoft.Network/trafficManagerUserMetricsKeys/default` | B2 | Register `UserMetricsModel` (see model table) |
| Unregistered resource | DELETE | [UserMetricsModels.delete](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/UserMetricsModel.tsp#L65) `[subscription] Microsoft.Network/trafficManagerUserMetricsKeys/default` | B2 | Register `UserMetricsModel` (see model table) |

**Open questions / uncertainty**

- `Endpoint` has no `@key`/`@segment` name property; registration requires one. Adding `...ResourceNameParameter` may change the emitted `name` property - verify.
- `HeatMapModel` has no `@key`/`@segment` name property; registration requires one. Adding `...ResourceNameParameter` may change the emitted `name` property - verify.
- `Profile` has no `@key`/`@segment` name property; registration requires one. Adding `...ResourceNameParameter` may change the emitted `name` property - verify.
- `TrafficManagerGeographicHierarchy` has no `@key`/`@segment` name property; registration requires one. Adding `...ResourceNameParameter` may change the emitted `name` property - verify.
- `UserMetricsModel` has no `@key`/`@segment` name property; registration requires one. Adding `...ResourceNameParameter` may change the emitted `name` property - verify.
- This spec registers **no** resources. Decide whether it owns any resource types (register them locally). For parents owned by another spec: same provider namespace → `Legacy.LegacyOperations`/`RoutedOperations` with the parent's path parameters; different provider namespace → `@armVirtualResource` stub.

### containerinstance/resource-manager/Microsoft.ContainerInstance/ContainerInstance

- Priority: **P0** · latest `2026-09-01-preview` (added 2026-09-01) · 12 findings (Unregistered resource: 11, Needs review: 1) · registered resources: 6 (+1 after recipe B) · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/containerinstance/resource-manager/Microsoft.ContainerInstance/ContainerInstance/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Resource models to fix**

| Model | Current shape | Ops | Recipe | Suggested API-neutral fix |
|---|---|---|---|---|
| [`ContainerGroup`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/containerinstance/resource-manager/Microsoft.ContainerInstance/ContainerInstance/ContainerGroup.tsp#L22) | customAzureResource,extends:Foundations.ProxyResource,nameParam | 11 | B2 | Register without changing the base: declare `model ContainerGroup is <Template><Props> { ...existing body }` where the template `extends Foundations.ProxyResource` and carries `@Azure.ResourceManager.Private.armResourceInternal(Props)` (`allOf` stays `Foundations.ProxyResource`), or put `@Azure.ResourceManager.Private.armResourceInternal(Props)` directly on the model. Keep `@customAzureResource`. |

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Unregistered resource | GET | [ContainerGroups.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/containerinstance/resource-manager/Microsoft.ContainerInstance/ContainerInstance/ContainerGroup.tsp#L48) `[resourceGroup] Microsoft.ContainerInstance/containerGroups/{containerGroupName}` | B2 | Register `ContainerGroup` (see model table) |
| Unregistered resource | PUT | [ContainerGroups.createOrUpdate](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/containerinstance/resource-manager/Microsoft.ContainerInstance/ContainerInstance/ContainerGroup.tsp#L54) `[resourceGroup] Microsoft.ContainerInstance/containerGroups/{containerGroupName}` | B2 | Register `ContainerGroup` (see model table) |
| Unregistered resource | PATCH | [ContainerGroups.update](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/containerinstance/resource-manager/Microsoft.ContainerInstance/ContainerInstance/ContainerGroup.tsp#L66) `[resourceGroup] Microsoft.ContainerInstance/containerGroups/{containerGroupName}` | B2 | Register `ContainerGroup` (see model table); then add `@armResourceUpdate(ContainerGroup)` |
| Unregistered resource | DELETE | [ContainerGroups.delete](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/containerinstance/resource-manager/Microsoft.ContainerInstance/ContainerInstance/ContainerGroup.tsp#L78) `[resourceGroup] Microsoft.ContainerInstance/containerGroups/{containerGroupName}` | B2 | Register `ContainerGroup` (see model table) |
| Unregistered resource | POST | [ContainerGroups.restart](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/containerinstance/resource-manager/Microsoft.ContainerInstance/ContainerInstance/ContainerGroup.tsp#L93) `[resourceGroup] Microsoft.ContainerInstance/containerGroups/{containerGroupName}/restart` | B2 | Register `ContainerGroup` (see model table) |
| Unregistered resource | POST | [ContainerGroups.stop](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/containerinstance/resource-manager/Microsoft.ContainerInstance/ContainerInstance/ContainerGroup.tsp#L107) `[resourceGroup] Microsoft.ContainerInstance/containerGroups/{containerGroupName}/stop` | B2 | Register `ContainerGroup` (see model table) |
| Unregistered resource | POST | [ContainerGroups.start](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/containerinstance/resource-manager/Microsoft.ContainerInstance/ContainerInstance/ContainerGroup.tsp#L119) `[resourceGroup] Microsoft.ContainerInstance/containerGroups/{containerGroupName}/start` | B2 | Register `ContainerGroup` (see model table) |
| Unregistered resource | GET | [ContainerGroups.getOutboundNetworkDependenciesEndpoints](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/containerinstance/resource-manager/Microsoft.ContainerInstance/ContainerInstance/ContainerGroup.tsp#L134) `[resourceGroup] Microsoft.ContainerInstance/containerGroups/{containerGroupName}/outboundNetworkDependenciesEndpoints` | B2 | Register `ContainerGroup` (see model table) |
| Unregistered resource | GET | [ContainerGroups.listLogs](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/containerinstance/resource-manager/Microsoft.ContainerInstance/ContainerInstance/ContainerGroup.tsp#L147) `[resourceGroup] Microsoft.ContainerInstance/containerGroups/{containerGroupName}/containers/{containerName}/logs` | B2 | Register `ContainerGroup` (see model table) |
| Unregistered resource | POST | [ContainerGroups.executeCommand](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/containerinstance/resource-manager/Microsoft.ContainerInstance/ContainerInstance/ContainerGroup.tsp#L179) `[resourceGroup] Microsoft.ContainerInstance/containerGroups/{containerGroupName}/containers/{containerName}/exec` | B2 | Register `ContainerGroup` (see model table) |
| Unregistered resource | POST | [ContainerGroups.attach](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/containerinstance/resource-manager/Microsoft.ContainerInstance/ContainerInstance/ContainerGroup.tsp#L198) `[resourceGroup] Microsoft.ContainerInstance/containerGroups/{containerGroupName}/containers/{containerName}/attach` | B2 | Register `ContainerGroup` (see model table) |
| Needs review | DELETE | [SubnetServiceAssociationLinkOperationGroup.delete](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/containerinstance/resource-manager/Microsoft.ContainerInstance/ContainerInstance/routes.tsp#L116) `[extension] Microsoft.ContainerInstance/serviceAssociationLinks/default` | A | List over an arbitrary extension scope (`{scope}`/`{resourceUri}` prefix, or under another RP's resource) with no item instance path in this spec; mark `@providerOperation` unless the items are addressable extension resources (then register with `ExtensionResource<>`) |

**Open questions / uncertainty**

- Is each item returned by `serviceAssociationLinks/default` individually addressable as `{scope}/providers/Microsoft.ContainerInstance/serviceAssociationLinks/{name}`? If yes, it is an extension resource to register; otherwise `@providerOperation`.

### web/resource-manager/Microsoft.Web/AppService

- Priority: **P0** · latest `2026-09-01` (added 2026-11-13) · 11 findings (Needs review: 5, Provider operation: 1, Unregistered resource: 1, Wrong resource: 2, Wrong operation decorator: 2) · registered resources: 153 (+1 after recipe B) · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/web/resource-manager/Microsoft.Web/AppService/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Resource models to fix**

| Model | Current shape | Ops | Recipe | Suggested API-neutral fix |
|---|---|---|---|---|
| `Resource` | not-found | 1 | E0 | `Resource` (library/common type) is not a resource; the operation references the wrong model. Point it at the real resource, or mark the operation `@providerOperation`. |

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Unregistered resource | GET | [StaticSitesAsyncOperations.getOperationResult](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSitesAsyncOperations.tsp#L46) `[subscription] Microsoft.Web/locations/{location}/staticSitesOperationResults/{operationId}` | A | Referenced model `Resource` is not the resource; Async operation status/result endpoint; mark `@providerOperation` |
| Wrong resource | GET | [AppServiceEnvironmentRecommendations.listRecommendedRulesForHostingEnvironment](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L424) `[resourceGroup] Microsoft.Web/hostingEnvironments/{name}/recommendations` | E | Re-associate with `HostingEnvironmentRecommendation` (`@armResourceList(HostingEnvironmentRecommendation)`) |
| Wrong resource | GET | [SiteRecommendations.listRecommendedRulesForWebApp](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1405) `[resourceGroup] Microsoft.Web/sites/{name}/recommendations` | E | Re-associate with `SiteRecommendation` (`@armResourceList(SiteRecommendation)`) |
| Wrong operation decorator | GET | [AppServiceEnvironmentRecommendations.listRecommendedRulesForHostingEnvironment](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L424) `[resourceGroup] Microsoft.Web/hostingEnvironments/{name}/recommendations` | E | Change to `@armResourceList(HostingEnvironmentRecommendation)` |
| Wrong operation decorator | GET | [SiteRecommendations.listRecommendedRulesForWebApp](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1405) `[resourceGroup] Microsoft.Web/sites/{name}/recommendations` | E | Change to `@armResourceList(SiteRecommendation)` |
| Provider operation | GET | [GlobalOperationGroup.getSubscriptionOperationWithAsyncResponse](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L336) `[subscription] Microsoft.Web/locations/{location}/operations/{operationId}` | A | Add `@providerOperation` |
| Needs review | POST | [Web.validateMove](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L28) `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/validateMoveResources` | A | Route has no `/providers/{namespace}` segment (ARM core or resource-ID-based route); mark `@providerOperation` |
| Needs review | POST | [Web.validate](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L49) `[resourceGroup] Microsoft.Web/validate` | A | RP-level action / name check with no owning resource instance; mark `@providerOperation` |
| Needs review | POST | [Web.move](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L312) `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/moveResources` | A | Route has no `/providers/{namespace}` segment (ARM core or resource-ID-based route); mark `@providerOperation` |
| Needs review | GET | [ResourceHealthMetadataNonResourceOperationGroup.listByResourceGroup](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L566) `[resourceGroup] Microsoft.Web/resourceHealthMetadata` | D | No registered resource for `Microsoft.Web/resourceHealthMetadata`: register it (recipe B, with `@parentResource` as needed) and decorate this operation, or mark `@providerOperation` |
| Needs review | GET | [StaticSitesAsyncOperations.getOperationStatus](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSitesAsyncOperations.tsp#L26) `[subscription] Microsoft.Web/locations/{location}/staticSitesOperationStatuses/{operationId}` | D | Child of `Location` (+2 segments): register the intermediate child resource with `@parentResource(Location)`, then decorate |

**Open questions / uncertainty**

- Core/ID-based routes (e.g. `/{resourceId}`, `/subscriptions/{id}/tagNames`) cannot be modeled as RP resources; confirm `@providerOperation` (or a rule exemption) is the intended outcome.
- Is `Microsoft.Web/resourceHealthMetadata` a real resource type owned by this spec? Decide between registering it and `@providerOperation`.
- Unregistered child type under `Location` (`/staticsitesoperationstatuses/{}`); confirm whether it should be a registered resource.
- Changing the associated resource/lifecycle may change SDK operation grouping (no OpenAPI change expected if templates are not swapped); confirm with SDK owners.

### servicefabricmanagedclusters/resource-manager/Microsoft.ServiceFabric/ServiceFabricManagedClusters

- Priority: **P0** · latest `2026-09-01-preview` (added 2026-11-23) · 9 findings (Unregistered resource: 1, Needs review: 6, Provider operation: 2) · registered resources: 6 · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/servicefabricmanagedclusters/resource-manager/Microsoft.ServiceFabric/ServiceFabricManagedClusters/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Resource models to fix**

| Model | Current shape | Ops | Recipe | Suggested API-neutral fix |
|---|---|---|---|---|
| [`OperationListResult`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/servicefabricmanagedclusters/resource-manager/Microsoft.ServiceFabric/ServiceFabricManagedClusters/models.tsp#L262) | is:Core.Page | 1 | E0 | `OperationListResult` is not a resource; the operation decorator/template likely references the wrong model. Point it at the real resource, or mark the operation `@providerOperation`. |

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Unregistered resource | GET | [Operations.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/servicefabricmanagedclusters/resource-manager/Microsoft.ServiceFabric/ServiceFabricManagedClusters/main.tsp#L49) `[tenant] Microsoft.ServiceFabric/operations` | A | Referenced model `OperationListResult` is not the resource; RP operations list; use the standard `Operations` interface or mark `@providerOperation` |
| Provider operation | GET | [OperationResults.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/servicefabricmanagedclusters/resource-manager/Microsoft.ServiceFabric/ServiceFabricManagedClusters/Operations.tsp#L23) `[subscription] Microsoft.ServiceFabric/locations/{location}/managedClusterOperationResults/{operationId}` | A | Add `@providerOperation` |
| Provider operation | GET | [OperationStatus.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/servicefabricmanagedclusters/resource-manager/Microsoft.ServiceFabric/ServiceFabricManagedClusters/Operations.tsp#L51) `[subscription] Microsoft.ServiceFabric/locations/{location}/managedClusterOperations/{operationId}` | A | Add `@providerOperation` |
| Needs review | GET | [ManagedClusterVersion.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/servicefabricmanagedclusters/resource-manager/Microsoft.ServiceFabric/ServiceFabricManagedClusters/ManagedClusterCodeVersionResult.tsp#L52) `[subscription] Microsoft.ServiceFabric/locations/{location}/managedClusterVersions/{clusterVersion}` | A | Location-scoped operation; mark `@providerOperation` unless a location-based resource is modeled (`@locationResource`) |
| Needs review | GET | [ManagedClusterVersion.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/servicefabricmanagedclusters/resource-manager/Microsoft.ServiceFabric/ServiceFabricManagedClusters/ManagedClusterCodeVersionResult.tsp#L79) `[subscription] Microsoft.ServiceFabric/locations/{location}/managedClusterVersions` | A | Location-scoped operation; mark `@providerOperation` unless a location-based resource is modeled (`@locationResource`) |
| Needs review | GET | [ManagedClusterVersion.getByEnvironment](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/servicefabricmanagedclusters/resource-manager/Microsoft.ServiceFabric/ServiceFabricManagedClusters/ManagedClusterCodeVersionResult.tsp#L100) `[subscription] Microsoft.ServiceFabric/locations/{location}/environments/{environment}/managedClusterVersions/{clusterVersion}` | A | Location-scoped operation; mark `@providerOperation` unless a location-based resource is modeled (`@locationResource`) |
| Needs review | GET | [ManagedClusterVersion.listByEnvironment](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/servicefabricmanagedclusters/resource-manager/Microsoft.ServiceFabric/ServiceFabricManagedClusters/ManagedClusterCodeVersionResult.tsp#L133) `[subscription] Microsoft.ServiceFabric/locations/{location}/environments/{environment}/managedClusterVersions` | A | Location-scoped operation; mark `@providerOperation` unless a location-based resource is modeled (`@locationResource`) |
| Needs review | GET | [ManagedUnsupportedVMSizes.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/servicefabricmanagedclusters/resource-manager/Microsoft.ServiceFabric/ServiceFabricManagedClusters/ManagedVMSize.tsp#L57) `[subscription] Microsoft.ServiceFabric/locations/{location}/managedUnsupportedVMSizes/{vmSize}` | A | Location-scoped operation; mark `@providerOperation` unless a location-based resource is modeled (`@locationResource`) |
| Needs review | GET | [ManagedUnsupportedVMSizes.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/servicefabricmanagedclusters/resource-manager/Microsoft.ServiceFabric/ServiceFabricManagedClusters/ManagedVMSize.tsp#L86) `[subscription] Microsoft.ServiceFabric/locations/{location}/managedUnsupportedVMSizes` | A | Location-scoped operation; mark `@providerOperation` unless a location-based resource is modeled (`@locationResource`) |

**Open questions / uncertainty**

- Which resource does the operation using `OperationListResult` belong to (if any)?
- Location-scoped route `locations/{location}/managedClusterVersions/{clusterVersion}` nests resource-like segments; confirm whether these are registered location-based resources.
- Location-scoped route `locations/{location}/environments/{environment}/managedClusterVersions/{clusterVersion}` nests resource-like segments; confirm whether these are registered location-based resources.
- Location-scoped route `locations/{location}/environments/{environment}/managedClusterVersions` nests resource-like segments; confirm whether these are registered location-based resources.
- Location-scoped route `locations/{location}/managedUnsupportedVMSizes/{vmSize}` nests resource-like segments; confirm whether these are registered location-based resources.

### sql/resource-manager/Microsoft.Sql/SQL

- Priority: **P0** · latest `2026-11-01-preview` (added 2026-12-03) · 9 findings (Unregistered resource: 8, No operation decorator: 1) · registered resources: 142 (+2 after recipe B) · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/sql/resource-manager/Microsoft.Sql/SQL/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Resource models to fix**

| Model | Current shape | Ops | Recipe | Suggested API-neutral fix |
|---|---|---|---|---|
| [`FirewallRule`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/sql/resource-manager/Microsoft.Sql/SQL/FirewallRule.tsp#L23) | extends:ProxyResourceWithWritableName,parentResource | 4 | B2w | Register without changing the base: declare `model FirewallRule is <Template><Props> { ...existing body }` where the template `extends ProxyResourceWithWritableName` and carries `@Azure.ResourceManager.Private.armResourceWithParameter(Props, "<segment>", "<keyName>")` (does not seal `name` to read-only) (`allOf` stays `ProxyResourceWithWritableName`), or put `@Azure.ResourceManager.Private.armResourceWithParameter(Props, "<segment>", "<keyName>")` (does not seal `name` to read-only) directly on the model. |
| [`IPv6FirewallRule`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/sql/resource-manager/Microsoft.Sql/SQL/IPv6FirewallRule.tsp#L24) | extends:ProxyResourceWithWritableName,parentResource | 4 | B2w | Register without changing the base: declare `model IPv6FirewallRule is <Template><Props> { ...existing body }` where the template `extends ProxyResourceWithWritableName` and carries `@Azure.ResourceManager.Private.armResourceWithParameter(Props, "<segment>", "<keyName>")` (does not seal `name` to read-only) (`allOf` stays `ProxyResourceWithWritableName`), or put `@Azure.ResourceManager.Private.armResourceWithParameter(Props, "<segment>", "<keyName>")` (does not seal `name` to read-only) directly on the model. |

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Unregistered resource | GET | [FirewallRules.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/sql/resource-manager/Microsoft.Sql/SQL/FirewallRule.tsp#L37) `[resourceGroup] Microsoft.Sql/servers/{serverName}/firewallRules/{firewallRuleName}` | B2w | Register `FirewallRule` (see model table) |
| Unregistered resource | PUT | [FirewallRules.createOrUpdate](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/sql/resource-manager/Microsoft.Sql/SQL/FirewallRule.tsp#L52) `[resourceGroup] Microsoft.Sql/servers/{serverName}/firewallRules/{firewallRuleName}` | B2w | Register `FirewallRule` (see model table) |
| Unregistered resource | DELETE | [FirewallRules.delete](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/sql/resource-manager/Microsoft.Sql/SQL/FirewallRule.tsp#L67) `[resourceGroup] Microsoft.Sql/servers/{serverName}/firewallRules/{firewallRuleName}` | B2w | Register `FirewallRule` (see model table) |
| Unregistered resource | GET | [FirewallRules.listByServer](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/sql/resource-manager/Microsoft.Sql/SQL/FirewallRule.tsp#L83) `[resourceGroup] Microsoft.Sql/servers/{serverName}/firewallRules` | B2w | Register `FirewallRule` (see model table) |
| Unregistered resource | GET | [IPv6FirewallRules.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/sql/resource-manager/Microsoft.Sql/SQL/IPv6FirewallRule.tsp#L39) `[resourceGroup] Microsoft.Sql/servers/{serverName}/ipv6FirewallRules/{firewallRuleName}` | B2w | Register `IPv6FirewallRule` (see model table) |
| Unregistered resource | PUT | [IPv6FirewallRules.createOrUpdate](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/sql/resource-manager/Microsoft.Sql/SQL/IPv6FirewallRule.tsp#L54) `[resourceGroup] Microsoft.Sql/servers/{serverName}/ipv6FirewallRules/{firewallRuleName}` | B2w | Register `IPv6FirewallRule` (see model table) |
| Unregistered resource | DELETE | [IPv6FirewallRules.delete](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/sql/resource-manager/Microsoft.Sql/SQL/IPv6FirewallRule.tsp#L70) `[resourceGroup] Microsoft.Sql/servers/{serverName}/ipv6FirewallRules/{firewallRuleName}` | B2w | Register `IPv6FirewallRule` (see model table) |
| Unregistered resource | GET | [IPv6FirewallRules.listByServer](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/sql/resource-manager/Microsoft.Sql/SQL/IPv6FirewallRule.tsp#L86) `[resourceGroup] Microsoft.Sql/servers/{serverName}/ipv6FirewallRules` | B2w | Register `IPv6FirewallRule` (see model table) |
| No operation decorator | GET | [ReaderEndpointsList.listByDatabase](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ReaderEndpoint.tsp#L264) `[resourceGroup] Microsoft.Sql/servers/{serverName}/databases/{databaseName}/readerEndpoints` | C | Add `@armResourceAction(Database)` (GET sub-view) or `@providerOperation` |

**Open questions / uncertainty**

- `FirewallRule` has no `@key`/`@segment` name property; registration requires one. Adding `...ResourceNameParameter` may change the emitted `name` property - verify.
- `IPv6FirewallRule` has no `@key`/`@segment` name property; registration requires one. Adding `...ResourceNameParameter` may change the emitted `name` property - verify.
- GET `/readerendpoints` on `Database`: is it a singleton child resource, a read action, or a provider operation?

### applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components

- Priority: **P0** · latest `2025-01-23-preview` (added 2026-09-11) · 8 findings (Unregistered resource: 7, Needs review: 1) · registered resources: 0 (+1 after recipe B) · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Resource models to fix**

| Model | Current shape | Ops | Recipe | Suggested API-neutral fix |
|---|---|---|---|---|
| [`ApplicationInsightsComponent`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp#L23) | extends:ComponentsResource | 7 | B2 | Register without changing the base: declare `model ApplicationInsightsComponent is <Template><Props> { ...existing body }` where the template `extends ComponentsResource` and carries `@Azure.ResourceManager.Private.armResourceInternal(Props)` (`allOf` stays `ComponentsResource`), or put `@Azure.ResourceManager.Private.armResourceInternal(Props)` directly on the model. |

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Unregistered resource | GET | [ApplicationInsightsComponents.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp#L53) `[resourceGroup] Microsoft.Insights/components/{resourceName}` | B2 | Register `ApplicationInsightsComponent` (see model table) |
| Unregistered resource | PUT | [ApplicationInsightsComponents.createOrUpdate](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp#L62) `[resourceGroup] Microsoft.Insights/components/{resourceName}` | B2 | Register `ApplicationInsightsComponent` (see model table) |
| Unregistered resource | PATCH | [ApplicationInsightsComponents.updateTags](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp#L72) `[resourceGroup] Microsoft.Insights/components/{resourceName}` | B2 | Register `ApplicationInsightsComponent` (see model table); then add `@armResourceUpdate(ApplicationInsightsComponent)` |
| Unregistered resource | DELETE | [ApplicationInsightsComponents.delete](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp#L81) `[resourceGroup] Microsoft.Insights/components/{resourceName}` | B2 | Register `ApplicationInsightsComponent` (see model table) |
| Unregistered resource | GET | [ApplicationInsightsComponents.listByResourceGroup](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp#L89) `[resourceGroup] Microsoft.Insights/components` | B2 | Register `ApplicationInsightsComponent` (see model table) |
| Unregistered resource | GET | [ApplicationInsightsComponents.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp#L97) `[subscription] Microsoft.Insights/components` | B2 | Register `ApplicationInsightsComponent` (see model table); then add `@armResourceList(ApplicationInsightsComponent)` |
| Unregistered resource | POST | [ApplicationInsightsComponents.purge](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp#L110) `[resourceGroup] Microsoft.Insights/components/{resourceName}/purge` | B2 | Register `ApplicationInsightsComponent` (see model table) |
| Needs review | GET | [ComponentPurgeStatusOperationGroup.getPurgeStatus](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp#L128) `[resourceGroup] Microsoft.Insights/components/{resourceName}/operations/{purgeId}` | D | Child of `ApplicationInsightsComponent` (+2 segments): register the intermediate child resource with `@parentResource(ApplicationInsightsComponent)`, then decorate |

**Open questions / uncertainty**

- Unregistered child type under `ApplicationInsightsComponent` (`/operations/{}`); confirm whether it should be a registered resource.
- This spec registers **no** resources. Decide whether it owns any resource types (register them locally). For parents owned by another spec: same provider namespace → `Legacy.LegacyOperations`/`RoutedOperations` with the parent's path parameters; different provider namespace → `@armVirtualResource` stub.

### securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights

- Priority: **P0** · latest `2025-10-01-preview` (added 2026-07-12) · 8 findings (No operation decorator: 1, Needs review: 6, Unregistered resource: 1) · registered resources: 43 (+0 after recipe B) · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Resource models to fix**

| Model | Current shape | Ops | Recipe | Suggested API-neutral fix |
|---|---|---|---|---|
| [`ThreatIntelligenceIndicatorModel`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/models.tsp#L7677) | extends:ThreatIntelligenceInformation,parentResource | 1 | B2 | Register without changing the base: declare `model ThreatIntelligenceIndicatorModel is <Template><Props> { ...existing body }` where the template `extends ThreatIntelligenceInformation` and carries `@Azure.ResourceManager.Private.armResourceInternal(Props)` (`allOf` stays `ThreatIntelligenceInformation`), or put `@Azure.ResourceManager.Private.armResourceInternal(Props)` directly on the model. |

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Unregistered resource | PUT | [ThreatIntelligenceInformationOperations.create](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/ThreatIntelligenceInformation.tsp#L53) `[extension] Microsoft.SecurityInsights/threatIntelligence/main/indicators/{name}` | B2 | Register `ThreatIntelligenceIndicatorModel` (see model table) |
| No operation decorator | PUT | [ActionResponses.createOrUpdate](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/ActionResponse.tsp#L52) `[extension] Microsoft.SecurityInsights/alertRules/{ruleId}/actions/{actionId}` | C | Add `@armResourceCreateOrUpdate(ExternalResourceActionResponse)` |
| Needs review | POST | [DataConnectorsCheckRequirementsOperationGroup.post](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/routes.tsp#L38) `[extension] Microsoft.SecurityInsights/dataConnectorsCheckRequirements` | A | RP-level action / name check with no owning resource instance; mark `@providerOperation` |
| Needs review | POST | [SecurityInsights.listGeodataByIp](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/routes.tsp#L72) `[extension] Microsoft.SecurityInsights/enrichment/{enrichmentType}/listGeodataByIp` | D | No registered resource for `Microsoft.SecurityInsights/enrichment`: register it (recipe B, with `@parentResource` as needed) and decorate this operation, or mark `@providerOperation` |
| Needs review | POST | [SecurityInsights.listWhoisByDomain](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/routes.tsp#L110) `[extension] Microsoft.SecurityInsights/enrichment/{enrichmentType}/listWhoisByDomain` | D | No registered resource for `Microsoft.SecurityInsights/enrichment`: register it (recipe B, with `@parentResource` as needed) and decorate this operation, or mark `@providerOperation` |
| Needs review | POST | [SourceControlOperationGroup.listRepositories](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/routes.tsp#L152) `[extension] Microsoft.SecurityInsights/listRepositories` | A | RP-level action / name check with no owning resource instance; mark `@providerOperation` |
| Needs review | POST | [ThreatIntelligenceOperationGroup.count](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/routes.tsp#L255) `[extension] Microsoft.SecurityInsights/threatIntelligence/{tiType}/count` | D | No registered resource for `Microsoft.SecurityInsights/threatIntelligence`: register it (recipe B, with `@parentResource` as needed) and decorate this operation, or mark `@providerOperation` |
| Needs review | POST | [ThreatIntelligenceOperationGroup.query](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/routes.tsp#L289) `[extension] Microsoft.SecurityInsights/threatIntelligence/{tiType}/query` | D | No registered resource for `Microsoft.SecurityInsights/threatIntelligence`: register it (recipe B, with `@parentResource` as needed) and decorate this operation, or mark `@providerOperation` |

**Open questions / uncertainty**

- `ThreatIntelligenceIndicatorModel` has no `@key`/`@segment` name property; registration requires one. Adding `...ResourceNameParameter` may change the emitted `name` property - verify.
- Is `Microsoft.SecurityInsights/enrichment` a real resource type owned by this spec? Decide between registering it and `@providerOperation`.
- Is `Microsoft.SecurityInsights/threatIntelligence` a real resource type owned by this spec? Decide between registering it and `@providerOperation`.

### resourcehealth/resource-manager/Microsoft.ResourceHealth/ResourceHealth

- Priority: **P0** · latest `2026-07-01` (added 2026-10-27) · 7 findings (Needs review: 6, Provider operation: 1) · registered resources: 6 · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/resourcehealth/resource-manager/Microsoft.ResourceHealth/ResourceHealth/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Provider operation | GET | [Operations.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resourcehealth/resource-manager/Microsoft.ResourceHealth/ResourceHealth/main.tsp#L65) `[tenant] Microsoft.ResourceHealth/operations` | A | Add `@providerOperation` |
| Needs review | GET | [AvailabilityStatuses.getByResource](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resourcehealth/resource-manager/Microsoft.ResourceHealth/ResourceHealth/AvailabilityStatus.tsp#L37) `[extension] Microsoft.ResourceHealth/availabilityStatuses/current` | A | List over an arbitrary extension scope (`{scope}`/`{resourceUri}` prefix, or under another RP's resource) with no item instance path in this spec; mark `@providerOperation` unless the items are addressable extension resources (then register with `ExtensionResource<>`) |
| Needs review | GET | [AvailabilityStatuses.listBySubscriptionId](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resourcehealth/resource-manager/Microsoft.ResourceHealth/ResourceHealth/AvailabilityStatus.tsp#L65) `[subscription] Microsoft.ResourceHealth/availabilityStatuses` | A | Likely `@providerOperation` |
| Needs review | GET | [AvailabilityStatuses.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resourcehealth/resource-manager/Microsoft.ResourceHealth/ResourceHealth/AvailabilityStatus.tsp#L90) `[extension] Microsoft.ResourceHealth/availabilityStatuses` | A | List over an arbitrary extension scope (`{scope}`/`{resourceUri}` prefix, or under another RP's resource) with no item instance path in this spec; mark `@providerOperation` unless the items are addressable extension resources (then register with `ExtensionResource<>`) |
| Needs review | GET | [AvailabilityStatuses.listByResourceGroup](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resourcehealth/resource-manager/Microsoft.ResourceHealth/ResourceHealth/AvailabilityStatus.tsp#L118) `[resourceGroup] Microsoft.ResourceHealth/availabilityStatuses` | D | No registered resource for `Microsoft.ResourceHealth/availabilityStatuses`: register it (recipe B, with `@parentResource` as needed) and decorate this operation, or mark `@providerOperation` |
| Needs review | GET | [ChildAvailabilityStatuses.getByResource](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resourcehealth/resource-manager/Microsoft.ResourceHealth/ResourceHealth/AvailabilityStatus.tsp#L148) `[extension] Microsoft.ResourceHealth/childAvailabilityStatuses/current` | A | List over an arbitrary extension scope (`{scope}`/`{resourceUri}` prefix, or under another RP's resource) with no item instance path in this spec; mark `@providerOperation` unless the items are addressable extension resources (then register with `ExtensionResource<>`) |
| Needs review | GET | [ChildAvailabilityStatuses.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resourcehealth/resource-manager/Microsoft.ResourceHealth/ResourceHealth/AvailabilityStatus.tsp#L176) `[extension] Microsoft.ResourceHealth/childAvailabilityStatuses` | A | List over an arbitrary extension scope (`{scope}`/`{resourceUri}` prefix, or under another RP's resource) with no item instance path in this spec; mark `@providerOperation` unless the items are addressable extension resources (then register with `ExtensionResource<>`) |

**Open questions / uncertainty**

- Is each item returned by `availabilityStatuses/current` individually addressable as `{scope}/providers/Microsoft.ResourceHealth/availabilityStatuses/{name}`? If yes, it is an extension resource to register; otherwise `@providerOperation`.
- Confirm this is a provider-level operation (no owning resource).
- Is each item returned by `availabilityStatuses` individually addressable as `{scope}/providers/Microsoft.ResourceHealth/availabilityStatuses/{name}`? If yes, it is an extension resource to register; otherwise `@providerOperation`.
- Is `Microsoft.ResourceHealth/availabilityStatuses` a real resource type owned by this spec? Decide between registering it and `@providerOperation`.
- Is each item returned by `childAvailabilityStatuses/current` individually addressable as `{scope}/providers/Microsoft.ResourceHealth/childAvailabilityStatuses/{name}`? If yes, it is an extension resource to register; otherwise `@providerOperation`.
- Is each item returned by `childAvailabilityStatuses` individually addressable as `{scope}/providers/Microsoft.ResourceHealth/childAvailabilityStatuses/{name}`? If yes, it is an extension resource to register; otherwise `@providerOperation`.

### authorization/resource-manager/Microsoft.Authorization/Authorization/PrivilegedAccess

- Priority: **P0** · latest `2026-06-01-preview` (added 2026-10-07) · 6 findings (Provider operation: 1, Needs review: 5) · registered resources: 0 · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/PrivilegedAccess/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Provider operation | GET | [PrivilegedResources.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/PrivilegedAccess/routes.tsp#L45) `[tenant] Microsoft.Authorization/privilegedResources` | A | Add `@providerOperation` |
| Needs review | GET | [PrivilegedResources.listRelatedResources](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/PrivilegedAccess/routes.tsp#L164) `[tenant] Microsoft.Authorization/privilegedResources/{privilegedResourceId}/relatedResources` | B3l | Parent `Microsoft.Authorization/privilegedResources` is in this spec's own provider namespace but defined in another spec: register the child/action target locally and expose operations through `Azure.ResourceManager.Legacy.LegacyOperations<ParentParameters, ResourceTypeParameter>` (or `RoutedOperations` for static routes), passing the parent's path parameters so no parent model is needed here. |
| Needs review | GET | [PrivilegedResourceFavorites.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/PrivilegedAccess/routes.tsp#L199) `[tenant] Microsoft.Authorization/privilegedResourceFavorites` | B3l | Parent `Microsoft.Authorization/privilegedResourceFavorites` is in this spec's own provider namespace but defined in another spec: register the child/action target locally and expose operations through `Azure.ResourceManager.Legacy.LegacyOperations<ParentParameters, ResourceTypeParameter>` (or `RoutedOperations` for static routes), passing the parent's path parameters so no parent model is needed here. |
| Needs review | GET | [PrivilegedResourceFavorites.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/PrivilegedAccess/routes.tsp#L211) `[tenant] Microsoft.Authorization/privilegedResourceFavorites/{favoriteId}` | B3l | Parent `Microsoft.Authorization/privilegedResourceFavorites` is in this spec's own provider namespace but defined in another spec: register the child/action target locally and expose operations through `Azure.ResourceManager.Legacy.LegacyOperations<ParentParameters, ResourceTypeParameter>` (or `RoutedOperations` for static routes), passing the parent's path parameters so no parent model is needed here. |
| Needs review | PUT | [PrivilegedResourceFavorites.createOrUpdate](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/PrivilegedAccess/routes.tsp#L236) `[tenant] Microsoft.Authorization/privilegedResourceFavorites/{favoriteId}` | B3l | Parent `Microsoft.Authorization/privilegedResourceFavorites` is in this spec's own provider namespace but defined in another spec: register the child/action target locally and expose operations through `Azure.ResourceManager.Legacy.LegacyOperations<ParentParameters, ResourceTypeParameter>` (or `RoutedOperations` for static routes), passing the parent's path parameters so no parent model is needed here. |
| Needs review | DELETE | [PrivilegedResourceFavorites.delete](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/PrivilegedAccess/routes.tsp#L266) `[tenant] Microsoft.Authorization/privilegedResourceFavorites/{favoriteId}` | B3l | Parent `Microsoft.Authorization/privilegedResourceFavorites` is in this spec's own provider namespace but defined in another spec: register the child/action target locally and expose operations through `Azure.ResourceManager.Legacy.LegacyOperations<ParentParameters, ResourceTypeParameter>` (or `RoutedOperations` for static routes), passing the parent's path parameters so no parent model is needed here. |

**Open questions / uncertainty**

- Operation targets the `privilegedResourceFavorites` instance itself (no child type); confirm whether to model it as an action via a locally registered parent model in a legacy routed interface, or as `@providerOperation`.
- This spec registers **no** resources. Decide whether it owns any resource types (register them locally). For parents owned by another spec: same provider namespace → `Legacy.LegacyOperations`/`RoutedOperations` with the parent's path parameters; different provider namespace → `@armVirtualResource` stub.

### billingbenefits/resource-manager/Microsoft.BillingBenefits/BillingBenefits

- Priority: **P0** · latest `2026-06-01` (added 2026-07-08) · 6 findings (Needs review: 5, Unregistered resource: 1) · registered resources: 20 · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/billingbenefits/resource-manager/Microsoft.BillingBenefits/BillingBenefits/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Resource models to fix**

| Model | Current shape | Ops | Recipe | Suggested API-neutral fix |
|---|---|---|---|---|
| [`ApplicableMacc`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/billingbenefits/resource-manager/Microsoft.BillingBenefits/BillingBenefits/models.tsp#L2655) | extends:CommonTypes.ProxyResource | 1 | B2 | Register without changing the base: declare `model ApplicableMacc is <Template><Props> { ...existing body }` where the template `extends CommonTypes.ProxyResource` and carries `@Azure.ResourceManager.Private.armResourceInternal(Props)` (`allOf` stays `CommonTypes.ProxyResource`), or put `@Azure.ResourceManager.Private.armResourceInternal(Props)` directly on the model. |

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Unregistered resource | GET | [ApplicableMaccsOperationGroup.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/billingbenefits/resource-manager/Microsoft.BillingBenefits/BillingBenefits/routes.tsp#L170) `[extension] Microsoft.BillingBenefits/applicableMaccs` | B2 | Register `ApplicableMacc` (see model table); then add `@armResourceList(ApplicableMacc)` |
| Needs review | GET | [DiscountsOperationGroup.scopeList](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/billingbenefits/resource-manager/Microsoft.BillingBenefits/BillingBenefits/routes.tsp#L79) `[extension] Microsoft.BillingBenefits/applicableDiscounts` | A | List over an arbitrary extension scope (`{scope}`/`{resourceUri}` prefix, or under another RP's resource) with no item instance path in this spec; mark `@providerOperation` unless the items are addressable extension resources (then register with `ExtensionResource<>`) |
| Needs review | GET | [ContributorsOperationGroup.listFromApplicableMacc](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/billingbenefits/resource-manager/Microsoft.BillingBenefits/BillingBenefits/routes.tsp#L115) `[extension] microsoft.BillingBenefits/applicableContributors` | A | List over an arbitrary extension scope (`{scope}`/`{resourceUri}` prefix, or under another RP's resource) with no item instance path in this spec; mark `@providerOperation` unless the items are addressable extension resources (then register with `ExtensionResource<>`) |
| Needs review | GET | [CreditsOperationGroup.listApplicable](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/billingbenefits/resource-manager/Microsoft.BillingBenefits/BillingBenefits/routes.tsp#L200) `[extension] Microsoft.BillingBenefits/applicableCredits` | A | List over an arbitrary extension scope (`{scope}`/`{resourceUri}` prefix, or under another RP's resource) with no item instance path in this spec; mark `@providerOperation` unless the items are addressable extension resources (then register with `ExtensionResource<>`) |
| Needs review | GET | [ConditionalCreditsOperationGroup.scopeList](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/billingbenefits/resource-manager/Microsoft.BillingBenefits/BillingBenefits/routes.tsp#L219) `[extension] Microsoft.BillingBenefits/applicableConditionalCredits` | A | List over an arbitrary extension scope (`{scope}`/`{resourceUri}` prefix, or under another RP's resource) with no item instance path in this spec; mark `@providerOperation` unless the items are addressable extension resources (then register with `ExtensionResource<>`) |
| Needs review | GET | [ConditionalCreditContributorsOperationGroup.listFromApplicableConditionalCredit](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/billingbenefits/resource-manager/Microsoft.BillingBenefits/BillingBenefits/routes.tsp#L242) `[extension] microsoft.BillingBenefits/applicableContributors` | A | List over an arbitrary extension scope (`{scope}`/`{resourceUri}` prefix, or under another RP's resource) with no item instance path in this spec; mark `@providerOperation` unless the items are addressable extension resources (then register with `ExtensionResource<>`) |

**Open questions / uncertainty**

- `ApplicableMacc` has no `@key`/`@segment` name property; registration requires one. Adding `...ResourceNameParameter` may change the emitted `name` property - verify.
- Is each item returned by `applicableDiscounts` individually addressable as `{scope}/providers/Microsoft.BillingBenefits/applicableDiscounts/{name}`? If yes, it is an extension resource to register; otherwise `@providerOperation`.
- Is each item returned by `applicableContributors` individually addressable as `{scope}/providers/microsoft.BillingBenefits/applicableContributors/{name}`? If yes, it is an extension resource to register; otherwise `@providerOperation`.
- Is each item returned by `applicableCredits` individually addressable as `{scope}/providers/Microsoft.BillingBenefits/applicableCredits/{name}`? If yes, it is an extension resource to register; otherwise `@providerOperation`.
- Is each item returned by `applicableConditionalCredits` individually addressable as `{scope}/providers/Microsoft.BillingBenefits/applicableConditionalCredits/{name}`? If yes, it is an extension resource to register; otherwise `@providerOperation`.

### resources/resource-manager/Microsoft.Authorization/policy

- Priority: **P0** · latest `2026-07-01` (added 2026-07-13) · 6 findings (Needs review: 6) · registered resources: 20 · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/resources/resource-manager/Microsoft.Authorization/policy/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Needs review | GET | [Authorization.getById](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Authorization/policy/client.tsp#L32) `/{policyAssignmentId}` | A | Route has no `/providers/{namespace}` segment (ARM core or resource-ID-based route); mark `@providerOperation` |
| Needs review | PUT | [Authorization.createById](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Authorization/policy/client.tsp#L48) `/{policyAssignmentId}` | A | Route has no `/providers/{namespace}` segment (ARM core or resource-ID-based route); mark `@providerOperation` |
| Needs review | PATCH | [Authorization.updateById](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Authorization/policy/client.tsp#L71) `/{policyAssignmentId}` | A | Route has no `/providers/{namespace}` segment (ARM core or resource-ID-based route); mark `@providerOperation` |
| Needs review | DELETE | [Authorization.deleteById](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Authorization/policy/client.tsp#L94) `/{policyAssignmentId}` | A | Route has no `/providers/{namespace}` segment (ARM core or resource-ID-based route); mark `@providerOperation` |
| Needs review | POST | [PolicyTokensOperationGroup.acquireAtManagementGroup](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Authorization/policy/routes.tsp#L140) `[extension] Microsoft.Authorization/acquirePolicyToken` | A | RP-level action / name check with no owning resource instance; mark `@providerOperation` |
| Needs review | POST | [PolicyTokensOperationGroup.acquireAtResourceGroup](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Authorization/policy/routes.tsp#L164) `[resourceGroup] Microsoft.Authorization/acquirePolicyToken` | A | RP-level action / name check with no owning resource instance; mark `@providerOperation` |

**Open questions / uncertainty**

- Core/ID-based routes (e.g. `/{resourceId}`, `/subscriptions/{id}/tagNames`) cannot be modeled as RP resources; confirm `@providerOperation` (or a rule exemption) is the intended outcome.

### storage/resource-manager/Microsoft.Storage/Storage

- Priority: **P0** · latest `2026-09-01` (added 2026-10-01) · 6 findings (Wrong resource: 3, Wrong operation decorator: 3) · registered resources: 28 · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/storage/resource-manager/Microsoft.Storage/Storage/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Wrong resource | GET | [BlobServices.blobContainersList](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/storage/resource-manager/Microsoft.Storage/Storage/BlobServiceProperties.tsp#L66) `[resourceGroup] Microsoft.Storage/storageAccounts/{accountName}/blobServices/default/containers` | E | Re-associate with `BlobContainer` (`@armResourceList(BlobContainer)`) |
| Wrong resource | GET | [FileServices.fileSharesList](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/storage/resource-manager/Microsoft.Storage/Storage/FileServiceProperties.tsp#L67) `[resourceGroup] Microsoft.Storage/storageAccounts/{accountName}/fileServices/default/shares` | E | Re-associate with `FileShare` (`@armResourceList(FileShare)`) |
| Wrong resource | GET | [QueueServices.queueList](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/storage/resource-manager/Microsoft.Storage/Storage/QueueServiceProperties.tsp#L59) `[resourceGroup] Microsoft.Storage/storageAccounts/{accountName}/queueServices/default/queues` | E | Re-associate with `StorageQueue` (`@armResourceList(StorageQueue)`) |
| Wrong operation decorator | GET | [BlobServices.blobContainersList](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/storage/resource-manager/Microsoft.Storage/Storage/BlobServiceProperties.tsp#L66) `[resourceGroup] Microsoft.Storage/storageAccounts/{accountName}/blobServices/default/containers` | E | Change to `@armResourceList(BlobContainer)` |
| Wrong operation decorator | GET | [FileServices.fileSharesList](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/storage/resource-manager/Microsoft.Storage/Storage/FileServiceProperties.tsp#L67) `[resourceGroup] Microsoft.Storage/storageAccounts/{accountName}/fileServices/default/shares` | E | Change to `@armResourceList(FileShare)` |
| Wrong operation decorator | GET | [QueueServices.queueList](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/storage/resource-manager/Microsoft.Storage/Storage/QueueServiceProperties.tsp#L59) `[resourceGroup] Microsoft.Storage/storageAccounts/{accountName}/queueServices/default/queues` | E | Change to `@armResourceList(StorageQueue)` |

**Open questions / uncertainty**

- Changing the associated resource/lifecycle may change SDK operation grouping (no OpenAPI change expected if templates are not swapped); confirm with SDK owners.

### app/resource-manager/Microsoft.App/ContainerApps

- Priority: **P0** · latest `2026-07-01` (added 2026-09-03) · 5 findings (Unregistered resource: 3, Wrong resource: 1, Wrong operation decorator: 1) · registered resources: 45 (+1 after recipe B) · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/app/resource-manager/Microsoft.App/ContainerApps/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Resource models to fix**

| Model | Current shape | Ops | Recipe | Suggested API-neutral fix |
|---|---|---|---|---|
| [`PrivateLinkResource`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/app/resource-manager/Microsoft.App/ContainerApps/models.tsp#L3416) | extends:CommonTypes.Resource | 3 | B2 | Register without changing the base: declare `model PrivateLinkResource is <Template><Props> { ...existing body }` where the template `extends CommonTypes.Resource` and carries `@Azure.ResourceManager.Private.armResourceInternal(Props)` (`allOf` stays `CommonTypes.Resource`), or put `@Azure.ResourceManager.Private.armResourceInternal(Props)` directly on the model. |

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Unregistered resource | GET | [ContainerAppPrivateLinkResources.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/app/resource-manager/Microsoft.App/ContainerApps/PrivateEndpointConnection.tsp#L202) `[resourceGroup] Microsoft.App/containerApps/{containerAppName}/privateLinkResources` | B2 | Register `PrivateLinkResource` (see model table) |
| Unregistered resource | GET | [ContainerAppPrivateLinkResources.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/app/resource-manager/Microsoft.App/ContainerApps/PrivateEndpointConnection.tsp#L211) `[resourceGroup] Microsoft.App/containerApps/{containerAppName}/privateLinkResources/{privateLinkResourceName}` | B2 | Register `PrivateLinkResource` (see model table) |
| Unregistered resource | GET | [ManagedEnvironmentPrivateLinkResources.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/app/resource-manager/Microsoft.App/ContainerApps/PrivateEndpointConnection.tsp#L223) `[resourceGroup] Microsoft.App/managedEnvironments/{environmentName}/privateLinkResources/{privateLinkResourceName}` | B2 | Register `PrivateLinkResource` (see model table) |
| Wrong resource | GET | [ContainerAppsAuthConfigs.listByContainerApp](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/app/resource-manager/Microsoft.App/ContainerApps/ContainerAppsAuthConfig.tsp#L51) `[resourceGroup] Microsoft.App/containerApps/{containerAppName}/authConfigs` | E | Re-associate with `AuthConfig` (`@armResourceList(AuthConfig)`) |
| Wrong operation decorator | GET | [ContainerAppsAuthConfigs.listByContainerApp](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/app/resource-manager/Microsoft.App/ContainerApps/ContainerAppsAuthConfig.tsp#L51) `[resourceGroup] Microsoft.App/containerApps/{containerAppName}/authConfigs` | E | Change to `@armResourceList(AuthConfig)` |

**Open questions / uncertainty**

- `PrivateLinkResource` has no `@key`/`@segment` name property; registration requires one. Adding `...ResourceNameParameter` may change the emitted `name` property - verify.
- Changing the associated resource/lifecycle may change SDK operation grouping (no OpenAPI change expected if templates are not swapped); confirm with SDK owners.

### desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization

- Priority: **P0** · latest `2026-09-01-preview` (added 2026-11-16) · 5 findings (Provider operation: 1, Unregistered resource: 2, Wrong resource: 1, Wrong operation decorator: 1) · registered resources: 17 (+2 after recipe B) · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Resource models to fix**

| Model | Current shape | Ops | Recipe | Suggested API-neutral fix |
|---|---|---|---|---|
| [`SessionHostManagementProvisioningStatus`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/SessionHostProvisioningStatus.tsp#L24) | parentResource,singleton | 1 | B2w | Add `@Azure.ResourceManager.Private.armResourceWithParameter(Props, "<segment>", "<keyName>")` (does not seal `name` to read-only) to the model. |
| [`SessionHostManagementUpdateStatus`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/SessionHostUpdateStatus.tsp#L24) | parentResource,singleton | 1 | B2w | Add `@Azure.ResourceManager.Private.armResourceWithParameter(Props, "<segment>", "<keyName>")` (does not seal `name` to read-only) to the model. |

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Unregistered resource | GET | [SessionHostManagementProvisioningStatuses.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/SessionHostProvisioningStatus.tsp#L64) `[resourceGroup] Microsoft.DesktopVirtualization/hostPools/{hostPoolName}/sessionHostManagements/default/sessionHostProvisioningStatuses/default` | B2w | Register `SessionHostManagementProvisioningStatus` (see model table) |
| Unregistered resource | GET | [SessionHostManagementUpdateStatuses.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/SessionHostUpdateStatus.tsp#L61) `[resourceGroup] Microsoft.DesktopVirtualization/hostPools/{hostPoolName}/sessionHostManagements/default/sessionHostUpdateStatuses/default` | B2w | Register `SessionHostManagementUpdateStatus` (see model table) |
| Wrong resource | GET | [ActiveSessionHostConfigurations.listByHostPool](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/ActiveSessionHostConfiguration.tsp#L44) `[resourceGroup] Microsoft.DesktopVirtualization/hostPools/{hostPoolName}/activeSessionHostConfigurations` | E | Re-associate with `ActiveSessionHostConfiguration` (Returns a list of child items: register `activesessionhostconfigurations` as a child resource (`@parentResource(HostPool)`) and use `@armResourceList(Child)`; if items are not individually addressable, `@armResourceAction(HostPool)`) |
| Wrong operation decorator | GET | [ActiveSessionHostConfigurations.listByHostPool](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/ActiveSessionHostConfiguration.tsp#L44) `[resourceGroup] Microsoft.DesktopVirtualization/hostPools/{hostPoolName}/activeSessionHostConfigurations` | E | Change to Returns a list of child items: register `activesessionhostconfigurations` as a child resource (`@parentResource(HostPool)`) and use `@armResourceList(Child)`; if items are not individually addressable, `@armResourceAction(HostPool)` |
| Provider operation | GET | [Operations.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/main.tsp#L62) `[tenant] Microsoft.DesktopVirtualization/operations` | A | Add `@providerOperation` |

**Open questions / uncertainty**

- `SessionHostManagementProvisioningStatus` has no `@key`/`@segment` name property; registration requires one. Adding `...ResourceNameParameter` may change the emitted `name` property - verify.
- `SessionHostManagementUpdateStatus` has no `@key`/`@segment` name property; registration requires one. Adding `...ResourceNameParameter` may change the emitted `name` property - verify.
- Changing the associated resource/lifecycle may change SDK operation grouping (no OpenAPI change expected if templates are not swapped); confirm with SDK owners.

### eventgrid/resource-manager/Microsoft.EventGrid/EventGrid

- Priority: **P0** · latest `2026-06-15-preview` (added 2026-10-09) · 5 findings (Unregistered resource: 5) · registered resources: 27 (+1 after recipe B) · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/eventgrid/resource-manager/Microsoft.EventGrid/EventGrid/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Resource models to fix**

| Model | Current shape | Ops | Recipe | Suggested API-neutral fix |
|---|---|---|---|---|
| `ScopeParameter` | not-found | 2 | Q | Locate declaration (common-types, `Azure.ResourceManager` library, or another spec) before choosing a recipe. |
| [`PrivateLinkResource`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/eventgrid/resource-manager/Microsoft.EventGrid/EventGrid/PrivateLinkResource.tsp#L23) | customAzureResource | 2 | B2w | Add `@Azure.ResourceManager.Private.armResourceWithParameter(Props, "<segment>", "<keyName>")` (does not seal `name` to read-only) to the model (keep `@customAzureResource`, which does not register on its own). |
| `SimpleResource` | not-found | 1 | Q | Locate declaration (common-types, `Azure.ResourceManager` library, or another spec) before choosing a recipe. |

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Unregistered resource | POST | [EventSubscriptionOperationGroup.getDeliveryAttributes](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/eventgrid/resource-manager/Microsoft.EventGrid/EventGrid/EventSubscription.tsp#L624) `[extension] Microsoft.EventGrid/eventSubscriptions/{eventSubscriptionName}/getDeliveryAttributes` | Q | Register `ScopeParameter` (see model table) |
| Unregistered resource | POST | [EventSubscriptionOperationGroup.getFullUrl](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/eventgrid/resource-manager/Microsoft.EventGrid/EventGrid/EventSubscription.tsp#L635) `[extension] Microsoft.EventGrid/eventSubscriptions/{eventSubscriptionName}/getFullUrl` | Q | Register `ScopeParameter` (see model table) |
| Unregistered resource | GET | [PrivateLinkResources.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/eventgrid/resource-manager/Microsoft.EventGrid/EventGrid/PrivateLinkResource.tsp#L73) `[resourceGroup] Microsoft.EventGrid/{parentType}/{parentName}/privateLinkResources/{privateLinkResourceName}` | B2w | Register `PrivateLinkResource` (see model table) |
| Unregistered resource | GET | [PrivateLinkResources.listByResource](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/eventgrid/resource-manager/Microsoft.EventGrid/EventGrid/PrivateLinkResource.tsp#L93) `[resourceGroup] Microsoft.EventGrid/{parentType}/{parentName}/privateLinkResources` | B2w | Register `PrivateLinkResource` (see model table) |
| Unregistered resource | GET | [TopicsOperationGroup.listEventTypes](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/eventgrid/resource-manager/Microsoft.EventGrid/EventGrid/routes.tsp#L236) `[extension] Microsoft.EventGrid/eventTypes` | Q | Register `SimpleResource` (see model table) |

**Open questions / uncertainty**

- Where is `ScopeParameter` declared? If it lives outside this spec, define a local registered model (B2/B4); for a parent owned by another spec use B3l (same provider namespace) or B3v (different namespace).
- `PrivateLinkResource` has no `@key`/`@segment` name property; registration requires one. Adding `...ResourceNameParameter` may change the emitted `name` property - verify.
- Where is `SimpleResource` declared? If it lives outside this spec, define a local registered model (B2/B4); for a parent owned by another spec use B3l (same provider namespace) or B3v (different namespace).

### operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights

- Priority: **P0** · latest `2026-03-01` (added 2026-08-09) · 5 findings (Unregistered resource: 4, Provider operation: 1) · registered resources: 13 (+1 after recipe B) · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Resource models to fix**

| Model | Current shape | Ops | Recipe | Suggested API-neutral fix |
|---|---|---|---|---|
| [`DataSource`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/DataSource.tsp#L25) | customAzureResource,parentResource | 4 | B2 | Add `@Azure.ResourceManager.Private.armResourceInternal(Props)` to the model (keep `@customAzureResource`, which does not register on its own). |

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Unregistered resource | GET | [DataSources.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/DataSource.tsp#L61) `[resourceGroup] Microsoft.OperationalInsights/workspaces/{workspaceName}/dataSources/{dataSourceName}` | B2 | Register `DataSource` (see model table) |
| Unregistered resource | PUT | [DataSources.createOrUpdate](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/DataSource.tsp#L66) `[resourceGroup] Microsoft.OperationalInsights/workspaces/{workspaceName}/dataSources/{dataSourceName}` | B2 | Register `DataSource` (see model table) |
| Unregistered resource | DELETE | [DataSources.delete](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/DataSource.tsp#L71) `[resourceGroup] Microsoft.OperationalInsights/workspaces/{workspaceName}/dataSources/{dataSourceName}` | B2 | Register `DataSource` (see model table) |
| Unregistered resource | GET | [DataSources.listByWorkspace](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/DataSource.tsp#L76) `[resourceGroup] Microsoft.OperationalInsights/workspaces/{workspaceName}/dataSources` | B2 | Register `DataSource` (see model table) |
| Provider operation | GET | [OperationStatusesOperationGroup.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/routes.tsp#L27) `[subscription] Microsoft.OperationalInsights/locations/{location}/operationStatuses/{asyncOperationId}` | A | Add `@providerOperation` |

**Open questions / uncertainty**

- `DataSource` has no `@key`/`@segment` name property; registration requires one. Adding `...ResourceNameParameter` may change the emitted `name` property - verify.

### advisor/resource-manager/Microsoft.Advisor/Advisor

- Priority: **P0** · latest `2026-10-01` (added 2026-10-20) · 4 findings (Unregistered resource: 3, Provider operation: 1) · registered resources: 9 (+1 after recipe B) · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/advisor/resource-manager/Microsoft.Advisor/Advisor/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Resource models to fix**

| Model | Current shape | Ops | Recipe | Suggested API-neutral fix |
|---|---|---|---|---|
| [`ConfigData`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/advisor/resource-manager/Microsoft.Advisor/Advisor/models.tsp#L450) | extends:Foundations.Resource | 3 | B2 | Register without changing the base: declare `model ConfigData is <Template><Props> { ...existing body }` where the template `extends Foundations.Resource` and carries `@Azure.ResourceManager.Private.armResourceInternal(Props)` (`allOf` stays `Foundations.Resource`), or put `@Azure.ResourceManager.Private.armResourceInternal(Props)` directly on the model. |

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Unregistered resource | PUT | [ConfigurationsOperationGroup.createInSubscription](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/advisor/resource-manager/Microsoft.Advisor/Advisor/routes.tsp#L39) `[subscription] Microsoft.Advisor/configurations/{configurationName}` | B2 | Register `ConfigData` (see model table); then add `@armResourceCreateOrUpdate(ConfigData)` |
| Unregistered resource | GET | [ConfigurationsOperationGroup.listByResourceGroup](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/advisor/resource-manager/Microsoft.Advisor/Advisor/routes.tsp#L64) `[resourceGroup] Microsoft.Advisor/configurations` | B2 | Register `ConfigData` (see model table); then add `@armResourceList(ConfigData)` |
| Unregistered resource | PUT | [ConfigurationsOperationGroup.createInResourceGroup](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/advisor/resource-manager/Microsoft.Advisor/Advisor/routes.tsp#L82) `[resourceGroup] Microsoft.Advisor/configurations/{configurationName}` | B2 | Register `ConfigData` (see model table); then add `@armResourceCreateOrUpdate(ConfigData)` |
| Provider operation | GET | [RecommendationsOperationGroup.getGenerateStatus](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/advisor/resource-manager/Microsoft.Advisor/Advisor/routes.tsp#L135) `[subscription] Microsoft.Advisor/generateRecommendations/{operationId}` | A | Add `@providerOperation` |

**Open questions / uncertainty**

- `ConfigData` has no `@key`/`@segment` name property; registration requires one. Adding `...ResourceNameParameter` may change the emitted `name` property - verify.

### horizondb/resource-manager/Microsoft.HorizonDb/HorizonDb

- Priority: **P0** · latest `2026-10-01-preview` (added 2026-10-15) · 4 findings (Unregistered resource: 4) · registered resources: 20 (+1 after recipe B) · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/horizondb/resource-manager/Microsoft.HorizonDb/HorizonDb/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Resource models to fix**

| Model | Current shape | Ops | Recipe | Suggested API-neutral fix |
|---|---|---|---|---|
| `PrivateEndpointConnectionResource` | not-found | 4 | Q | Locate declaration (common-types, `Azure.ResourceManager` library, or another spec) before choosing a recipe. |

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Unregistered resource | GET | [PrivateEndpointConnections.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/horizondb/resource-manager/Microsoft.HorizonDb/HorizonDb/private-endpoint-connections.tsp#L14) `[resourceGroup] Microsoft.HorizonDb/clusters/{clusterName}/privateEndpointConnections/{privateEndpointConnectionName}` | Q | Register `PrivateEndpointConnectionResource` (see model table) |
| Unregistered resource | GET | [PrivateEndpointConnections.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/horizondb/resource-manager/Microsoft.HorizonDb/HorizonDb/private-endpoint-connections.tsp#L20) `[resourceGroup] Microsoft.HorizonDb/clusters/{clusterName}/privateEndpointConnections` | Q | Register `PrivateEndpointConnectionResource` (see model table) |
| Unregistered resource | PUT | [PrivateEndpointConnections.approveOrReject](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/horizondb/resource-manager/Microsoft.HorizonDb/HorizonDb/private-endpoint-connections.tsp#L27) `[resourceGroup] Microsoft.HorizonDb/clusters/{clusterName}/privateEndpointConnections/{privateEndpointConnectionName}` | Q | Register `PrivateEndpointConnectionResource` (see model table) |
| Unregistered resource | DELETE | [PrivateEndpointConnections.delete](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/horizondb/resource-manager/Microsoft.HorizonDb/HorizonDb/private-endpoint-connections.tsp#L35) `[resourceGroup] Microsoft.HorizonDb/clusters/{clusterName}/privateEndpointConnections/{privateEndpointConnectionName}` | Q | Register `PrivateEndpointConnectionResource` (see model table) |

**Open questions / uncertainty**

- Where is `PrivateEndpointConnectionResource` declared? If it lives outside this spec, define a local registered model (B2/B4); for a parent owned by another spec use B3l (same provider namespace) or B3v (different namespace).

### network/resource-manager/Microsoft.Network/Network

- Priority: **P0** · latest `2026-05-01` (added 2026-11-18) · 4 findings (Needs review: 2, Provider operation: 1, Unregistered resource: 1) · registered resources: 141 (+1 after recipe B) · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/network/resource-manager/Microsoft.Network/Network/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Resource models to fix**

| Model | Current shape | Ops | Recipe | Suggested API-neutral fix |
|---|---|---|---|---|
| `OperationStatusResult` | not-found | 1 | E0 | `OperationStatusResult` (library/common type) is not a resource; the operation references the wrong model. Point it at the real resource, or mark the operation `@providerOperation`. |

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Unregistered resource | GET | [NetworkSecurityPerimeterOperationStatusesOperationGroup.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/network/resource-manager/Microsoft.Network/Network/routes.tsp#L364) `[subscription] Microsoft.Network/locations/{location}/networkSecurityPerimeterOperationStatuses/{operationId}` | A | Referenced model `OperationStatusResult` is not the resource; Async operation status/result endpoint; mark `@providerOperation` |
| Provider operation | POST | [LoadBalancersOperationGroup.swapPublicIpAddresses](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/network/resource-manager/Microsoft.Network/Network/routes.tsp#L324) `[subscription] Microsoft.Network/locations/{location}/setLoadBalancerFrontendPublicIpAddresses` | A | Add `@providerOperation` |
| Needs review | GET | [ExpressRouteLags.membersList](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L254) `[resourceGroup] Microsoft.Network/expressRouteLags/{expressRouteLagName}/links/{linkName}/members` | D | Child of `ExpressRouteLag` (+3 segments): register the intermediate child resource with `@parentResource(ExpressRouteLag)`, then decorate |
| Needs review | GET | [NetworkWatchers.connectionAnalyzersList](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L542) `[resourceGroup] Microsoft.Network/networkWatchers/{networkWatcherName}/connectionAnalyzers` | D | Returns a list of child items: register `connectionanalyzers` as a child resource (`@parentResource(NetworkWatcher)`) and use `@armResourceList(Child)`; if items are not individually addressable, `@armResourceAction(NetworkWatcher)` |

**Open questions / uncertainty**

- Unregistered child type under `ExpressRouteLag` (`/links/{}/members`); confirm whether it should be a registered resource.
- Are `/connectionanalyzers` items under `NetworkWatcher` addressable child resources (GET by name)?

### saas/resource-manager/Microsoft.SaaS/Saas

- Priority: **P0** · latest `2026-04-01` (added 2026-11-25) · 4 findings (Needs review: 1, Provider operation: 3) · registered resources: 2 · Mechanical
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/saas/resource-manager/Microsoft.SaaS/Saas/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Provider operation | POST | [SaasSubscriptionLevelGlobal.validatePurchaseBySubscription](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/saas/resource-manager/Microsoft.SaaS/Saas/subscriptionLevel.tsp#L80) `[subscription] Microsoft.SaaS/validate` | A | Add `@providerOperation` |
| Provider operation | GET | [SaasOperationStatuses.getTenantOperationStatus](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/saas/resource-manager/Microsoft.SaaS/Saas/tenantLevel.tsp#L64) `[tenant] Microsoft.SaaS/operationStatuses/{operationId}` | A | Add `@providerOperation` |
| Provider operation | GET | [SaasOperationStatuses.getSubscriptionOperationStatus](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/saas/resource-manager/Microsoft.SaaS/Saas/tenantLevel.tsp#L74) `[subscription] Microsoft.SaaS/operationStatuses/{operationId}` | A | Add `@providerOperation` |
| Needs review | POST | [SaasSubscriptionLevelGlobal.validatePurchase](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/saas/resource-manager/Microsoft.SaaS/Saas/subscriptionLevel.tsp#L67) `[resourceGroup] Microsoft.SaaS/validate` | A | RP-level action / name check with no owning resource instance; mark `@providerOperation` |

### apimanagement/resource-manager/Microsoft.ApiManagement/AIGateway

- Priority: **P0** · latest `2026-11-01` (added 2026-10-20) · 3 findings (Needs review: 1, No operation decorator: 2) · registered resources: 9 · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/apimanagement/resource-manager/Microsoft.ApiManagement/AIGateway/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| No operation decorator | GET | [AiGatewayPrivateLinkResources.listByAiGateway](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/apimanagement/resource-manager/Microsoft.ApiManagement/AIGateway/AIGatewayOperations.tsp#L122) `[resourceGroup] Microsoft.ApiManagement/aigateways/{aiGatewayName}/privateLinkResources` | C | Add `@armResourceAction(AiGatewayResource)` (GET sub-view) or `@providerOperation` |
| No operation decorator | GET | [AiGatewayWorkspaceModelOperations.listByWorkspace](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/apimanagement/resource-manager/Microsoft.ApiManagement/AIGateway/AIGatewayOperations.tsp#L304) `[resourceGroup] Microsoft.ApiManagement/aigateways/{aiGatewayName}/workspaces/{workspaceName}/models` | C | Add `@armResourceAction(AiGatewayWorkspaceResource)` (GET sub-view) or `@providerOperation` |
| Needs review | GET | [AiGatewayPrivateLinkResources.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/apimanagement/resource-manager/Microsoft.ApiManagement/AIGateway/AIGatewayOperations.tsp#L121) `[resourceGroup] Microsoft.ApiManagement/aigateways/{aiGatewayName}/privateLinkResources/{privateLinkResourceName}` | D | Child of `AiGatewayResource` (+2 segments): register the intermediate child resource with `@parentResource(AiGatewayResource)`, then decorate |

**Open questions / uncertainty**

- Unregistered child type under `AiGatewayResource` (`/privatelinkresources/{}`); confirm whether it should be a registered resource.
- GET `/privatelinkresources` on `AiGatewayResource`: is it a singleton child resource, a read action, or a provider operation?
- GET `/models` on `AiGatewayWorkspaceResource`: is it a singleton child resource, a read action, or a provider operation?

### carbon/resource-manager/Microsoft.Carbon/Carbon

- Priority: **P0** · latest `2026-05-01-preview` (added 2026-10-14) · 3 findings (Provider operation: 2, Needs review: 1) · registered resources: 0 · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/carbon/resource-manager/Microsoft.Carbon/Carbon/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Provider operation | POST | [CarbonService.queryCarbonEmissionReports](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/carbon/resource-manager/Microsoft.Carbon/Carbon/main.tsp#L658) `[tenant] Microsoft.Carbon/carbonEmissionReports` | A | Add `@providerOperation` |
| Provider operation | POST | [CarbonService.queryCarbonEmissionDataAvailableDateRange](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/carbon/resource-manager/Microsoft.Carbon/Carbon/main.tsp#L669) `[tenant] Microsoft.Carbon/queryCarbonEmissionDataAvailableDateRange` | A | Add `@providerOperation` |
| Needs review | POST | [CarbonService.queryCarbonEmissionReportsByBillingAccount](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/carbon/resource-manager/Microsoft.Carbon/Carbon/main.tsp#L677) `[extension] Microsoft.Carbon/carbonEmissionReports` | A | RP-level action / name check with no owning resource instance; mark `@providerOperation` |

**Open questions / uncertainty**

- This spec registers **no** resources. Decide whether it owns any resource types (register them locally). For parents owned by another spec: same provider namespace → `Legacy.LegacyOperations`/`RoutedOperations` with the parent's path parameters; different provider namespace → `@armVirtualResource` stub.

### cdn/resource-manager/Microsoft.Cdn/Cdn

- Priority: **P0** · latest `2026-10-01` (added 2026-10-22) · 3 findings (Needs review: 3) · registered resources: 20 · Mechanical
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/cdn/resource-manager/Microsoft.Cdn/Cdn/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Needs review | POST | [Cdn.checkEndpointNameAvailability](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cdn/resource-manager/Microsoft.Cdn/Cdn/routes.tsp#L25) `[resourceGroup] Microsoft.Cdn/checkEndpointNameAvailability` | A | RP-level action / name check with no owning resource instance; mark `@providerOperation` |
| Needs review | POST | [ProfilesOperationGroup.canMigrate](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cdn/resource-manager/Microsoft.Cdn/Cdn/routes.tsp#L76) `[resourceGroup] Microsoft.Cdn/canMigrate` | A | RP-level action / name check with no owning resource instance; mark `@providerOperation` |
| Needs review | POST | [ProfilesOperationGroup.migrate](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cdn/resource-manager/Microsoft.Cdn/Cdn/routes.tsp#L98) `[resourceGroup] Microsoft.Cdn/migrate` | A | RP-level action / name check with no owning resource instance; mark `@providerOperation` |

### confluent/resource-manager/Microsoft.Confluent/Confluent

- Priority: **P0** · latest `2026-10-21-preview` (added 2026-11-19) · 3 findings (Provider operation: 1, Needs review: 2) · registered resources: 9 · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/confluent/resource-manager/Microsoft.Confluent/Confluent/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Provider operation | GET | [Operations.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/confluent/resource-manager/Microsoft.Confluent/Confluent/main.tsp#L97) `[tenant] Microsoft.Confluent/operations` | A | Add `@providerOperation` |
| Needs review | POST | [ValidationsOperationGroup.validateOrganization](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/confluent/resource-manager/Microsoft.Confluent/Confluent/routes.tsp#L61) `[resourceGroup] Microsoft.Confluent/validations/{organizationName}/orgvalidate` | D | No registered resource for `Microsoft.Confluent/validations`: register it (recipe B, with `@parentResource` as needed) and decorate this operation, or mark `@providerOperation` |
| Needs review | POST | [ValidationsOperationGroup.validateOrganizationV2](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/confluent/resource-manager/Microsoft.Confluent/Confluent/routes.tsp#L89) `[resourceGroup] Microsoft.Confluent/validations/{organizationName}/orgvalidateV2` | D | No registered resource for `Microsoft.Confluent/validations`: register it (recipe B, with `@parentResource` as needed) and decorate this operation, or mark `@providerOperation` |

**Open questions / uncertainty**

- Is `Microsoft.Confluent/validations` a real resource type owned by this spec? Decide between registering it and `@providerOperation`.

### deviceregistry/resource-manager/Microsoft.DeviceRegistry/DeviceRegistry

- Priority: **P0** · latest `2026-11-02-preview` (added 2026-09-10) · 3 findings (No operation decorator: 1, Provider operation: 2) · registered resources: 24 · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/deviceregistry/resource-manager/Microsoft.DeviceRegistry/DeviceRegistry/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| No operation decorator | GET | [JobRunsByNamespace.listByNamespace](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/deviceregistry/resource-manager/Microsoft.DeviceRegistry/DeviceRegistry/jobRuns.tsp#L300) `[resourceGroup] Microsoft.DeviceRegistry/namespaces/{namespaceName}/jobRuns` | C | Add `@armResourceAction(Namespace)` (GET sub-view) or `@providerOperation` |
| Provider operation | GET | [OperationStatus.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/deviceregistry/resource-manager/Microsoft.DeviceRegistry/DeviceRegistry/main.tsp#L81) `[subscription] Microsoft.DeviceRegistry/locations/{location}/operationStatuses/{operationId}` | A | Add `@providerOperation` |
| Provider operation | GET | [AsyncOperationStatus.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/deviceregistry/resource-manager/Microsoft.DeviceRegistry/DeviceRegistry/main.tsp#L102) `[subscription] Microsoft.DeviceRegistry/locations/{location}/asyncOperationStatuses/{operationId}` | A | Add `@providerOperation` |

**Open questions / uncertainty**

- GET `/jobruns` on `Namespace`: is it a singleton child resource, a read action, or a provider operation?

### iothub/resource-manager/Microsoft.Devices/IoTHub

- Priority: **P0** · latest `2026-11-01` (added 2026-10-23) · 3 findings (Unregistered resource: 2, No operation decorator: 1) · registered resources: 7 (+1 after recipe B) · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Resource models to fix**

| Model | Current shape | Ops | Recipe | Suggested API-neutral fix |
|---|---|---|---|---|
| [`GroupIdInformation`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/GroupIdInformation.tsp#L16) | plain-model | 2 | E0 | Plain model with no key/parent; likely not a resource. Fix the operation's resource reference or mark it `@providerOperation`. |

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Unregistered resource | GET | [GroupIdInformations.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/GroupIdInformation.tsp#L63) `[resourceGroup] Microsoft.Devices/iotHubs/{resourceName}/privateLinkResources/{groupId}` | E0 | Re-point to `@armResourceRead(GroupIdInformation)` |
| Unregistered resource | GET | [GroupIdInformations.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/GroupIdInformation.tsp#L70) `[resourceGroup] Microsoft.Devices/iotHubs/{resourceName}/privateLinkResources` | E0 | Re-point to `@armResourceList(GroupIdInformation)` |
| No operation decorator | GET | [IotHubDescriptionOperationGroup.getStats](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L339) `[resourceGroup] Microsoft.Devices/IotHubs/{resourceName}/IotHubStats` | C | Add `@armResourceAction(IotHub)` (GET sub-view) or `@providerOperation` |

**Open questions / uncertainty**

- Is `GroupIdInformation` really an ARM resource? It has no key or `@parentResource`.
- GET `/iothubstats` on `IotHub`: is it a singleton child resource, a read action, or a provider operation?

### netapp/resource-manager/Microsoft.NetApp/NetApp

- Priority: **P0** · latest `2026-09-15-preview` (added 2026-11-16) · 3 findings (Provider operation: 1, Wrong resource: 1, Wrong operation decorator: 1) · registered resources: 33 · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/netapp/resource-manager/Microsoft.NetApp/NetApp/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Wrong resource | GET | [NetAppAccounts.listByNetAppAccount](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/netapp/resource-manager/Microsoft.NetApp/NetApp/NetAppAccount.tsp#L1146) `[resourceGroup] Microsoft.NetApp/netAppAccounts/{accountName}/volumeGroups` | E | Re-associate with `VolumeGroupDetails` (`@armResourceList(VolumeGroupDetails)`) |
| Wrong operation decorator | GET | [NetAppAccounts.listByNetAppAccount](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/netapp/resource-manager/Microsoft.NetApp/NetApp/NetAppAccount.tsp#L1146) `[resourceGroup] Microsoft.NetApp/netAppAccounts/{accountName}/volumeGroups` | E | Change to `@armResourceList(VolumeGroupDetails)` |
| Provider operation | GET | [NetAppResourceUsagesOperationGroup.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/netapp/resource-manager/Microsoft.NetApp/NetApp/routes.tsp#L108) `[subscription] Microsoft.NetApp/locations/{location}/usages/{usageType}` | A | Add `@providerOperation` |

**Open questions / uncertainty**

- Changing the associated resource/lifecycle may change SDK operation grouping (no OpenAPI change expected if templates are not swapped); confirm with SDK owners.

### professionalservice/resource-manager/Microsoft.ProfessionalService/ProfessionalService

- Priority: **P0** · latest `2026-05-01` (added 2026-11-25) · 3 findings (Needs review: 1, Provider operation: 2) · registered resources: 1 · Mechanical
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/professionalservice/resource-manager/Microsoft.ProfessionalService/ProfessionalService/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Provider operation | POST | [ProfessionalServiceSubscriptionLevelGlobal.validatePurchaseBySubscription](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/professionalservice/resource-manager/Microsoft.ProfessionalService/ProfessionalService/subscriptionLevel.tsp#L79) `[subscription] Microsoft.ProfessionalService/validate` | A | Add `@providerOperation` |
| Provider operation | GET | [ProfessionalServiceOperationStatuses.getSubscriptionOperationStatus](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/professionalservice/resource-manager/Microsoft.ProfessionalService/ProfessionalService/subscriptionLevel.tsp#L97) `[subscription] Microsoft.ProfessionalService/operationStatuses/{operationId}` | A | Add `@providerOperation` |
| Needs review | POST | [ProfessionalServiceSubscriptionLevelGlobal.validatePurchase](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/professionalservice/resource-manager/Microsoft.ProfessionalService/ProfessionalService/subscriptionLevel.tsp#L66) `[resourceGroup] Microsoft.ProfessionalService/validate` | A | RP-level action / name check with no owning resource instance; mark `@providerOperation` |

### storagesync/resource-manager/Microsoft.StorageSync/StorageSync

- Priority: **P0** · latest `2025-12-01` (added 2026-08-13) · 3 findings (Provider operation: 2, Needs review: 1) · registered resources: 7 · Mechanical
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/storagesync/resource-manager/Microsoft.StorageSync/StorageSync/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Provider operation | GET | [Operations.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/storagesync/resource-manager/Microsoft.StorageSync/StorageSync/main.tsp#L66) `[tenant] Microsoft.StorageSync/operations` | A | Add `@providerOperation` |
| Provider operation | GET | [StorageSync.locationOperationStatusGet](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/storagesync/resource-manager/Microsoft.StorageSync/StorageSync/routes.tsp#L45) `[subscription] Microsoft.StorageSync/locations/{locationName}/operations/{operationId}` | A | Add `@providerOperation` |
| Needs review | GET | [OperationStatusOperationGroup.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/storagesync/resource-manager/Microsoft.StorageSync/StorageSync/routes.tsp#L79) `[resourceGroup] Microsoft.StorageSync/locations/{locationName}/workflows/{workflowId}/operations/{operationId}` | A | Async operation status/result endpoint; mark `@providerOperation` |

### azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement

- Priority: **P0** · latest `2026-12-30-preview` (added 2026-11-11) · 2 findings (Provider operation: 2) · registered resources: 20 · Mechanical
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Provider operation | GET | [OperationStatusOld.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/main.tsp#L90) `[tenant] Microsoft.AzureResilienceManagement/locations/{location}/operationStatuses/{operationId}` | A | Add `@providerOperation` |
| Provider operation | GET | [OperationStatus.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/main.tsp#L117) `[tenant] Microsoft.AzureResilienceManagement/locations/{location}/operationStatuses/{operationId}` | A | Add `@providerOperation` |

### hybridcompute/resource-manager/Microsoft.HybridCompute/HybridCompute

- Priority: **P0** · latest `2026-09-01` (added 2026-10-14) · 2 findings (Unregistered resource: 1, Provider operation: 1) · registered resources: 17 · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/hybridcompute/resource-manager/Microsoft.HybridCompute/HybridCompute/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Resource models to fix**

| Model | Current shape | Ops | Recipe | Suggested API-neutral fix |
|---|---|---|---|---|
| [`OperationListResult`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/hybridcompute/resource-manager/Microsoft.HybridCompute/HybridCompute/models.tsp#L2919) | plain-model | 1 | E0 | `OperationListResult` is not a resource; the operation decorator/template likely references the wrong model. Point it at the real resource, or mark the operation `@providerOperation`. |

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Unregistered resource | GET | [Operations.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/hybridcompute/resource-manager/Microsoft.HybridCompute/HybridCompute/main.tsp#L102) `[tenant] Microsoft.HybridCompute/operations` | A | Referenced model `OperationListResult` is not the resource; RP operations list; use the standard `Operations` interface or mark `@providerOperation` |
| Provider operation | GET | [PrivateLinkScopesOperationGroup.getValidationDetails](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/hybridcompute/resource-manager/Microsoft.HybridCompute/HybridCompute/routes.tsp#L92) `[subscription] Microsoft.HybridCompute/locations/{location}/privateLinkScopes/{privateLinkScopeId}` | A | Add `@providerOperation` |

**Open questions / uncertainty**

- Which resource does the operation using `OperationListResult` belong to (if any)?

### hybridconnectivity/resource-manager/Microsoft.HybridConnectivity/HybridConnectivity

- Priority: **P0** · latest `2027-01-01` (added 2026-08-21) · 2 findings (Provider operation: 2) · registered resources: 6 · Mechanical
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/hybridconnectivity/resource-manager/Microsoft.HybridConnectivity/HybridConnectivity/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Provider operation | POST | [GenerateAwsTemplate.post](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/hybridconnectivity/resource-manager/Microsoft.HybridConnectivity/HybridConnectivity/PublicCloud.tsp#L469) `[subscription] Microsoft.HybridConnectivity/generateAwsTemplate` | A | Add `@providerOperation` |
| Provider operation | POST | [GenerateGcpTemplate.post](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/hybridconnectivity/resource-manager/Microsoft.HybridConnectivity/HybridConnectivity/PublicCloud.tsp#L498) `[subscription] Microsoft.HybridConnectivity/generateGcpTemplate` | A | Add `@providerOperation` |

### recoveryservicessiterecovery/resource-manager/Microsoft.RecoveryServices/SiteRecovery

- Priority: **P0** · latest `2026-11-01` (added 2026-10-29) · 2 findings (Unregistered resource: 2) · registered resources: 27 (+1 after recipe B) · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/recoveryservicessiterecovery/resource-manager/Microsoft.RecoveryServices/SiteRecovery/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Resource models to fix**

| Model | Current shape | Ops | Recipe | Suggested API-neutral fix |
|---|---|---|---|---|
| [`ClusterRecoveryPoint`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicessiterecovery/resource-manager/Microsoft.RecoveryServices/SiteRecovery/ClusterRecoveryPoint.tsp#L17) | plain-model | 2 | E0 | Plain model with no key/parent; likely not a resource. Fix the operation's resource reference or mark it `@providerOperation`. |

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Unregistered resource | GET | [ClusterRecoveryPointsOperationGroup.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicessiterecovery/resource-manager/Microsoft.RecoveryServices/SiteRecovery/ClusterRecoveryPoint.tsp#L95) `[resourceGroup] Microsoft.RecoveryServices/vaults/{resourceName}/replicationFabrics/{fabricName}/replicationProtectionContainers/{protectionContainerName}/replicationProtectionClusters/{replicationProtectionClusterName}/recoveryPoints/{recoveryPointName}` | E0 | Re-point to `@armResourceRead(ClusterRecoveryPoint)` |
| Unregistered resource | GET | [ClusterRecoveryPoints.listByReplicationProtectionCluster](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicessiterecovery/resource-manager/Microsoft.RecoveryServices/SiteRecovery/ClusterRecoveryPoint.tsp#L104) `[resourceGroup] Microsoft.RecoveryServices/vaults/{resourceName}/replicationFabrics/{fabricName}/replicationProtectionContainers/{protectionContainerName}/replicationProtectionClusters/{replicationProtectionClusterName}/recoveryPoints` | E0 | Re-point to `@armResourceList(ClusterRecoveryPoint)` |

**Open questions / uncertainty**

- Is `ClusterRecoveryPoint` really an ARM resource? It has no key or `@parentResource`.

### resources/resource-manager/Microsoft.Resources/deployments

- Priority: **P0** · latest `2026-06-01` (added 2026-08-25) · 2 findings (Needs review: 2) · registered resources: 5 · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/resources/resource-manager/Microsoft.Resources/deployments/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Needs review | GET | [DeploymentOperationsOperationGroup.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/deployments/routes.tsp#L42) `/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/deployments/{deploymentName}/operations/{operationId}` | A | Route has no `/providers/{namespace}` segment (ARM core or resource-ID-based route); mark `@providerOperation` |
| Needs review | GET | [DeploymentOperationsOperationGroup.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/deployments/routes.tsp#L71) `/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/deployments/{deploymentName}/operations` | A | Route has no `/providers/{namespace}` segment (ARM core or resource-ID-based route); mark `@providerOperation` |

**Open questions / uncertainty**

- Core/ID-based routes (e.g. `/{resourceId}`, `/subscriptions/{id}/tagNames`) cannot be modeled as RP resources; confirm `@providerOperation` (or a rule exemption) is the intended outcome.

### anyscale/resource-manager/Anyscale.Platform/platform

- Priority: **P0** · latest `2026-09-01` (added 2026-09-10) · 1 findings (Provider operation: 1) · registered resources: 9 · Mechanical
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/anyscale/resource-manager/Anyscale.Platform/platform/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Provider operation | GET | [OperationStatuses.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/anyscale/resource-manager/Anyscale.Platform/platform/main.tsp#L40) `[subscription] Anyscale.Platform/locations/{location}/operationStatuses/{operationId}` | A | Add `@providerOperation` |

### azurestackhci/resource-manager/Microsoft.AzureStackHCI/StackHCI

- Priority: **P0** · latest `2027-01-15-preview` (added 2026-11-30) · 1 findings (Unregistered resource: 1) · registered resources: 41 · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/azurestackhci/resource-manager/Microsoft.AzureStackHCI/StackHCI/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Resource models to fix**

| Model | Current shape | Ops | Recipe | Suggested API-neutral fix |
|---|---|---|---|---|
| `ResourceGroupLocationResource` | not-found | 1 | Q | Locate declaration (common-types, `Azure.ResourceManager` library, or another spec) before choosing a recipe. |

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Unregistered resource | POST | [OwnershipVouchers.validate](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/azurestackhci/resource-manager/Microsoft.AzureStackHCI/StackHCI/ValidateOwnershipVouchers.tsp#L21) `[resourceGroup] Microsoft.AzureStackHCI/locations/{location}/validateOwnershipVouchers` | Q | Register `ResourceGroupLocationResource` (see model table) |

**Open questions / uncertainty**

- Where is `ResourceGroupLocationResource` declared? If it lives outside this spec, define a local registered model (B2/B4); for a parent owned by another spec use B3l (same provider namespace) or B3v (different namespace).

### chaos/resource-manager/Microsoft.Chaos/Chaos

- Priority: **P0** · latest `2026-11-01` (added 2026-11-04) · 1 findings (Provider operation: 1) · registered resources: 21 · Mechanical
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/chaos/resource-manager/Microsoft.Chaos/Chaos/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Provider operation | GET | [OperationStatuses.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/chaos/resource-manager/Microsoft.Chaos/Chaos/operationStatus.tsp#L23) `[subscription] Microsoft.Chaos/locations/{location}/operationStatuses/{operationId}` | A | Add `@providerOperation` |

### containerservice/resource-manager/Microsoft.ContainerService/aks

- Priority: **P0** · latest `2026-09-02-preview` (added 2026-11-11) · 1 findings (Provider operation: 1) · registered resources: 24 · Mechanical
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/containerservice/resource-manager/Microsoft.ContainerService/aks/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Provider operation | GET | [Operations.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/containerservice/resource-manager/Microsoft.ContainerService/aks/Operations.tsp#L24) `[tenant] Microsoft.ContainerService/operations` | A | Add `@providerOperation` |

### cost-management/resource-manager/Microsoft.CostManagement/PriceEstimation

- Priority: **P0** · latest `2026-10-01-preview` (added 2026-11-18) · 1 findings (Provider operation: 1) · registered resources: 0 · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/cost-management/resource-manager/Microsoft.CostManagement/PriceEstimation/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Provider operation | GET | [PriceEstimation.getEstimatePricesOperationResult](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cost-management/resource-manager/Microsoft.CostManagement/PriceEstimation/operations.tsp#L107) `[subscription] Microsoft.CostManagement/estimatePricesOperationResults/{operationId}` | A | Add `@providerOperation` |

**Open questions / uncertainty**

- This spec registers **no** resources. Decide whether it owns any resource types (register them locally). For parents owned by another spec: same provider namespace → `Legacy.LegacyOperations`/`RoutedOperations` with the parent's path parameters; different provider namespace → `@armVirtualResource` stub.

### fileshares/resource-manager/Microsoft.FileShares/FileShares

- Priority: **P0** · latest `2026-09-01` (added 2026-10-29) · 1 findings (Unregistered resource: 1) · registered resources: 4 · Mechanical
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/fileshares/resource-manager/Microsoft.FileShares/FileShares/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Resource models to fix**

| Model | Current shape | Ops | Recipe | Suggested API-neutral fix |
|---|---|---|---|---|
| `OperationListResult` | not-found | 1 | E0 | `OperationListResult` (library/common type) is not a resource; the operation references the wrong model. Point it at the real resource, or mark the operation `@providerOperation`. |

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Unregistered resource | GET | [Operations.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/fileshares/resource-manager/Microsoft.FileShares/FileShares/fileshares.tsp#L485) `[tenant] Microsoft.FileShares/operations` | A | Referenced model `OperationListResult` is not the resource; RP operations list; use the standard `Operations` interface or mark `@providerOperation` |

### keyvault/resource-manager/Microsoft.KeyVault/KeyVault

- Priority: **P0** · latest `2026-10-01-preview` (added 2026-11-05) · 1 findings (Unregistered resource: 1) · registered resources: 13 · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Resource models to fix**

| Model | Current shape | Ops | Recipe | Suggested API-neutral fix |
|---|---|---|---|---|
| `TrackedResource` | not-found | 1 | E0 | `TrackedResource` (library/common type) is not a resource; the operation references the wrong model. Point it at the real resource, or mark the operation `@providerOperation`. |

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Unregistered resource | GET | [VaultsOperationGroup.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/routes.tsp#L42) `/subscriptions/{subscriptionId}/resources` | A | Referenced model `TrackedResource` is not the resource; Route has no `/providers/{namespace}` segment (ARM core or resource-ID-based route); mark `@providerOperation` |

**Open questions / uncertainty**

- Core/ID-based routes (e.g. `/{resourceId}`, `/subscriptions/{id}/tagNames`) cannot be modeled as RP resources; confirm `@providerOperation` (or a rule exemption) is the intended outcome.

### kubernetesconfiguration/resource-manager/Microsoft.KubernetesConfiguration/operations

- Priority: **P0** · latest `2026-07-01-preview` (added 2026-07-07) · 1 findings (Unregistered resource: 1) · registered resources: 0 · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/kubernetesconfiguration/resource-manager/Microsoft.KubernetesConfiguration/operations/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Unregistered resource | GET | [OperationStatusOperationGroup.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/kubernetesconfiguration/resource-manager/Microsoft.KubernetesConfiguration/operations/routes.tsp#L63) `[extension] Microsoft.KubernetesConfiguration/operations` | B | Register response resource model |

**Open questions / uncertainty**

- This spec registers **no** resources. Decide whether it owns any resource types (register them locally). For parents owned by another spec: same provider namespace → `Legacy.LegacyOperations`/`RoutedOperations` with the parent's path parameters; different provider namespace → `@armVirtualResource` stub.

### machinelearningservices/resource-manager/Microsoft.MachineLearningServices/MachineLearningServices

- Priority: **P0** · latest `2026-09-15-preview` (added 2026-10-19) · 1 findings (Needs review: 1) · registered resources: 53 · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/machinelearningservices/resource-manager/Microsoft.MachineLearningServices/MachineLearningServices/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Needs review | POST | [Registries.getBlobReferenceSAS](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/machinelearningservices/resource-manager/Microsoft.MachineLearningServices/MachineLearningServices/Registry.tsp#L105) `[resourceGroup] Microsoft.MachineLearningServices/registries/{registryName}/datareferences/{name}/versions/{version}` | D | Child of `Registry` (+4 segments): register the intermediate child resource with `@parentResource(Registry)`, then decorate |

**Open questions / uncertainty**

- Unregistered child type under `Registry` (`/datareferences/{}/versions/{}`); confirm whether it should be a registered resource.

### networksecurity/resource-manager/Microsoft.NetworkSecurity/agentFabric

- Priority: **P0** · latest `2026-11-03-preview` (added 2026-11-17) · 1 findings (Provider operation: 1) · registered resources: 5 · Mechanical
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/networksecurity/resource-manager/Microsoft.NetworkSecurity/agentFabric/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Provider operation | GET | [OperationStatus.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/networksecurity/resource-manager/Microsoft.NetworkSecurity/agentFabric/agentFabric.tsp#L1669) `[subscription] Microsoft.NetworkSecurity/locations/{location}/operationStatuses/{operationId}` | A | Add `@providerOperation` |

### networksecurity/resource-manager/Microsoft.NetworkSecurity/neuroShield

- Priority: **P0** · latest `2026-10-01-preview` (added 2026-11-04) · 1 findings (Provider operation: 1) · registered resources: 5 · Mechanical
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/networksecurity/resource-manager/Microsoft.NetworkSecurity/neuroShield/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Provider operation | GET | [NeuroShieldOperationStatuses.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/networksecurity/resource-manager/Microsoft.NetworkSecurity/neuroShield/main.tsp#L65) `[subscription] Microsoft.NetworkSecurity/locations/{location}/neuroShieldOperationStatuses/{operationId}` | A | Add `@providerOperation` |

### platformvalidation/resource-manager/Microsoft.PlatformValidation/PlatformValidation

- Priority: **P0** · latest `2026-08-01-preview` (added 2026-09-21) · 1 findings (Provider operation: 1) · registered resources: 7 · Mechanical
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/platformvalidation/resource-manager/Microsoft.PlatformValidation/PlatformValidation/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Provider operation | GET | [OperationStatus.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/platformvalidation/resource-manager/Microsoft.PlatformValidation/PlatformValidation/common.tsp#L20) `[subscription] Microsoft.PlatformValidation/locations/{location}/operationStatuses/{operationId}` | A | Add `@providerOperation` |

### recoveryservices/resource-manager/Microsoft.RecoveryServices/RecoveryServices

- Priority: **P0** · latest `2026-11-01` (added 2026-10-29) · 1 findings (Needs review: 1) · registered resources: 7 · Mechanical
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/recoveryservices/resource-manager/Microsoft.RecoveryServices/RecoveryServices/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Needs review | POST | [RecoveryServicesOperationGroup.checkNameAvailability](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservices/resource-manager/Microsoft.RecoveryServices/RecoveryServices/routes.tsp#L33) `[resourceGroup] Microsoft.RecoveryServices/locations/{location}/checkNameAvailability` | A | RP-level action / name check with no owning resource instance; mark `@providerOperation` |

### redisenterprise/resource-manager/Microsoft.Cache/RedisEnterprise

- Priority: **P0** · latest `2026-10-01-preview` (added 2026-10-14) · 1 findings (Provider operation: 1) · registered resources: 5 · Mechanical
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/redisenterprise/resource-manager/Microsoft.Cache/RedisEnterprise/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Provider operation | GET | [OperationsStatusOperationGroup.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/redisenterprise/resource-manager/Microsoft.Cache/RedisEnterprise/routes.tsp#L23) `[subscription] Microsoft.Cache/locations/{location}/operationsStatus/{operationId}` | A | Add `@providerOperation` |

### relationships/resource-manager/Microsoft.Relationships/Relationships

- Priority: **P0** · latest `2026-08-01` (added 2026-08-14) · 1 findings (Needs review: 1) · registered resources: 3 · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/relationships/resource-manager/Microsoft.Relationships/Relationships/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Needs review | GET | [ContainsRelationships.listByResourceGroup](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/relationships/resource-manager/Microsoft.Relationships/Relationships/main.tsp#L377) `[resourceGroup] Microsoft.Relationships/contains` | D | No registered resource for `Microsoft.Relationships/contains`: register it (recipe B, with `@parentResource` as needed) and decorate this operation, or mark `@providerOperation` |

**Open questions / uncertainty**

- Is `Microsoft.Relationships/contains` a real resource type owned by this spec? Decide between registering it and `@providerOperation`.

### search/resource-manager/Microsoft.Search/Search

- Priority: **P0** · latest `2026-11-01` (added 2026-10-13) · 1 findings (Provider operation: 1) · registered resources: 5 · Mechanical
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/search/resource-manager/Microsoft.Search/Search/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Provider operation | GET | [Search.usageBySubscriptionSku](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/search/resource-manager/Microsoft.Search/Search/routes.tsp#L87) `[subscription] Microsoft.Search/locations/{location}/usages/{skuName}` | A | Add `@providerOperation` |

### security/resource-manager/Microsoft.Security/Security/ServiceEntitlementsAPI

- Priority: **P0** · latest `2026-09-01-preview` (added 2026-08-21) · 1 findings (Needs review: 1) · registered resources: 1 · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/security/resource-manager/Microsoft.Security/Security/ServiceEntitlementsAPI/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Needs review | GET | [ServiceEntitlements.getOperationResult](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/security/resource-manager/Microsoft.Security/Security/ServiceEntitlementsAPI/ServiceEntitlement.tsp#L56) `[resourceGroup] Microsoft.Security/serviceEntitlements/{serviceEntitlementName}/operationResults/{operationId}` | D | Child of `ServiceEntitlement` (+2 segments): register the intermediate child resource with `@parentResource(ServiceEntitlement)`, then decorate |

**Open questions / uncertainty**

- Unregistered child type under `ServiceEntitlement` (`/operationresults/{}`); confirm whether it should be a registered resource.

### storagecache/resource-manager/Microsoft.StorageCache/StorageCache

- Priority: **P0** · latest `2026-08-01` (added 2026-08-17) · 1 findings (Provider operation: 1) · registered resources: 8 · Mechanical
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/storagecache/resource-manager/Microsoft.StorageCache/StorageCache/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Provider operation | GET | [AscOperationsOperationGroup.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/storagecache/resource-manager/Microsoft.StorageCache/StorageCache/routes.tsp#L91) `[subscription] Microsoft.StorageCache/locations/{location}/ascOperations/{operationId}` | A | Add `@providerOperation` |

### vmware/resource-manager/Microsoft.AVS/AVS

- Priority: **P0** · latest `2026-03-01` (added 2026-09-03) · 1 findings (Provider operation: 1) · registered resources: 29 · Mechanical
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/vmware/resource-manager/Microsoft.AVS/AVS/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Provider operation | GET | [Skus.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/vmware/resource-manager/Microsoft.AVS/AVS/skus.tsp#L18) `[subscription] Microsoft.AVS/skus` | A | Add `@providerOperation` |

## Priority 1 specs (19)

### azure-kusto/resource-manager/Microsoft.Kusto/Kusto

- Priority: **P1** · latest `2025-02-14` (added 2026-03-17) · 20 findings (Unregistered resource: 18, Provider operation: 2) · registered resources: 10 (+1 after recipe B) · Mechanical
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Resource models to fix**

| Model | Current shape | Ops | Recipe | Suggested API-neutral fix |
|---|---|---|---|---|
| [`DataConnection`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/DataConnection.tsp#L26) | customAzureResource,parentResource | 5 | B2 | Add `@Azure.ResourceManager.Private.armResourceInternal(Props)` to the model (keep `@customAzureResource`, which does not register on its own). |

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Unregistered resource | GET | [Databases.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L53) `[resourceGroup] Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}` | C | `Database` is already registered; the operation is not associated with it through a resource operation decorator. Add `@armResourceRead(Database)` |
| Unregistered resource | PUT | [Databases.createOrUpdate](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L61) `[resourceGroup] Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}` | C | `Database` is already registered; the operation is not associated with it through a resource operation decorator. Add `@armResourceCreateOrUpdate(Database)` |
| Unregistered resource | PATCH | [Databases.update](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L90) `[resourceGroup] Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}` | C | `Database` is already registered; the operation is not associated with it through a resource operation decorator. Add `@armResourceUpdate(Database)` |
| Unregistered resource | DELETE | [Databases.delete](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L121) `[resourceGroup] Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}` | C | `Database` is already registered; the operation is not associated with it through a resource operation decorator. Add `@armResourceDelete(Database)` |
| Unregistered resource | GET | [Databases.listByCluster](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L135) `[resourceGroup] Microsoft.Kusto/clusters/{clusterName}/databases` | C | `Database` is already registered; the operation is not associated with it through a resource operation decorator. Add `@armResourceList(Database)` |
| Unregistered resource | POST | [Databases.listPrincipals](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L159) `[resourceGroup] Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/listPrincipals` | E | `Database` is already registered; the operation is not associated with it through a resource operation decorator. Add `@armResourceAction(Database)` |
| Unregistered resource | POST | [Databases.addPrincipals](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L169) `[resourceGroup] Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/addPrincipals` | E | `Database` is already registered; the operation is not associated with it through a resource operation decorator. Add `@armResourceAction(Database)` |
| Unregistered resource | POST | [Databases.removePrincipals](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L179) `[resourceGroup] Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/removePrincipals` | E | `Database` is already registered; the operation is not associated with it through a resource operation decorator. Add `@armResourceAction(Database)` |
| Unregistered resource | POST | [Databases.inviteFollower](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L189) `[resourceGroup] Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/inviteFollower` | E | `Database` is already registered; the operation is not associated with it through a resource operation decorator. Add `@armResourceAction(Database)` |
| Unregistered resource | POST | [Databases.checkNameAvailability](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L200) `[resourceGroup] Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/checkPrincipalAssignmentNameAvailability` | E | `Database` is already registered; the operation is not associated with it through a resource operation decorator. Add `@armResourceAction(Database)` |
| Unregistered resource | POST | [Databases.scriptsCheckNameAvailability](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L210) `[resourceGroup] Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/scriptsCheckNameAvailability` | E | `Database` is already registered; the operation is not associated with it through a resource operation decorator. Add `@armResourceAction(Database)` |
| Unregistered resource | POST | [Databases.dataConnectionValidation](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L222) `[resourceGroup] Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/dataConnectionValidation` | E | `Database` is already registered; the operation is not associated with it through a resource operation decorator. Add `@armResourceAction(Database)` |
| Unregistered resource | POST | [Databases.dataConnectionsCheckNameAvailability](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L240) `[resourceGroup] Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/checkNameAvailability` | E | `Database` is already registered; the operation is not associated with it through a resource operation decorator. Add `@armResourceAction(Database)` |
| Unregistered resource | GET | [DataConnections.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/DataConnection.tsp#L52) `[resourceGroup] Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/dataConnections/{dataConnectionName}` | B2 | Register `DataConnection` (see model table) |
| Unregistered resource | PUT | [DataConnections.createOrUpdate](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/DataConnection.tsp#L59) `[resourceGroup] Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/dataConnections/{dataConnectionName}` | B2 | Register `DataConnection` (see model table) |
| Unregistered resource | PATCH | [DataConnections.update](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/DataConnection.tsp#L81) `[resourceGroup] Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/dataConnections/{dataConnectionName}` | B2 | Register `DataConnection` (see model table) |
| Unregistered resource | DELETE | [DataConnections.delete](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/DataConnection.tsp#L107) `[resourceGroup] Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/dataConnections/{dataConnectionName}` | B2 | Register `DataConnection` (see model table) |
| Unregistered resource | GET | [DataConnections.listByDatabase](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/DataConnection.tsp#L120) `[resourceGroup] Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/dataConnections` | B2 | Register `DataConnection` (see model table) |
| Provider operation | GET | [OperationsResultsOperationGroup.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/routes.tsp#L68) `[subscription] Microsoft.Kusto/locations/{location}/operationResults/{operationId}` | A | Add `@providerOperation` |
| Provider operation | GET | [OperationsResultsOperationGroup.getLocation](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/routes.tsp#L90) `[subscription] Microsoft.Kusto/locations/{location}/operationResults/{operationId}?operationResultResponseType=Location` | A | Add `@providerOperation` |

### resources/resource-manager/Microsoft.Resources/resources

- Priority: **P1** · latest `2025-08-01-preview` (added 2026-02-10) · 16 findings (Provider operation: 5, Needs review: 11) · registered resources: 3 · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/resources/resource-manager/Microsoft.Resources/resources/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Provider operation | GET | [Operations.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/resources/main.tsp#L60) `[tenant] Microsoft.Resources/operations` | A | Add `@providerOperation` |
| Provider operation | POST | [ProvidersOperationGroup.unregister](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L37) `[subscription] {resourceProviderNamespace}/unregister` | A | Add `@providerOperation` |
| Provider operation | GET | [ProvidersOperationGroup.providerPermissions](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L71) `[subscription] {resourceProviderNamespace}/providerPermissions` | A | Add `@providerOperation` |
| Provider operation | POST | [ProvidersOperationGroup.register](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L85) `[subscription] {resourceProviderNamespace}/register` | A | Add `@providerOperation` |
| Provider operation | GET | [ProviderResourceTypesOperationGroup.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L177) `[subscription] {resourceProviderNamespace}/resourceTypes` | A | Add `@providerOperation` |
| Needs review | GET | [ProvidersOperationGroup.listAtTenantScope](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L23) `/providers` | A | Route has no `/providers/{namespace}` segment (ARM core or resource-ID-based route); mark `@providerOperation` |
| Needs review | POST | [ProvidersOperationGroup.registerAtManagementGroupScope](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L51) `[extension] {resourceProviderNamespace}/register` | A | RP-level action / name check with no owning resource instance; mark `@providerOperation` |
| Needs review | GET | [ProvidersOperationGroup.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L107) `/subscriptions/{subscriptionId}/providers` | A | Route has no `/providers/{namespace}` segment (ARM core or resource-ID-based route); mark `@providerOperation` |
| Needs review | GET | [ProvidersOperationGroup.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L128) `[subscription] {resourceProviderNamespace}/` | A | Likely `@providerOperation` |
| Needs review | GET | [ProvidersOperationGroup.getAtTenantScope](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L152) `[tenant] {resourceProviderNamespace}/` | A | Likely `@providerOperation` |
| Needs review | GET | [ResourcesOperationGroup.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L200) `/subscriptions/{subscriptionId}/resources` | A | Route has no `/providers/{namespace}` segment (ARM core or resource-ID-based route); mark `@providerOperation` |
| Needs review | DELETE | [TagsOperationGroup.deleteValue](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L230) `/subscriptions/{subscriptionId}/tagNames/{tagName}/tagValues/{tagValue}` | A | Route has no `/providers/{namespace}` segment (ARM core or resource-ID-based route); mark `@providerOperation` |
| Needs review | PUT | [TagsOperationGroup.createOrUpdateValue](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L258) `/subscriptions/{subscriptionId}/tagNames/{tagName}/tagValues/{tagValue}` | A | Route has no `/providers/{namespace}` segment (ARM core or resource-ID-based route); mark `@providerOperation` |
| Needs review | PUT | [TagsOperationGroup.createOrUpdate](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L289) `/subscriptions/{subscriptionId}/tagNames/{tagName}` | A | Route has no `/providers/{namespace}` segment (ARM core or resource-ID-based route); mark `@providerOperation` |
| Needs review | DELETE | [TagsOperationGroup.delete](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L314) `/subscriptions/{subscriptionId}/tagNames/{tagName}` | A | Route has no `/providers/{namespace}` segment (ARM core or resource-ID-based route); mark `@providerOperation` |
| Needs review | GET | [TagsOperationGroup.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L337) `/subscriptions/{subscriptionId}/tagNames` | A | Route has no `/providers/{namespace}` segment (ARM core or resource-ID-based route); mark `@providerOperation` |

**Open questions / uncertainty**

- Core/ID-based routes (e.g. `/{resourceId}`, `/subscriptions/{id}/tagNames`) cannot be modeled as RP resources; confirm `@providerOperation` (or a rule exemption) is the intended outcome.
- Confirm this is a provider-level operation (no owning resource).

### apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement

- Priority: **P1** · latest `2025-09-01-preview` (added 2026-04-21) · 8 findings (Needs review: 5, No operation decorator: 1, Provider operation: 2) · registered resources: 109 · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| No operation decorator | GET | [ApiExportOperationGroup.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/routes.tsp#L23) `[resourceGroup] Microsoft.ApiManagement/service/{serviceName}/apis/{apiId}?export=true` | C | Add Child of `ApiManagementServiceResource` (+2 segments): register the intermediate child resource with `@parentResource(ApiManagementServiceResource)`, then decorate |
| Provider operation | GET | [OperationStatusOperationGroup.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/routes.tsp#L175) `[subscription] Microsoft.ApiManagement/locations/{location}/operationStatuses/{operationId}` | A | Add `@providerOperation` |
| Provider operation | GET | [OperationsResultsOperationGroup.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/routes.tsp#L198) `[subscription] Microsoft.ApiManagement/locations/{location}/operationResults/{operationId}` | A | Add `@providerOperation` |
| Needs review | HEAD | [WorkspaceNotification.checkEntityExists](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp#L476) `[resourceGroup] Microsoft.ApiManagement/service/{serviceName}/workspaces/{workspaceId}/notifications/{notificationName}/recipientUsers/{userId}` | D | `@armResourceRead(ServiceWorkspaceNotification)`? (HEAD existence check on `ServiceWorkspaceNotification`) |
| Needs review | DELETE | [WorkspaceNotification.delete](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp#L510) `[resourceGroup] Microsoft.ApiManagement/service/{serviceName}/workspaces/{workspaceId}/notifications/{notificationName}/recipientUsers/{userId}` | D | `@armResourceDelete(ServiceWorkspaceNotification)` |
| Needs review | HEAD | [WorkspaceNotification.workspaceNotificationRecipientEmailCheckEntityExists](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp#L530) `[resourceGroup] Microsoft.ApiManagement/service/{serviceName}/workspaces/{workspaceId}/notifications/{notificationName}/recipientEmails/{email}` | D | `@armResourceRead(ServiceWorkspaceNotification)`? (HEAD existence check on `ServiceWorkspaceNotification`) |
| Needs review | DELETE | [WorkspaceNotification.workspaceNotificationRecipientEmailDelete](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp#L561) `[resourceGroup] Microsoft.ApiManagement/service/{serviceName}/workspaces/{workspaceId}/notifications/{notificationName}/recipientEmails/{email}` | D | `@armResourceDelete(ServiceWorkspaceNotification)` |
| Needs review | GET | [WorkspaceApiExportOperationGroup.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/routes.tsp#L122) `[resourceGroup] Microsoft.ApiManagement/service/{serviceName}/workspaces/{workspaceId}/apis/{apiId}?export=true` | D | Child of `WorkspaceContract` (+2 segments): register the intermediate child resource with `@parentResource(WorkspaceContract)`, then decorate |

**Open questions / uncertainty**

- No dedicated HEAD lifecycle decorator; confirm `@armResourceRead` vs `@armResourceAction`.
- Unregistered child type under `ApiManagementServiceResource` (`/apis/{}?export=true`); confirm whether it should be a registered resource.
- Unregistered child type under `WorkspaceContract` (`/apis/{}?export=true`); confirm whether it should be a registered resource.

### maintenance/resource-manager/Microsoft.Maintenance/Maintenance

- Priority: **P1** · latest `2025-10-01-preview` (added 2026-06-12) · 8 findings (Needs review: 7, No operation decorator: 1) · registered resources: 8 · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| No operation decorator | GET | [ConfigurationAssignmentForResourceGroupOperationGroup.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/routes.tsp#L202) `[extension] Microsoft.Maintenance/configurationAssignments` | C | Add `@armResourceList(MaintenanceGroupConfigurationAssignment)` |
| Needs review | POST | [ScheduledEventOperationGroup.acknowledge](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/routes.tsp#L28) `[extension] Microsoft.Maintenance/scheduledevents/{scheduledEventId}/acknowledge` | D | No registered resource for `Microsoft.Maintenance/scheduledevents`: register it (recipe B, with `@parentResource` as needed) and decorate this operation, or mark `@providerOperation` |
| Needs review | POST | [ScheduledEventOperationGroup.acknowledgeList](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/routes.tsp#L62) `[extension] Microsoft.Maintenance/scheduledevents` | A | RP-level action / name check with no owning resource instance; mark `@providerOperation` |
| Needs review | PUT | [ApplyUpdatesOperationGroup.createOrUpdateParent](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/routes.tsp#L98) `[extension] Microsoft.Maintenance/applyUpdates/default` | A | List over an arbitrary extension scope (`{scope}`/`{resourceUri}` prefix, or under another RP's resource) with no item instance path in this spec; mark `@providerOperation` unless the items are addressable extension resources (then register with `ExtensionResource<>`) |
| Needs review | PUT | [ApplyUpdatesOperationGroup.createOrUpdate](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/routes.tsp#L143) `[extension] Microsoft.Maintenance/applyUpdates/default` | A | List over an arbitrary extension scope (`{scope}`/`{resourceUri}` prefix, or under another RP's resource) with no item instance path in this spec; mark `@providerOperation` unless the items are addressable extension resources (then register with `ExtensionResource<>`) |
| Needs review | GET | [ApplyUpdateForResourceGroupOperationGroup.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/routes.tsp#L183) `[resourceGroup] Microsoft.Maintenance/applyUpdates` | D | No registered resource for `Microsoft.Maintenance/applyUpdates`: register it (recipe B, with `@parentResource` as needed) and decorate this operation, or mark `@providerOperation` |
| Needs review | GET | [UpdatesOperationGroup.listParent](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/routes.tsp#L239) `[extension] Microsoft.Maintenance/updates` | A | List over an arbitrary extension scope (`{scope}`/`{resourceUri}` prefix, or under another RP's resource) with no item instance path in this spec; mark `@providerOperation` unless the items are addressable extension resources (then register with `ExtensionResource<>`) |
| Needs review | GET | [UpdatesOperationGroup.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/routes.tsp#L282) `[extension] Microsoft.Maintenance/updates` | A | List over an arbitrary extension scope (`{scope}`/`{resourceUri}` prefix, or under another RP's resource) with no item instance path in this spec; mark `@providerOperation` unless the items are addressable extension resources (then register with `ExtensionResource<>`) |

**Open questions / uncertainty**

- Is `Microsoft.Maintenance/scheduledevents` a real resource type owned by this spec? Decide between registering it and `@providerOperation`.
- Is each item returned by `applyUpdates/default` individually addressable as `{scope}/providers/Microsoft.Maintenance/applyUpdates/{name}`? If yes, it is an extension resource to register; otherwise `@providerOperation`.
- Is `Microsoft.Maintenance/applyUpdates` a real resource type owned by this spec? Decide between registering it and `@providerOperation`.
- Is each item returned by `updates` individually addressable as `{scope}/providers/Microsoft.Maintenance/updates/{name}`? If yes, it is an extension resource to register; otherwise `@providerOperation`.

### appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration

- Priority: **P1** · latest `2025-08-01-preview` (added 2026-04-21) · 5 findings (Unregistered resource: 5) · registered resources: 7 (+2 after recipe B) · Mechanical
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Resource models to fix**

| Model | Current shape | Ops | Recipe | Suggested API-neutral fix |
|---|---|---|---|---|
| [`NetworkSecurityPerimeterConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration/NetworkSecurityPerimeterConfigurations.tsp#L16) | is:CommonTypes.NetworkSecurityPerimeterConfiguration,parentResource,nameParam | 3 | B4 | Replace `is CommonTypes.NetworkSecurityPerimeterConfiguration` with `is Azure.ResourceManager.NspConfiguration` (registered via `armResourceWithParameter`, no name sealing) and use `Azure.ResourceManager.NspConfigurations<Model>` for `Read`/`ListByParent`, as in the NSP sample. Keep `reconcile` as an action on the NSP configuration resource. |
| [`Snapshot`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration/Snapshot.tsp#L22) | is:Legacy.CustomAzureProxyResource,parentResource,nameParam | 2 | B2 | Add `@Azure.ResourceManager.Private.armResourceInternal(Props)` to the model (keep `@customAzureResource`, which does not register on its own). |

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Unregistered resource | GET | [NetworkSecurityPerimeterConfigurations.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration/NetworkSecurityPerimeterConfigurations.tsp#L32) `[resourceGroup] Microsoft.AppConfiguration/configurationStores/{configStoreName}/networkSecurityPerimeterConfigurations/{networkSecurityPerimeterConfigurationName}` | B4 | Register `NetworkSecurityPerimeterConfiguration` (see model table) |
| Unregistered resource | GET | [NetworkSecurityPerimeterConfigurations.listByConfigurationStore](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration/NetworkSecurityPerimeterConfigurations.tsp#L37) `[resourceGroup] Microsoft.AppConfiguration/configurationStores/{configStoreName}/networkSecurityPerimeterConfigurations` | B4 | Register `NetworkSecurityPerimeterConfiguration` (see model table) |
| Unregistered resource | POST | [NetworkSecurityPerimeterConfigurations.reconcile](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration/NetworkSecurityPerimeterConfigurations.tsp#L42) `[resourceGroup] Microsoft.AppConfiguration/configurationStores/{configStoreName}/networkSecurityPerimeterConfigurations/{networkSecurityPerimeterConfigurationName}/reconcile` | B4 | Register `NetworkSecurityPerimeterConfiguration` (see model table) |
| Unregistered resource | GET | [Snapshots.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration/Snapshot.tsp#L40) `[resourceGroup] Microsoft.AppConfiguration/configurationStores/{configStoreName}/snapshots/{snapshotName}` | B2 | Register `Snapshot` (see model table) |
| Unregistered resource | PUT | [Snapshots.create](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration/Snapshot.tsp#L45) `[resourceGroup] Microsoft.AppConfiguration/configurationStores/{configStoreName}/snapshots/{snapshotName}` | B2 | Register `Snapshot` (see model table) |

### recoveryservicesdatareplication/resource-manager/Microsoft.DataReplication/DataReplication

- Priority: **P1** · latest `2026-05-01` (added 2026-05-11) · 4 findings (Provider operation: 1, Unregistered resource: 3) · registered resources: 12 (+1 after recipe B) · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/recoveryservicesdatareplication/resource-manager/Microsoft.DataReplication/DataReplication/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Resource models to fix**

| Model | Current shape | Ops | Recipe | Suggested API-neutral fix |
|---|---|---|---|---|
| [`DeploymentPreflightModel`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesdatareplication/resource-manager/Microsoft.DataReplication/DataReplication/models.tsp#L2227) | plain-model | 1 | E0 | Plain model with no key/parent; likely not a resource. Fix the operation's resource reference or mark it `@providerOperation`. |
| `ArmResponse` | not-found | 2 | Q | Locate declaration (common-types, `Azure.ResourceManager` library, or another spec) before choosing a recipe. |

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Unregistered resource | POST | [DeploymentPreflight.post](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesdatareplication/resource-manager/Microsoft.DataReplication/DataReplication/routes.tsp#L47) `[resourceGroup] Microsoft.DataReplication/deployments/{deploymentId}/preflight` | E0 | Re-point to the correct resource or `@providerOperation` |
| Unregistered resource | GET | [OperationResults.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesdatareplication/resource-manager/Microsoft.DataReplication/DataReplication/routes.tsp#L75) `[resourceGroup] Microsoft.DataReplication/operationResults/{operationId}/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/{operationId}` | A | Referenced model `ArmResponse` is not the resource; Async operation status/result endpoint; mark `@providerOperation` |
| Unregistered resource | GET | [LocationBasedOperationResults.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesdatareplication/resource-manager/Microsoft.DataReplication/DataReplication/routes.tsp#L92) `[resourceGroup] Microsoft.DataReplication/locations/{location}/operationResults/{operationId}` | A | Referenced model `ArmResponse` is not the resource; Async operation status/result endpoint; mark `@providerOperation` |
| Provider operation | POST | [CheckNameAvailability.post](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesdatareplication/resource-manager/Microsoft.DataReplication/DataReplication/routes.tsp#L25) `[subscription] Microsoft.DataReplication/locations/{location}/checkNameAvailability` | A | Add `@providerOperation` |

**Open questions / uncertainty**

- Is `DeploymentPreflightModel` really an ARM resource? It has no key or `@parentResource`.
- Where is `ArmResponse` declared? If it lives outside this spec, define a local registered model (B2/B4); for a parent owned by another spec use B3l (same provider namespace) or B3v (different namespace).

### mysql/resource-manager/Microsoft.DBforMySQL/FlexibleServers

- Priority: **P1** · latest `2025-12-01-preview` (added 2026-06-29) · 3 findings (Provider operation: 3) · registered resources: 14 · Mechanical
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/mysql/resource-manager/Microsoft.DBforMySQL/FlexibleServers/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Provider operation | GET | [Operations.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/mysql/resource-manager/Microsoft.DBforMySQL/FlexibleServers/main.tsp#L83) `[tenant] Microsoft.DBforMySQL/operations` | A | Add `@providerOperation` |
| Provider operation | GET | [OperationResults.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/mysql/resource-manager/Microsoft.DBforMySQL/FlexibleServers/routes.tsp#L90) `[subscription] Microsoft.DBforMySQL/locations/{locationName}/operationResults/{operationId}` | A | Add `@providerOperation` |
| Provider operation | GET | [OperationProgress.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/mysql/resource-manager/Microsoft.DBforMySQL/FlexibleServers/routes.tsp#L108) `[subscription] Microsoft.DBforMySQL/locations/{locationName}/operationProgress/{operationId}` | A | Add `@providerOperation` |

### datadog/resource-manager/Microsoft.Datadog/Datadog

- Priority: **P1** · latest `2025-12-26-preview` (added 2026-02-25) · 2 findings (Wrong operation decorator: 2) · registered resources: 4 · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/datadog/resource-manager/Microsoft.Datadog/Datadog/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Wrong operation decorator | PATCH | [DatadogMonitorResources.update](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/datadog/resource-manager/Microsoft.Datadog/Datadog/DatadogMonitorResource.tsp#L52) `[resourceGroup] Microsoft.Datadog/monitors/{monitorName}` | E | Change to `@armResourceUpdate(DatadogMonitorResource)` |
| Wrong operation decorator | PATCH | [MonitoredSubscriptions.update](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/datadog/resource-manager/Microsoft.Datadog/Datadog/MonitoredSubscriptionProperties.tsp#L54) `[resourceGroup] Microsoft.Datadog/monitors/{monitorName}/monitoredSubscriptions/{configurationName}` | E | Change to `@armResourceUpdate(MonitoredSubscriptionProperties)` |

**Open questions / uncertainty**

- Changing the associated resource/lifecycle may change SDK operation grouping (no OpenAPI change expected if templates are not swapped); confirm with SDK owners.

### nginx/resource-manager/Nginx.NginxPlus/NginxPlus

- Priority: **P1** · latest `2025-11-01` (added 2026-02-09) · 2 findings (Wrong resource: 1, Wrong operation decorator: 1) · registered resources: 5 · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/nginx/resource-manager/Nginx.NginxPlus/NginxPlus/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Wrong resource | GET | [NginxDeployments.wafPolicyList](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/nginx/resource-manager/Nginx.NginxPlus/NginxPlus/NginxDeployment.tsp#L87) `[resourceGroup] Nginx.NginxPlus/nginxDeployments/{deploymentName}/wafPolicies` | E | Re-associate with `NginxDeploymentWafPolicy` (`@armResourceList(NginxDeploymentWafPolicy)`) |
| Wrong operation decorator | GET | [NginxDeployments.wafPolicyList](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/nginx/resource-manager/Nginx.NginxPlus/NginxPlus/NginxDeployment.tsp#L87) `[resourceGroup] Nginx.NginxPlus/nginxDeployments/{deploymentName}/wafPolicies` | E | Change to `@armResourceList(NginxDeploymentWafPolicy)` |

**Open questions / uncertainty**

- Changing the associated resource/lifecycle may change SDK operation grouping (no OpenAPI change expected if templates are not swapped); confirm with SDK owners.

### security/resource-manager/Microsoft.Security/Security/OperationsAPI

- Priority: **P1** · latest `2025-10-01-preview` (added 2025-10-20) · 2 findings (Provider operation: 2) · registered resources: 0 · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/security/resource-manager/Microsoft.Security/Security/OperationsAPI/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Provider operation | GET | [OperationResultsOperationGroup.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/security/resource-manager/Microsoft.Security/Security/OperationsAPI/routes.tsp#L27) `[subscription] Microsoft.Security/locations/{location}/operationResults/{operationId}` | A | Add `@providerOperation` |
| Provider operation | GET | [OperationStatusesOperationGroup.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/security/resource-manager/Microsoft.Security/Security/OperationsAPI/routes.tsp#L59) `[subscription] Microsoft.Security/locations/{location}/operationStatuses/{operationId}` | A | Add `@providerOperation` |

**Open questions / uncertainty**

- This spec registers **no** resources. Decide whether it owns any resource types (register them locally). For parents owned by another spec: same provider namespace → `Legacy.LegacyOperations`/`RoutedOperations` with the parent's path parameters; different provider namespace → `@armVirtualResource` stub.

### servicefabric/resource-manager/Microsoft.ServiceFabric/ServiceFabric

- Priority: **P1** · latest `2026-03-01-preview` (added 2026-02-27) · 2 findings (Needs review: 2) · registered resources: 7 · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/servicefabric/resource-manager/Microsoft.ServiceFabric/ServiceFabric/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Needs review | GET | [ClusterVersionsOperationGroup.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/servicefabric/resource-manager/Microsoft.ServiceFabric/ServiceFabric/ClusterCodeVersions.tsp#L27) `[subscription] Microsoft.ServiceFabric/locations/{location}/clusterVersions/{clusterVersion}` | D | Child of `Location` (+2 segments): register the intermediate child resource with `@parentResource(Location)`, then decorate |
| Needs review | GET | [ClusterVersionsOperationGroup.getByEnvironment](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/servicefabric/resource-manager/Microsoft.ServiceFabric/ServiceFabric/ClusterCodeVersions.tsp#L50) `[subscription] Microsoft.ServiceFabric/locations/{location}/environments/{environment}/clusterVersions/{clusterVersion}` | D | Child of `Location` (+4 segments): register the intermediate child resource with `@parentResource(Location)`, then decorate |

**Open questions / uncertainty**

- Unregistered child type under `Location` (`/clusterversions/{}`); confirm whether it should be a registered resource.
- Unregistered child type under `Location` (`/environments/{}/clusterversions/{}`); confirm whether it should be a registered resource.

### computeschedule/resource-manager/Microsoft.ComputeSchedule/ComputeSchedule

- Priority: **P1** · latest `2026-04-15-preview` (added 2026-04-10) · 1 findings (Unregistered resource: 1) · registered resources: 2 · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/computeschedule/resource-manager/Microsoft.ComputeSchedule/ComputeSchedule/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Resource models to fix**

| Model | Current shape | Ops | Recipe | Suggested API-neutral fix |
|---|---|---|---|---|
| [`OccurrenceResource`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/computeschedule/resource-manager/Microsoft.ComputeSchedule/ComputeSchedule/occurrencemodels.tsp#L73) | is:ScheduledActionResource,parentResource | 1 | B1 | Add `@Azure.ResourceManager.Private.armResourceInternal(Props)` to the local `ScheduledActionResource` template that this model `is`; every model using the template registers with no shape change. |

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Unregistered resource | GET | [Occurrences.listResources](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/computeschedule/resource-manager/Microsoft.ComputeSchedule/ComputeSchedule/occurrenceroutes.tsp#L27) `[resourceGroup] Microsoft.ComputeSchedule/scheduledActions/{scheduledActionName}/occurrences/{occurrenceId}/resources` | B1 | Register `OccurrenceResource` (see model table) |

**Open questions / uncertainty**

- `OccurrenceResource` has no `@key`/`@segment` name property; registration requires one. Adding `...ResourceNameParameter` may change the emitted `name` property - verify.

### extendedlocation/resource-manager/Microsoft.ExtendedLocation/CustomLocations

- Priority: **P1** · latest `2024-09-15-preview` (added 2026-03-03) · 1 findings (Provider operation: 1) · registered resources: 2 · Mechanical
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/extendedlocation/resource-manager/Microsoft.ExtendedLocation/CustomLocations/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Provider operation | GET | [Operations.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/extendedlocation/resource-manager/Microsoft.ExtendedLocation/CustomLocations/main.tsp#L58) `[tenant] Microsoft.ExtendedLocation/operations` | A | Add `@providerOperation` |

### monitor/resource-manager/Microsoft.Insights/DataCollectionRuleConfigurationMetadata

- Priority: **P1** · latest `2025-01-01` (added 2026-05-13) · 1 findings (Provider operation: 1) · registered resources: 0 · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/monitor/resource-manager/Microsoft.Insights/DataCollectionRuleConfigurationMetadata/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Provider operation | POST | [DataCollectionRuleConfigurationMetadata.fetch](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/monitor/resource-manager/Microsoft.Insights/DataCollectionRuleConfigurationMetadata/main.tsp#L44) `[subscription] Microsoft.Insights/locations/{location}/fetchDataCollectionRuleConfigurationMetadata` | A | Add `@providerOperation` |

**Open questions / uncertainty**

- This spec registers **no** resources. Decide whether it owns any resource types (register them locally). For parents owned by another spec: same provider namespace → `Legacy.LegacyOperations`/`RoutedOperations` with the parent's path parameters; different provider namespace → `@armVirtualResource` stub.

### monitoringservice/resource-manager/Microsoft.Monitor/Slis

- Priority: **P1** · latest `2025-03-01-preview` (added 2026-04-17) · 1 findings (Needs review: 1) · registered resources: 1 · Mechanical
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/monitoringservice/resource-manager/Microsoft.Monitor/Slis/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Needs review | POST | [SloView.sliSignalPreview](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/monitoringservice/resource-manager/Microsoft.Monitor/Slis/signalPreview.tsp#L73) `[extension] Microsoft.Monitor/sliSignalPreview` | A | RP-level action / name check with no owning resource instance; mark `@providerOperation` |

### portal/resource-manager/Microsoft.Portal/Portal

- Priority: **P1** · latest `2026-04-01` (added 2026-05-26) · 1 findings (Provider operation: 1) · registered resources: 2 · Mechanical
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/portal/resource-manager/Microsoft.Portal/Portal/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Provider operation | POST | [ListTenantConfigurationViolationsOperations.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/portal/resource-manager/Microsoft.Portal/Portal/TenantConfiguration.tsp#L75) `[tenant] Microsoft.Portal/listTenantConfigurationViolations` | A | Add `@providerOperation` |

### portalservices/resource-manager/Microsoft.PortalServices/extensions

- Priority: **P1** · latest `2025-11-01` (added 2026-05-26) · 1 findings (Provider operation: 1) · registered resources: 0 · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/portalservices/resource-manager/Microsoft.PortalServices/extensions/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Provider operation | POST | [PortalTenant.compilefile](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/portalservices/resource-manager/Microsoft.PortalServices/extensions/ExtensionTenantCompileFile.tsp#L14) `[tenant] Microsoft.PortalServices/compilefile` | A | Add `@providerOperation` |

**Open questions / uncertainty**

- This spec registers **no** resources. Decide whether it owns any resource types (register them locally). For parents owned by another spec: same provider namespace → `Legacy.LegacyOperations`/`RoutedOperations` with the parent's path parameters; different provider namespace → `@armVirtualResource` stub.

### redis/resource-manager/Microsoft.Cache/Redis

- Priority: **P1** · latest `2025-08-01-preview` (added 2026-03-25) · 1 findings (Provider operation: 1) · registered resources: 7 · Mechanical
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/redis/resource-manager/Microsoft.Cache/Redis/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Provider operation | GET | [AsyncOperationStatusOperationGroup.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/redis/resource-manager/Microsoft.Cache/Redis/routes.tsp#L40) `[subscription] Microsoft.Cache/locations/{location}/asyncOperations/{operationId}` | A | Add `@providerOperation` |

### webpubsub/resource-manager/Microsoft.SignalRService/SignalRService

- Priority: **P1** · latest `2025-12-01-preview` (added 2026-06-29) · 1 findings (Provider operation: 1) · registered resources: 9 · Mechanical
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/webpubsub/resource-manager/Microsoft.SignalRService/SignalRService/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Provider operation | GET | [Operations.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/webpubsub/resource-manager/Microsoft.SignalRService/SignalRService/main.tsp#L78) `[tenant] Microsoft.SignalRService/operations` | A | Add `@providerOperation` |

## Priority 2 specs (49)

### solutions/resource-manager/Microsoft.Solutions/Solutions

- Priority: **P2** · latest `2023-12-01-preview` (added 2024-04-17) · 30 findings (Unregistered resource: 26, Needs review: 4) · registered resources: 0 (+3 after recipe B) · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Resource models to fix**

| Model | Current shape | Ops | Recipe | Suggested API-neutral fix |
|---|---|---|---|---|
| [`Application`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/Application.tsp#L20) | extends:GenericResource | 10 | B2 | Register without changing the base: declare `model Application is <Template><Props> { ...existing body }` where the template `extends GenericResource` and carries `@Azure.ResourceManager.Private.armResourceInternal(Props)` (`allOf` stays `GenericResource`), or put `@Azure.ResourceManager.Private.armResourceInternal(Props)` directly on the model. |
| [`ApplicationDefinition`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/ApplicationDefinition.tsp#L20) | extends:GenericResource | 10 | B2 | Register without changing the base: declare `model ApplicationDefinition is <Template><Props> { ...existing body }` where the template `extends GenericResource` and carries `@Azure.ResourceManager.Private.armResourceInternal(Props)` (`allOf` stays `GenericResource`), or put `@Azure.ResourceManager.Private.armResourceInternal(Props)` directly on the model. |
| [`JitRequestDefinition`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/JitRequestDefinition.tsp#L30) | extends:Resource | 6 | B2 | Register without changing the base: declare `model JitRequestDefinition is <Template><Props> { ...existing body }` where the template `extends Resource` and carries `@Azure.ResourceManager.Private.armResourceInternal(Props)` (`allOf` stays `Resource`), or put `@Azure.ResourceManager.Private.armResourceInternal(Props)` directly on the model. |

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Unregistered resource | GET | [Applications.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/Application.tsp#L59) `[resourceGroup] Microsoft.Solutions/applications/{applicationName}` | B2 | Register `Application` (see model table) |
| Unregistered resource | PUT | [Applications.createOrUpdate](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/Application.tsp#L67) `[resourceGroup] Microsoft.Solutions/applications/{applicationName}` | B2 | Register `Application` (see model table) |
| Unregistered resource | PATCH | [Applications.update](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/Application.tsp#L76) `[resourceGroup] Microsoft.Solutions/applications/{applicationName}` | B2 | Register `Application` (see model table); then add `@armResourceUpdate(Application)` |
| Unregistered resource | DELETE | [Applications.delete](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/Application.tsp#L94) `[resourceGroup] Microsoft.Solutions/applications/{applicationName}` | B2 | Register `Application` (see model table) |
| Unregistered resource | GET | [Applications.listByResourceGroup](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/Application.tsp#L106) `[resourceGroup] Microsoft.Solutions/applications` | B2 | Register `Application` (see model table) |
| Unregistered resource | GET | [Applications.listBySubscription](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/Application.tsp#L111) `[subscription] Microsoft.Solutions/applications` | B2 | Register `Application` (see model table); then add `@armResourceList(Application)` |
| Unregistered resource | POST | [Applications.refreshPermissions](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/Application.tsp#L116) `[resourceGroup] Microsoft.Solutions/applications/{applicationName}/refreshPermissions` | B2 | Register `Application` (see model table) |
| Unregistered resource | POST | [Applications.listAllowedUpgradePlans](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/Application.tsp#L126) `[resourceGroup] Microsoft.Solutions/applications/{applicationName}/listAllowedUpgradePlans` | B2 | Register `Application` (see model table) |
| Unregistered resource | POST | [Applications.updateAccess](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/Application.tsp#L136) `[resourceGroup] Microsoft.Solutions/applications/{applicationName}/updateAccess` | B2 | Register `Application` (see model table) |
| Unregistered resource | POST | [Applications.listTokens](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/Application.tsp#L152) `[resourceGroup] Microsoft.Solutions/applications/{applicationName}/listTokens` | B2 | Register `Application` (see model table) |
| Unregistered resource | GET | [ApplicationDefinitions.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/ApplicationDefinition.tsp#L60) `[resourceGroup] Microsoft.Solutions/applicationDefinitions/{applicationDefinitionName}` | B2 | Register `ApplicationDefinition` (see model table) |
| Unregistered resource | PUT | [ApplicationDefinitions.createOrUpdate](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/ApplicationDefinition.tsp#L69) `[resourceGroup] Microsoft.Solutions/applicationDefinitions/{applicationDefinitionName}` | B2 | Register `ApplicationDefinition` (see model table) |
| Unregistered resource | PATCH | [ApplicationDefinitions.update](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/ApplicationDefinition.tsp#L76) `[resourceGroup] Microsoft.Solutions/applicationDefinitions/{applicationDefinitionName}` | B2 | Register `ApplicationDefinition` (see model table) |
| Unregistered resource | DELETE | [ApplicationDefinitions.delete](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/ApplicationDefinition.tsp#L85) `[resourceGroup] Microsoft.Solutions/applicationDefinitions/{applicationDefinitionName}` | B2 | Register `ApplicationDefinition` (see model table) |
| Unregistered resource | GET | [ApplicationDefinitionOpsById.getById](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/ApplicationDefinition.tsp#L96) `[resourceGroup] Microsoft.Solutions/applicationDefinitions/{applicationDefinitionName}?disambiguation_dummy` | B2 | Register `ApplicationDefinition` (see model table) |
| Unregistered resource | PUT | [ApplicationDefinitionOpsById.createOrUpdateById](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/ApplicationDefinition.tsp#L105) `[resourceGroup] Microsoft.Solutions/applicationDefinitions/{applicationDefinitionName}?disambiguation_dummy` | B2 | Register `ApplicationDefinition` (see model table) |
| Unregistered resource | PATCH | [ApplicationDefinitionOpsById.updateById](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/ApplicationDefinition.tsp#L112) `[resourceGroup] Microsoft.Solutions/applicationDefinitions/{applicationDefinitionName}?disambiguation_dummy` | B2 | Register `ApplicationDefinition` (see model table) |
| Unregistered resource | DELETE | [ApplicationDefinitionOpsById.deleteById](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/ApplicationDefinition.tsp#L121) `[resourceGroup] Microsoft.Solutions/applicationDefinitions/{applicationDefinitionName}?disambiguation_dummy` | B2 | Register `ApplicationDefinition` (see model table) |
| Unregistered resource | GET | [ApplicationDefinitionListOperationGroup.listByResourceGroup](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/ApplicationDefinition.tsp#L130) `[resourceGroup] Microsoft.Solutions/applicationDefinitions` | B2 | Register `ApplicationDefinition` (see model table) |
| Unregistered resource | GET | [ApplicationDefinitionListOperationGroup.listBySubscription](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/ApplicationDefinition.tsp#L135) `[subscription] Microsoft.Solutions/applicationDefinitions` | B2 | Register `ApplicationDefinition` (see model table); then add `@armResourceList(ApplicationDefinition)` |
| Unregistered resource | GET | [JitRequestDefinitions.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/JitRequestDefinition.tsp#L51) `[resourceGroup] Microsoft.Solutions/jitRequests/{jitRequestName}` | B2 | Register `JitRequestDefinition` (see model table) |
| Unregistered resource | PUT | [JitRequestDefinitions.createOrUpdate](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/JitRequestDefinition.tsp#L61) `[resourceGroup] Microsoft.Solutions/jitRequests/{jitRequestName}` | B2 | Register `JitRequestDefinition` (see model table) |
| Unregistered resource | PATCH | [JitRequestDefinitions.update](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/JitRequestDefinition.tsp#L67) `[resourceGroup] Microsoft.Solutions/jitRequests/{jitRequestName}` | B2 | Register `JitRequestDefinition` (see model table); then add `@armResourceUpdate(JitRequestDefinition)` |
| Unregistered resource | DELETE | [JitRequestDefinitions.delete](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/JitRequestDefinition.tsp#L77) `[resourceGroup] Microsoft.Solutions/jitRequests/{jitRequestName}` | B2 | Register `JitRequestDefinition` (see model table) |
| Unregistered resource | GET | [JitRequestDefinitions.listByResourceGroup](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/JitRequestDefinition.tsp#L84) `[resourceGroup] Microsoft.Solutions/jitRequests` | B2 | Register `JitRequestDefinition` (see model table); then add `@armResourceList(JitRequestDefinition)` |
| Unregistered resource | GET | [JitRequestDefinitions.listBySubscription](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/JitRequestDefinition.tsp#L91) `[subscription] Microsoft.Solutions/jitRequests` | B2 | Register `JitRequestDefinition` (see model table); then add `@armResourceList(JitRequestDefinition)` |
| Needs review | GET | [ApplicationsOperationGroup.getById](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/routes.tsp#L35) `/{applicationId}` | A | Route has no `/providers/{namespace}` segment (ARM core or resource-ID-based route); mark `@providerOperation` |
| Needs review | PUT | [ApplicationsOperationGroup.createOrUpdateById](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/routes.tsp#L52) `/{applicationId}` | A | Route has no `/providers/{namespace}` segment (ARM core or resource-ID-based route); mark `@providerOperation` |
| Needs review | PATCH | [ApplicationsOperationGroup.updateById](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/routes.tsp#L84) `/{applicationId}` | A | Route has no `/providers/{namespace}` segment (ARM core or resource-ID-based route); mark `@providerOperation` |
| Needs review | DELETE | [ApplicationsOperationGroup.deleteById](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/solutions/resource-manager/Microsoft.Solutions/Solutions/routes.tsp#L115) `/{applicationId}` | A | Route has no `/providers/{namespace}` segment (ARM core or resource-ID-based route); mark `@providerOperation` |

**Open questions / uncertainty**

- Core/ID-based routes (e.g. `/{resourceId}`, `/subscriptions/{id}/tagNames`) cannot be modeled as RP resources; confirm `@providerOperation` (or a rule exemption) is the intended outcome.
- This spec registers **no** resources. Decide whether it owns any resource types (register them locally). For parents owned by another spec: same provider namespace → `Legacy.LegacyOperations`/`RoutedOperations` with the parent's path parameters; different provider namespace → `@armVirtualResource` stub.

### policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi

- Priority: **P2** · latest `2024-10-01` (added 2024-10-09) · 28 findings (Provider operation: 1, No operation decorator: 2, Needs review: 25) · registered resources: 8 · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| No operation decorator | POST | [RemediationsOperationGroup.listDeploymentsAtManagementGroup](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/routes.tsp#L21) `[extension] Microsoft.PolicyInsights/remediations/{remediationName}/listDeployments` | C | Add `@armResourceAction(PolicyRemediation)` |
| No operation decorator | POST | [RemediationsOperationGroup.cancelAtManagementGroup](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/routes.tsp#L56) `[extension] Microsoft.PolicyInsights/remediations/{remediationName}/cancel` | C | Add `@armResourceAction(PolicyRemediation)` |
| Provider operation | GET | [Operations.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/main.tsp#L60) `[tenant] Microsoft.PolicyInsights/operations` | A | Add `@providerOperation` |
| Needs review | POST | [PolicyEventsOperationGroup.listQueryResultsForManagementGroup](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/routes.tsp#L99) `[extension] Microsoft.PolicyInsights/policyEvents/{policyEventsResource}/queryResults` | D | No registered resource for `Microsoft.PolicyInsights/policyEvents`: register it (recipe B, with `@parentResource` as needed) and decorate this operation, or mark `@providerOperation` |
| Needs review | POST | [PolicyEventsOperationGroup.listQueryResultsForResource](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/routes.tsp#L359) `[extension] Microsoft.PolicyInsights/policyEvents/{policyEventsResource}/queryResults` | D | No registered resource for `Microsoft.PolicyInsights/policyEvents`: register it (recipe B, with `@parentResource` as needed) and decorate this operation, or mark `@providerOperation` |
| Needs review | POST | [PolicyEventsOperationGroup.listQueryResultsForPolicySetDefinition](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/routes.tsp#L453) `[extension] Microsoft.PolicyInsights/policyEvents/{policyEventsResource}/queryResults` | D | No registered resource for `Microsoft.PolicyInsights/policyEvents`: register it (recipe B, with `@parentResource` as needed) and decorate this operation, or mark `@providerOperation` |
| Needs review | POST | [PolicyEventsOperationGroup.listQueryResultsForPolicyDefinition](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/routes.tsp#L546) `[extension] Microsoft.PolicyInsights/policyEvents/{policyEventsResource}/queryResults` | D | No registered resource for `Microsoft.PolicyInsights/policyEvents`: register it (recipe B, with `@parentResource` as needed) and decorate this operation, or mark `@providerOperation` |
| Needs review | POST | [PolicyEventsOperationGroup.listQueryResultsForSubscriptionLevelPolicyAssignment](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/routes.tsp#L639) `[extension] Microsoft.PolicyInsights/policyEvents/{policyEventsResource}/queryResults` | D | No registered resource for `Microsoft.PolicyInsights/policyEvents`: register it (recipe B, with `@parentResource` as needed) and decorate this operation, or mark `@providerOperation` |
| Needs review | POST | [PolicyEventsOperationGroup.listQueryResultsForResourceGroupLevelPolicyAssignment](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/routes.tsp#L732) `[extension] Microsoft.PolicyInsights/policyEvents/{policyEventsResource}/queryResults` | D | No registered resource for `Microsoft.PolicyInsights/policyEvents`: register it (recipe B, with `@parentResource` as needed) and decorate this operation, or mark `@providerOperation` |
| Needs review | POST | [PolicyStatesOperationGroup.listQueryResultsForManagementGroup](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/routes.tsp#L859) `[extension] Microsoft.PolicyInsights/policyStates/{policyStatesResource}/queryResults` | D | No registered resource for `Microsoft.PolicyInsights/policyStates`: register it (recipe B, with `@parentResource` as needed) and decorate this operation, or mark `@providerOperation` |
| Needs review | POST | [PolicyStatesOperationGroup.summarizeForManagementGroup](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/routes.tsp#L950) `[extension] Microsoft.PolicyInsights/policyStates/{policyStatesSummaryResource}/summarize` | D | No registered resource for `Microsoft.PolicyInsights/policyStates`: register it (recipe B, with `@parentResource` as needed) and decorate this operation, or mark `@providerOperation` |
| Needs review | POST | [PolicyStatesOperationGroup.listQueryResultsForResource](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/routes.tsp#L1280) `[extension] Microsoft.PolicyInsights/policyStates/{policyStatesResource}/queryResults` | D | No registered resource for `Microsoft.PolicyInsights/policyStates`: register it (recipe B, with `@parentResource` as needed) and decorate this operation, or mark `@providerOperation` |
| Needs review | POST | [PolicyStatesOperationGroup.summarizeForResource](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/routes.tsp#L1373) `[extension] Microsoft.PolicyInsights/policyStates/{policyStatesSummaryResource}/summarize` | D | No registered resource for `Microsoft.PolicyInsights/policyStates`: register it (recipe B, with `@parentResource` as needed) and decorate this operation, or mark `@providerOperation` |
| Needs review | POST | [PolicyStatesOperationGroup.triggerSubscriptionEvaluation](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/routes.tsp#L1430) `[subscription] Microsoft.PolicyInsights/policyStates/latest/triggerEvaluation` | A | Likely `@providerOperation` |
| Needs review | POST | [PolicyStatesOperationGroup.triggerResourceGroupEvaluation](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/routes.tsp#L1454) `[resourceGroup] Microsoft.PolicyInsights/policyStates/latest/triggerEvaluation` | D | No registered resource for `Microsoft.PolicyInsights/policyStates`: register it (recipe B, with `@parentResource` as needed) and decorate this operation, or mark `@providerOperation` |
| Needs review | POST | [PolicyStatesOperationGroup.listQueryResultsForPolicySetDefinition](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/routes.tsp#L1485) `[extension] Microsoft.PolicyInsights/policyStates/{policyStatesResource}/queryResults` | D | No registered resource for `Microsoft.PolicyInsights/policyStates`: register it (recipe B, with `@parentResource` as needed) and decorate this operation, or mark `@providerOperation` |
| Needs review | POST | [PolicyStatesOperationGroup.summarizeForPolicySetDefinition](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/routes.tsp#L1578) `[extension] Microsoft.PolicyInsights/policyStates/{policyStatesSummaryResource}/summarize` | D | No registered resource for `Microsoft.PolicyInsights/policyStates`: register it (recipe B, with `@parentResource` as needed) and decorate this operation, or mark `@providerOperation` |
| Needs review | POST | [PolicyStatesOperationGroup.listQueryResultsForPolicyDefinition](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/routes.tsp#L1640) `[extension] Microsoft.PolicyInsights/policyStates/{policyStatesResource}/queryResults` | D | No registered resource for `Microsoft.PolicyInsights/policyStates`: register it (recipe B, with `@parentResource` as needed) and decorate this operation, or mark `@providerOperation` |
| Needs review | POST | [PolicyStatesOperationGroup.summarizeForPolicyDefinition](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/routes.tsp#L1733) `[extension] Microsoft.PolicyInsights/policyStates/{policyStatesSummaryResource}/summarize` | D | No registered resource for `Microsoft.PolicyInsights/policyStates`: register it (recipe B, with `@parentResource` as needed) and decorate this operation, or mark `@providerOperation` |
| Needs review | POST | [PolicyStatesOperationGroup.listQueryResultsForSubscriptionLevelPolicyAssignment](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/routes.tsp#L1795) `[extension] Microsoft.PolicyInsights/policyStates/{policyStatesResource}/queryResults` | D | No registered resource for `Microsoft.PolicyInsights/policyStates`: register it (recipe B, with `@parentResource` as needed) and decorate this operation, or mark `@providerOperation` |
| Needs review | POST | [PolicyStatesOperationGroup.summarizeForSubscriptionLevelPolicyAssignment](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/routes.tsp#L1888) `[extension] Microsoft.PolicyInsights/policyStates/{policyStatesSummaryResource}/summarize` | D | No registered resource for `Microsoft.PolicyInsights/policyStates`: register it (recipe B, with `@parentResource` as needed) and decorate this operation, or mark `@providerOperation` |
| Needs review | POST | [PolicyStatesOperationGroup.listQueryResultsForResourceGroupLevelPolicyAssignment](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/routes.tsp#L1950) `[extension] Microsoft.PolicyInsights/policyStates/{policyStatesResource}/queryResults` | D | No registered resource for `Microsoft.PolicyInsights/policyStates`: register it (recipe B, with `@parentResource` as needed) and decorate this operation, or mark `@providerOperation` |
| Needs review | POST | [PolicyStatesOperationGroup.summarizeForResourceGroupLevelPolicyAssignment](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/routes.tsp#L2049) `[extension] Microsoft.PolicyInsights/policyStates/{policyStatesSummaryResource}/summarize` | D | No registered resource for `Microsoft.PolicyInsights/policyStates`: register it (recipe B, with `@parentResource` as needed) and decorate this operation, or mark `@providerOperation` |
| Needs review | POST | [PolicyRestrictionsOperationGroup.checkAtManagementGroupScope](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/routes.tsp#L2165) `[extension] Microsoft.PolicyInsights/checkPolicyRestrictions` | A | RP-level action / name check with no owning resource instance; mark `@providerOperation` |
| Needs review | POST | [ComponentPolicyStatesOperationGroup.listQueryResultsForResource](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/routes.tsp#L2291) `[extension] Microsoft.PolicyInsights/componentPolicyStates/{componentPolicyStatesResource}/queryResults` | D | No registered resource for `Microsoft.PolicyInsights/componentPolicyStates`: register it (recipe B, with `@parentResource` as needed) and decorate this operation, or mark `@providerOperation` |
| Needs review | POST | [ComponentPolicyStatesOperationGroup.listQueryResultsForPolicyDefinition](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/routes.tsp#L2376) `[extension] Microsoft.PolicyInsights/componentPolicyStates/{componentPolicyStatesResource}/queryResults` | D | No registered resource for `Microsoft.PolicyInsights/componentPolicyStates`: register it (recipe B, with `@parentResource` as needed) and decorate this operation, or mark `@providerOperation` |
| Needs review | POST | [ComponentPolicyStatesOperationGroup.listQueryResultsForSubscriptionLevelPolicyAssignment](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/routes.tsp#L2463) `[extension] Microsoft.PolicyInsights/componentPolicyStates/{componentPolicyStatesResource}/queryResults` | D | No registered resource for `Microsoft.PolicyInsights/componentPolicyStates`: register it (recipe B, with `@parentResource` as needed) and decorate this operation, or mark `@providerOperation` |
| Needs review | POST | [ComponentPolicyStatesOperationGroup.listQueryResultsForResourceGroupLevelPolicyAssignment](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/routes.tsp#L2550) `[extension] Microsoft.PolicyInsights/componentPolicyStates/{componentPolicyStatesResource}/queryResults` | D | No registered resource for `Microsoft.PolicyInsights/componentPolicyStates`: register it (recipe B, with `@parentResource` as needed) and decorate this operation, or mark `@providerOperation` |

**Open questions / uncertainty**

- Is `Microsoft.PolicyInsights/policyEvents` a real resource type owned by this spec? Decide between registering it and `@providerOperation`.
- Is `Microsoft.PolicyInsights/policyStates` a real resource type owned by this spec? Decide between registering it and `@providerOperation`.
- Confirm this is a provider-level operation (no owning resource).
- Is `Microsoft.PolicyInsights/componentPolicyStates` a real resource type owned by this spec? Decide between registering it and `@providerOperation`.

### guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments

- Priority: **P2** · latest `2024-04-05` (added 2025-06-26) · 26 findings (Unregistered resource: 25, Needs review: 1) · registered resources: 0 (+1 after recipe B) · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Resource models to fix**

| Model | Current shape | Ops | Recipe | Suggested API-neutral fix |
|---|---|---|---|---|
| [`GuestConfigurationAssignment`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L18) | extends:ProxyResource | 25 | B2 | Register without changing the base: declare `model GuestConfigurationAssignment is <Template><Props> { ...existing body }` where the template `extends ProxyResource` and carries `@Azure.ResourceManager.Private.armResourceInternal(Props)` (`allOf` stays `ProxyResource`), or put `@Azure.ResourceManager.Private.armResourceInternal(Props)` directly on the model. |

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Unregistered resource | GET | [GuestConfigurationAssignments.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L101) `[extension] Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}` | B2 | Register `GuestConfigurationAssignment` (see model table) |
| Unregistered resource | PUT | [GuestConfigurationAssignments.createOrUpdate](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L110) `[extension] Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}` | B2 | Register `GuestConfigurationAssignment` (see model table) |
| Unregistered resource | DELETE | [GuestConfigurationAssignments.delete](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L118) `[extension] Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}` | B2 | Register `GuestConfigurationAssignment` (see model table) |
| Unregistered resource | GET | [GuestConfigurationAssignments.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L127) `[extension] Microsoft.GuestConfiguration/guestConfigurationAssignments` | B2 | Register `GuestConfigurationAssignment` (see model table) |
| Unregistered resource | GET | [GuestConfigurationAssignments.SubscriptionList](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L137) `[subscription] Microsoft.GuestConfiguration/guestConfigurationAssignments` | B2 | Register `GuestConfigurationAssignment` (see model table) |
| Unregistered resource | GET | [GuestConfigurationAssignments.guestConfigurationAssignmentReportsList](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L152) `[extension] Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}/reports` | B2 | Register `GuestConfigurationAssignment` (see model table) |
| Unregistered resource | GET | [GuestConfigurationAssignments.guestConfigurationAssignmentReportsGet](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L164) `[extension] Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}/reports/{reportId}` | B2 | Register `GuestConfigurationAssignment` (see model table) |
| Unregistered resource | GET | [GuestConfigurationHCRPAssignments.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L257) `[extension] Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}` | B2 | Register `GuestConfigurationAssignment` (see model table) |
| Unregistered resource | PUT | [GuestConfigurationHCRPAssignments.createOrUpdate](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L267) `[extension] Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}` | B2 | Register `GuestConfigurationAssignment` (see model table) |
| Unregistered resource | DELETE | [GuestConfigurationHCRPAssignments.delete](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L278) `[extension] Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}` | B2 | Register `GuestConfigurationAssignment` (see model table) |
| Unregistered resource | GET | [GuestConfigurationHCRPAssignments.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L289) `[extension] Microsoft.GuestConfiguration/guestConfigurationAssignments` | B2 | Register `GuestConfigurationAssignment` (see model table) |
| Unregistered resource | GET | [GuestConfigurationHCRPAssignments.guestConfigurationHCRPAssignmentReportsList](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L305) `[extension] Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}/reports` | B2 | Register `GuestConfigurationAssignment` (see model table) |
| Unregistered resource | GET | [GuestConfigurationHCRPAssignments.guestConfigurationHCRPAssignmentReportsGet](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L320) `[extension] Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}/reports/{reportId}` | B2 | Register `GuestConfigurationAssignment` (see model table) |
| Unregistered resource | GET | [GuestConfigurationAssignmentsVMSS.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L381) `[extension] Microsoft.GuestConfiguration/guestConfigurationAssignments/{name}` | B2 | Register `GuestConfigurationAssignment` (see model table) |
| Unregistered resource | PUT | [GuestConfigurationAssignmentsVMSS.createOrUpdate](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L398) `[extension] Microsoft.GuestConfiguration/guestConfigurationAssignments/{name}` | B2 | Register `GuestConfigurationAssignment` (see model table) |
| Unregistered resource | DELETE | [GuestConfigurationAssignmentsVMSS.delete](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L417) `[extension] Microsoft.GuestConfiguration/guestConfigurationAssignments/{name}` | B2 | Register `GuestConfigurationAssignment` (see model table) |
| Unregistered resource | GET | [GuestConfigurationAssignmentsVMSS.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L433) `[extension] Microsoft.GuestConfiguration/guestConfigurationAssignments` | B2 | Register `GuestConfigurationAssignment` (see model table) |
| Unregistered resource | GET | [GuestConfigurationAssignmentsVMSS.guestConfigurationAssignmentReportsVMSSList](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L455) `[extension] Microsoft.GuestConfiguration/guestConfigurationAssignments/{name}/reports` | B2 | Register `GuestConfigurationAssignment` (see model table) |
| Unregistered resource | GET | [GuestConfigurationAssignmentsVMSS.guestConfigurationAssignmentReportsVMSSGet](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L472) `[extension] Microsoft.GuestConfiguration/guestConfigurationAssignments/{name}/reports/{id}` | B2 | Register `GuestConfigurationAssignment` (see model table) |
| Unregistered resource | GET | [GuestConfigurationConnectedVMwarevSphereAssignments.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L561) `[extension] Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}` | B2 | Register `GuestConfigurationAssignment` (see model table) |
| Unregistered resource | PUT | [GuestConfigurationConnectedVMwarevSphereAssignments.createOrUpdate](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L569) `[extension] Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}` | B2 | Register `GuestConfigurationAssignment` (see model table) |
| Unregistered resource | DELETE | [GuestConfigurationConnectedVMwarevSphereAssignments.delete](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L577) `[extension] Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}` | B2 | Register `GuestConfigurationAssignment` (see model table) |
| Unregistered resource | GET | [GuestConfigurationConnectedVMwarevSphereAssignments.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L585) `[extension] Microsoft.GuestConfiguration/guestConfigurationAssignments` | B2 | Register `GuestConfigurationAssignment` (see model table) |
| Unregistered resource | GET | [GuestConfigurationConnectedVMwarevSphereAssignments.guestConfigurationConnectedVMwarevSphereAssignmentsReportsList](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L597) `[extension] Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}/reports` | B2 | Register `GuestConfigurationAssignment` (see model table) |
| Unregistered resource | GET | [GuestConfigurationConnectedVMwarevSphereAssignments.guestConfigurationConnectedVMwarevSphereAssignmentsReportsGet](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L610) `[extension] Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}/reports/{reportId}` | B2 | Register `GuestConfigurationAssignment` (see model table) |
| Needs review | GET | [GuestConfigurationAssignmentsOperationGroup.rGList](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/routes.tsp#L26) `[resourceGroup] Microsoft.GuestConfiguration/guestConfigurationAssignments` | D | No registered resource for `Microsoft.GuestConfiguration/guestConfigurationAssignments`: register it (recipe B, with `@parentResource` as needed) and decorate this operation, or mark `@providerOperation` |

**Open questions / uncertainty**

- `GuestConfigurationAssignment` has no `@key`/`@segment` name property; registration requires one. Adding `...ResourceNameParameter` may change the emitted `name` property - verify.
- Is `Microsoft.GuestConfiguration/guestConfigurationAssignments` a real resource type owned by this spec? Decide between registering it and `@providerOperation`.
- This spec registers **no** resources. Decide whether it owns any resource types (register them locally). For parents owned by another spec: same provider namespace → `Legacy.LegacyOperations`/`RoutedOperations` with the parent's path parameters; different provider namespace → `@armVirtualResource` stub.

### applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs

- Priority: **P2** · latest `2018-05-01-preview` (added 2020-05-07) · 20 findings (Needs review: 20) · registered resources: 0 · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Needs review | GET | [AnnotationsOperationGroup.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L24) `[resourceGroup] Microsoft.Insights/components/{resourceName}/Annotations` | B3l | Parent `Microsoft.Insights/components` is in this spec's own provider namespace but defined in another spec: register the child/action target locally and expose operations through `Azure.ResourceManager.Legacy.LegacyOperations<ParentParameters, ResourceTypeParameter>` (or `RoutedOperations` for static routes), passing the parent's path parameters so no parent model is needed here. |
| Needs review | PUT | [AnnotationsOperationGroup.create](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L53) `[resourceGroup] Microsoft.Insights/components/{resourceName}/Annotations` | B3l | Parent `Microsoft.Insights/components` is in this spec's own provider namespace but defined in another spec: register the child/action target locally and expose operations through `Azure.ResourceManager.Legacy.LegacyOperations<ParentParameters, ResourceTypeParameter>` (or `RoutedOperations` for static routes), passing the parent's path parameters so no parent model is needed here. |
| Needs review | DELETE | [AnnotationsOperationGroup.delete](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L80) `[resourceGroup] Microsoft.Insights/components/{resourceName}/Annotations/{annotationId}` | B3l | Parent `Microsoft.Insights/components` is in this spec's own provider namespace but defined in another spec: register the child/action target locally and expose operations through `Azure.ResourceManager.Legacy.LegacyOperations<ParentParameters, ResourceTypeParameter>` (or `RoutedOperations` for static routes), passing the parent's path parameters so no parent model is needed here. |
| Needs review | GET | [AnnotationsOperationGroup.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L103) `[resourceGroup] Microsoft.Insights/components/{resourceName}/Annotations/{annotationId}` | B3l | Parent `Microsoft.Insights/components` is in this spec's own provider namespace but defined in another spec: register the child/action target locally and expose operations through `Azure.ResourceManager.Legacy.LegacyOperations<ParentParameters, ResourceTypeParameter>` (or `RoutedOperations` for static routes), passing the parent's path parameters so no parent model is needed here. |
| Needs review | GET | [APIKeysOperationGroup.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L131) `[resourceGroup] Microsoft.Insights/components/{resourceName}/ApiKeys` | B3l | Parent `Microsoft.Insights/components` is in this spec's own provider namespace but defined in another spec: register the child/action target locally and expose operations through `Azure.ResourceManager.Legacy.LegacyOperations<ParentParameters, ResourceTypeParameter>` (or `RoutedOperations` for static routes), passing the parent's path parameters so no parent model is needed here. |
| Needs review | POST | [APIKeysOperationGroup.create](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L148) `[resourceGroup] Microsoft.Insights/components/{resourceName}/ApiKeys` | B3l | Parent `Microsoft.Insights/components` is in this spec's own provider namespace but defined in another spec: register the child/action target locally and expose operations through `Azure.ResourceManager.Legacy.LegacyOperations<ParentParameters, ResourceTypeParameter>` (or `RoutedOperations` for static routes), passing the parent's path parameters so no parent model is needed here. |
| Needs review | DELETE | [APIKeysOperationGroup.delete](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L169) `[resourceGroup] Microsoft.Insights/components/{resourceName}/APIKeys/{keyId}` | B3l | Parent `Microsoft.Insights/components` is in this spec's own provider namespace but defined in another spec: register the child/action target locally and expose operations through `Azure.ResourceManager.Legacy.LegacyOperations<ParentParameters, ResourceTypeParameter>` (or `RoutedOperations` for static routes), passing the parent's path parameters so no parent model is needed here. |
| Needs review | GET | [APIKeysOperationGroup.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L192) `[resourceGroup] Microsoft.Insights/components/{resourceName}/APIKeys/{keyId}` | B3l | Parent `Microsoft.Insights/components` is in this spec's own provider namespace but defined in another spec: register the child/action target locally and expose operations through `Azure.ResourceManager.Legacy.LegacyOperations<ParentParameters, ResourceTypeParameter>` (or `RoutedOperations` for static routes), passing the parent's path parameters so no parent model is needed here. |
| Needs review | DELETE | [ExportConfigurationsOperationGroup.delete](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L264) `[resourceGroup] Microsoft.Insights/components/{resourceName}/exportconfiguration/{exportId}` | B3l | Parent `Microsoft.Insights/components` is in this spec's own provider namespace but defined in another spec: register the child/action target locally and expose operations through `Azure.ResourceManager.Legacy.LegacyOperations<ParentParameters, ResourceTypeParameter>` (or `RoutedOperations` for static routes), passing the parent's path parameters so no parent model is needed here. |
| Needs review | GET | [ExportConfigurationsOperationGroup.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L287) `[resourceGroup] Microsoft.Insights/components/{resourceName}/exportconfiguration/{exportId}` | B3l | Parent `Microsoft.Insights/components` is in this spec's own provider namespace but defined in another spec: register the child/action target locally and expose operations through `Azure.ResourceManager.Legacy.LegacyOperations<ParentParameters, ResourceTypeParameter>` (or `RoutedOperations` for static routes), passing the parent's path parameters so no parent model is needed here. |
| Needs review | PUT | [ExportConfigurationsOperationGroup.update](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L310) `[resourceGroup] Microsoft.Insights/components/{resourceName}/exportconfiguration/{exportId}` | B3l | Parent `Microsoft.Insights/components` is in this spec's own provider namespace but defined in another spec: register the child/action target locally and expose operations through `Azure.ResourceManager.Legacy.LegacyOperations<ParentParameters, ResourceTypeParameter>` (or `RoutedOperations` for static routes), passing the parent's path parameters so no parent model is needed here. |
| Needs review | GET | [ProactiveDetectionConfigurationsOperationGroup.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L455) `[resourceGroup] Microsoft.Insights/components/{resourceName}/ProactiveDetectionConfigs` | B3l | Parent `Microsoft.Insights/components` is in this spec's own provider namespace but defined in another spec: register the child/action target locally and expose operations through `Azure.ResourceManager.Legacy.LegacyOperations<ParentParameters, ResourceTypeParameter>` (or `RoutedOperations` for static routes), passing the parent's path parameters so no parent model is needed here. |
| Needs review | GET | [ProactiveDetectionConfigurationsOperationGroup.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L477) `[resourceGroup] Microsoft.Insights/components/{resourceName}/ProactiveDetectionConfigs/{ConfigurationId}` | B3l | Parent `Microsoft.Insights/components` is in this spec's own provider namespace but defined in another spec: register the child/action target locally and expose operations through `Azure.ResourceManager.Legacy.LegacyOperations<ParentParameters, ResourceTypeParameter>` (or `RoutedOperations` for static routes), passing the parent's path parameters so no parent model is needed here. |
| Needs review | PUT | [ProactiveDetectionConfigurationsOperationGroup.update](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L503) `[resourceGroup] Microsoft.Insights/components/{resourceName}/ProactiveDetectionConfigs/{ConfigurationId}` | B3l | Parent `Microsoft.Insights/components` is in this spec's own provider namespace but defined in another spec: register the child/action target locally and expose operations through `Azure.ResourceManager.Legacy.LegacyOperations<ParentParameters, ResourceTypeParameter>` (or `RoutedOperations` for static routes), passing the parent's path parameters so no parent model is needed here. |
| Needs review | GET | [WorkItemConfigurationsOperationGroup.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L540) `[resourceGroup] Microsoft.Insights/components/{resourceName}/WorkItemConfigs` | B3l | Parent `Microsoft.Insights/components` is in this spec's own provider namespace but defined in another spec: register the child/action target locally and expose operations through `Azure.ResourceManager.Legacy.LegacyOperations<ParentParameters, ResourceTypeParameter>` (or `RoutedOperations` for static routes), passing the parent's path parameters so no parent model is needed here. |
| Needs review | POST | [WorkItemConfigurationsOperationGroup.create](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L557) `[resourceGroup] Microsoft.Insights/components/{resourceName}/WorkItemConfigs` | B3l | Parent `Microsoft.Insights/components` is in this spec's own provider namespace but defined in another spec: register the child/action target locally and expose operations through `Azure.ResourceManager.Legacy.LegacyOperations<ParentParameters, ResourceTypeParameter>` (or `RoutedOperations` for static routes), passing the parent's path parameters so no parent model is needed here. |
| Needs review | GET | [WorkItemConfigurationsOperationGroup.getDefault](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L578) `[resourceGroup] Microsoft.Insights/components/{resourceName}/DefaultWorkItemConfig` | B3l | Parent `Microsoft.Insights/components` is in this spec's own provider namespace but defined in another spec: register the child/action target locally and expose operations through `Azure.ResourceManager.Legacy.LegacyOperations<ParentParameters, ResourceTypeParameter>` (or `RoutedOperations` for static routes), passing the parent's path parameters so no parent model is needed here. |
| Needs review | DELETE | [WorkItemConfigurationsOperationGroup.delete](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L594) `[resourceGroup] Microsoft.Insights/components/{resourceName}/WorkItemConfigs/{workItemConfigId}` | B3l | Parent `Microsoft.Insights/components` is in this spec's own provider namespace but defined in another spec: register the child/action target locally and expose operations through `Azure.ResourceManager.Legacy.LegacyOperations<ParentParameters, ResourceTypeParameter>` (or `RoutedOperations` for static routes), passing the parent's path parameters so no parent model is needed here. |
| Needs review | GET | [WorkItemConfigurationsOperationGroup.getItem](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L617) `[resourceGroup] Microsoft.Insights/components/{resourceName}/WorkItemConfigs/{workItemConfigId}` | B3l | Parent `Microsoft.Insights/components` is in this spec's own provider namespace but defined in another spec: register the child/action target locally and expose operations through `Azure.ResourceManager.Legacy.LegacyOperations<ParentParameters, ResourceTypeParameter>` (or `RoutedOperations` for static routes), passing the parent's path parameters so no parent model is needed here. |
| Needs review | PATCH | [WorkItemConfigurationsOperationGroup.updateItem](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L641) `[resourceGroup] Microsoft.Insights/components/{resourceName}/WorkItemConfigs/{workItemConfigId}` | B3l | Parent `Microsoft.Insights/components` is in this spec's own provider namespace but defined in another spec: register the child/action target locally and expose operations through `Azure.ResourceManager.Legacy.LegacyOperations<ParentParameters, ResourceTypeParameter>` (or `RoutedOperations` for static routes), passing the parent's path parameters so no parent model is needed here. |

**Open questions / uncertainty**

- This spec registers **no** resources. Decide whether it owns any resource types (register them locally). For parents owned by another spec: same provider namespace → `Legacy.LegacyOperations`/`RoutedOperations` with the parent's path parameters; different provider namespace → `@armVirtualResource` stub.

### migrate/resource-manager/Microsoft.OffAzure/OffAzure

- Priority: **P2** · latest `2024-12-01-preview` (added 2025-10-15) · 9 findings (Unregistered resource: 9) · registered resources: 42 (+3 after recipe B) · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Resource models to fix**

| Model | Current shape | Ops | Recipe | Suggested API-neutral fix |
|---|---|---|---|---|
| [`ExportImportedMachinesJob`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/ExportImportedMachinesJob.tsp#L22) | extends:BaseResource,parentResource,nameParam | 2 | B2 | Register without changing the base: declare `model ExportImportedMachinesJob is <Template><Props> { ...existing body }` where the template `extends BaseResource` and carries `@Azure.ResourceManager.Private.armResourceInternal(Props)` (`allOf` stays `BaseResource`), or put `@Azure.ResourceManager.Private.armResourceInternal(Props)` directly on the model. |
| [`OperationStatus`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/models.tsp#L3904) | plain-model | 5 | E0 | `OperationStatus` is not a resource; the operation decorator/template likely references the wrong model. Point it at the real resource, or mark the operation `@providerOperation`. |
| [`ImportMachinesJob`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/ImportMachinesJob.tsp#L22) | extends:BaseResource,parentResource,nameParam | 2 | B2 | Register without changing the base: declare `model ImportMachinesJob is <Template><Props> { ...existing body }` where the template `extends BaseResource` and carries `@Azure.ResourceManager.Private.armResourceInternal(Props)` (`allOf` stays `BaseResource`), or put `@Azure.ResourceManager.Private.armResourceInternal(Props)` directly on the model. |

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Unregistered resource | GET | [ExportImportedMachinesJobs.getExportjob](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/ExportImportedMachinesJob.tsp#L61) `[resourceGroup] Microsoft.OffAzure/importSites/{siteName}/exportJobs/{jobName}` | B2 | Register `ExportImportedMachinesJob` (see model table) |
| Unregistered resource | GET | [ExportImportedMachinesJobs.listExportjobs](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/ExportImportedMachinesJob.tsp#L67) `[resourceGroup] Microsoft.OffAzure/importSites/{siteName}/exportJobs` | B2 | Register `ExportImportedMachinesJob` (see model table) |
| Unregistered resource | GET | [HypervSites.getHypervOperationsStatus](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/HypervSite.tsp#L250) `[resourceGroup] Microsoft.OffAzure/hypervSites/{siteName}/operationsStatus/{operationStatusName}` | A | Referenced model `OperationStatus` is not the resource; Async operation status/result endpoint; mark `@providerOperation` |
| Unregistered resource | GET | [ImportMachinesJobs.getImportjob](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/ImportMachinesJob.tsp#L61) `[resourceGroup] Microsoft.OffAzure/importSites/{siteName}/importJobs/{jobName}` | B2 | Register `ImportMachinesJob` (see model table) |
| Unregistered resource | GET | [ImportMachinesJobs.listImportjobs](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/ImportMachinesJob.tsp#L67) `[resourceGroup] Microsoft.OffAzure/importSites/{siteName}/importJobs` | B2 | Register `ImportMachinesJob` (see model table) |
| Unregistered resource | GET | [MasterSites.getVmwareOperationStatus](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/MasterSite.tsp#L123) `[resourceGroup] Microsoft.OffAzure/masterSites/{siteName}/operationsStatus/{operationStatusName}` | A | Referenced model `OperationStatus` is not the resource; Async operation status/result endpoint; mark `@providerOperation` |
| Unregistered resource | GET | [ServerSiteResources.getServerSiteOperationsStatus](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/ServerSiteResource.tsp#L267) `[resourceGroup] Microsoft.OffAzure/serverSites/{siteName}/operationsStatus/{operationStatusName}` | A | Referenced model `OperationStatus` is not the resource; Async operation status/result endpoint; mark `@providerOperation` |
| Unregistered resource | GET | [SqlSites.getSqlOperationStatus](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/SqlSite.tsp#L180) `[resourceGroup] Microsoft.OffAzure/masterSites/{siteName}/sqlSites/{sqlSiteName}/operationsStatus/{operationStatusName}` | A | Referenced model `OperationStatus` is not the resource; Async operation status/result endpoint; mark `@providerOperation` |
| Unregistered resource | GET | [VmwareSites.getVmwareOperationStatus](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/migrate/resource-manager/Microsoft.OffAzure/OffAzure/VmwareSite.tsp#L238) `[resourceGroup] Microsoft.OffAzure/vmwareSites/{siteName}/operationsStatus/{operationStatusName}` | A | Referenced model `OperationStatus` is not the resource; Async operation status/result endpoint; mark `@providerOperation` |

**Open questions / uncertainty**

- Which resource does the operation using `OperationStatus` belong to (if any)?

### monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi

- Priority: **P2** · latest `2021-10-01` (added 2024-05-31) · 9 findings (Unregistered resource: 9) · registered resources: 0 (+1 registered model not yet used by any operation) · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Resource models to fix**

| Model | Current shape | Ops | Recipe | Suggested API-neutral fix |
|---|---|---|---|---|
| [`NetworkSecurityPerimeterConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp#L16) | is:CommonTypes.NspConfigurationResource | 9 | B4 | Already registered: `CommonTypes.NspConfigurationResource` carries `@armResourceWithParameter`. It is absent from `resources.csv` only because no operation uses it; the operations pass `CommonTypes.NetworkSecurityPerimeterConfiguration` (unregistered) instead. No model change: pass `NetworkSecurityPerimeterConfiguration` as the resource type argument of the existing operation templates (see Operations). |

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Unregistered resource | GET | [NetworkSecurityPerimeterConfigurations.getNSP](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp#L56) `[resourceGroup] Microsoft.Insights/actionGroups/{actionGroupName}/networkSecurityPerimeterConfigurations/{networkSecurityPerimeterConfigurationName}` | B4 | `NetworkSecurityPerimeterConfiguration` is already registered; change the resource type argument of `NetworkSecurityPerimeterConfigurationOps.Read` from `CommonTypes.NetworkSecurityPerimeterConfiguration` to `NetworkSecurityPerimeterConfiguration` (keep the other template arguments) |
| Unregistered resource | GET | [NetworkSecurityPerimeterConfigurations.listNSP](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp#L62) `[resourceGroup] Microsoft.Insights/actionGroups/{actionGroupName}/networkSecurityPerimeterConfigurations` | B4 | `NetworkSecurityPerimeterConfiguration` is already registered; change the resource type argument of `NetworkSecurityPerimeterConfigurationOps.List` from `CommonTypes.NetworkSecurityPerimeterConfiguration` to `NetworkSecurityPerimeterConfiguration` (keep the other template arguments) |
| Unregistered resource | POST | [NetworkSecurityPerimeterConfigurations.reconcileNSP](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp#L72) `[resourceGroup] Microsoft.Insights/actionGroups/{actionGroupName}/networkSecurityPerimeterConfigurations/{networkSecurityPerimeterConfigurationName}/reconcile` | B4 | `NetworkSecurityPerimeterConfiguration` is already registered; change the resource type argument of `NetworkSecurityPerimeterConfigurationOps.ActionSync` from `CommonTypes.NetworkSecurityPerimeterConfiguration` to `NetworkSecurityPerimeterConfiguration` (keep the other template arguments) |
| Unregistered resource | GET | [DataCollectionEndpoints.getNSP](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp#L113) `[resourceGroup] Microsoft.Insights/dataCollectionEndpoints/{dataCollectionEndpointName}/networkSecurityPerimeterConfigurations/{networkSecurityPerimeterConfigurationName}` | B4 | `NetworkSecurityPerimeterConfiguration` is already registered; change the resource type argument of `DataCollectionEndpointOps.Read` from `CommonTypes.NetworkSecurityPerimeterConfiguration` to `NetworkSecurityPerimeterConfiguration` (keep the other template arguments) |
| Unregistered resource | GET | [DataCollectionEndpoints.listNSP](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp#L121) `[resourceGroup] Microsoft.Insights/dataCollectionEndpoints/{dataCollectionEndpointName}/networkSecurityPerimeterConfigurations` | B4 | `NetworkSecurityPerimeterConfiguration` is already registered; change the resource type argument of `DataCollectionEndpointOps.List` from `CommonTypes.NetworkSecurityPerimeterConfiguration` to `NetworkSecurityPerimeterConfiguration` (keep the other template arguments) |
| Unregistered resource | POST | [DataCollectionEndpoints.reconcileNSP](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp#L133) `[resourceGroup] Microsoft.Insights/dataCollectionEndpoints/{dataCollectionEndpointName}/networkSecurityPerimeterConfigurations/{networkSecurityPerimeterConfigurationName}/reconcile` | B4 | `NetworkSecurityPerimeterConfiguration` is already registered; change the resource type argument of `DataCollectionEndpointOps.ActionSync` from `CommonTypes.NetworkSecurityPerimeterConfiguration` to `NetworkSecurityPerimeterConfiguration` (keep the other template arguments) |
| Unregistered resource | GET | [ScheduledQueryRule.getNSP](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp#L173) `[resourceGroup] Microsoft.Insights/scheduledQueryRules/{ruleName}/networkSecurityPerimeterConfigurations/{networkSecurityPerimeterConfigurationName}` | B4 | `NetworkSecurityPerimeterConfiguration` is already registered; change the resource type argument of `ScheduledQueryRuleOps.Read` from `CommonTypes.NetworkSecurityPerimeterConfiguration` to `NetworkSecurityPerimeterConfiguration` (keep the other template arguments) |
| Unregistered resource | GET | [ScheduledQueryRule.listNSP](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp#L180) `[resourceGroup] Microsoft.Insights/scheduledQueryRules/{ruleName}/networkSecurityPerimeterConfigurations` | B4 | `NetworkSecurityPerimeterConfiguration` is already registered; change the resource type argument of `ScheduledQueryRuleOps.List` from `CommonTypes.NetworkSecurityPerimeterConfiguration` to `NetworkSecurityPerimeterConfiguration` (keep the other template arguments) |
| Unregistered resource | POST | [ScheduledQueryRule.reconcileNSP](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp#L191) `[resourceGroup] Microsoft.Insights/scheduledQueryRules/{ruleName}/networkSecurityPerimeterConfigurations/{networkSecurityPerimeterConfigurationName}/reconcile` | B4 | `NetworkSecurityPerimeterConfiguration` is already registered; change the resource type argument of `ScheduledQueryRuleOps.ActionSync` from `CommonTypes.NetworkSecurityPerimeterConfiguration` to `NetworkSecurityPerimeterConfiguration` (keep the other template arguments) |

**Open questions / uncertainty**

- Pointing the NSP operations at local `NetworkSecurityPerimeterConfiguration` instead of `CommonTypes.NetworkSecurityPerimeterConfiguration` may change response `$ref`s from common-types to a local definition; verify the OpenAPI diff, and decide whether that change is acceptable if it is not neutral.

### apicenter/resource-manager/Microsoft.ApiCenter/ApiCenter

- Priority: **P2** · latest `2024-06-01-preview` (added 2024-11-11) · 8 findings (No operation decorator: 8) · registered resources: 10 · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/apicenter/resource-manager/Microsoft.ApiCenter/ApiCenter/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| No operation decorator | HEAD | [Apis.head](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/apicenter/resource-manager/Microsoft.ApiCenter/ApiCenter/Api.tsp#L31) `[resourceGroup] Microsoft.ApiCenter/services/{serviceName}/workspaces/{workspaceName}/apis/{apiName}` | C | Add `@armResourceRead(Api)`? (HEAD existence check on `Api`) |
| No operation decorator | HEAD | [ApiDefinitions.head](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/apicenter/resource-manager/Microsoft.ApiCenter/ApiCenter/ApiDefinition.tsp#L31) `[resourceGroup] Microsoft.ApiCenter/services/{serviceName}/workspaces/{workspaceName}/apis/{apiName}/versions/{versionName}/definitions/{definitionName}` | C | Add `@armResourceRead(ApiDefinition)`? (HEAD existence check on `ApiDefinition`) |
| No operation decorator | HEAD | [ApiSources.head](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/apicenter/resource-manager/Microsoft.ApiCenter/ApiCenter/ApiSource.tsp#L35) `[resourceGroup] Microsoft.ApiCenter/services/{serviceName}/workspaces/{workspaceName}/apiSources/{apiSourceName}` | C | Add `@armResourceRead(ApiSource)`? (HEAD existence check on `ApiSource`) |
| No operation decorator | HEAD | [ApiVersions.head](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/apicenter/resource-manager/Microsoft.ApiCenter/ApiCenter/ApiVersion.tsp#L31) `[resourceGroup] Microsoft.ApiCenter/services/{serviceName}/workspaces/{workspaceName}/apis/{apiName}/versions/{versionName}` | C | Add `@armResourceRead(ApiVersion)`? (HEAD existence check on `ApiVersion`) |
| No operation decorator | HEAD | [Deployments.head](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/apicenter/resource-manager/Microsoft.ApiCenter/ApiCenter/Deployment.tsp#L31) `[resourceGroup] Microsoft.ApiCenter/services/{serviceName}/workspaces/{workspaceName}/apis/{apiName}/deployments/{deploymentName}` | C | Add `@armResourceRead(Deployment)`? (HEAD existence check on `Deployment`) |
| No operation decorator | HEAD | [Environments.head](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/apicenter/resource-manager/Microsoft.ApiCenter/ApiCenter/Environment.tsp#L31) `[resourceGroup] Microsoft.ApiCenter/services/{serviceName}/workspaces/{workspaceName}/environments/{environmentName}` | C | Add `@armResourceRead(Environment)`? (HEAD existence check on `Environment`) |
| No operation decorator | HEAD | [MetadataSchemas.head](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/apicenter/resource-manager/Microsoft.ApiCenter/ApiCenter/MetadataSchema.tsp#L31) `[resourceGroup] Microsoft.ApiCenter/services/{serviceName}/metadataSchemas/{metadataSchemaName}` | C | Add `@armResourceRead(MetadataSchema)`? (HEAD existence check on `MetadataSchema`) |
| No operation decorator | HEAD | [Workspaces.head](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/apicenter/resource-manager/Microsoft.ApiCenter/ApiCenter/Workspace.tsp#L31) `[resourceGroup] Microsoft.ApiCenter/services/{serviceName}/workspaces/{workspaceName}` | C | Add `@armResourceRead(Workspace)`? (HEAD existence check on `Workspace`) |

**Open questions / uncertainty**

- No dedicated HEAD lifecycle decorator; confirm `@armResourceRead` vs `@armResourceAction`.

### healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis

- Priority: **P2** · latest `2025-04-01-preview` (added 2025-06-18) · 8 findings (No operation decorator: 6, Provider operation: 2) · registered resources: 10 · Mechanical
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| No operation decorator | PATCH | [DicomServiceOperationGroup.update](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/DicomService.tsp#L94) `[resourceGroup] Microsoft.HealthcareApis/workspaces/{workspaceName}/dicomservices/{dicomServiceName}` | C | Add `@armResourceUpdate(DicomService)` |
| No operation decorator | DELETE | [DicomServiceOperationGroup.delete](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/DicomService.tsp#L133) `[resourceGroup] Microsoft.HealthcareApis/workspaces/{workspaceName}/dicomservices/{dicomServiceName}` | C | Add `@armResourceDelete(DicomService)` |
| No operation decorator | PATCH | [FhirServiceOperationGroup.update](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/FhirService.tsp#L100) `[resourceGroup] Microsoft.HealthcareApis/workspaces/{workspaceName}/fhirservices/{fhirServiceName}` | C | Add `@armResourceUpdate(FhirService)` |
| No operation decorator | DELETE | [FhirServiceOperationGroup.delete](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/FhirService.tsp#L139) `[resourceGroup] Microsoft.HealthcareApis/workspaces/{workspaceName}/fhirservices/{fhirServiceName}` | C | Add `@armResourceDelete(FhirService)` |
| No operation decorator | PATCH | [IotConnectorOperationGroup.update](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/IotConnector.tsp#L103) `[resourceGroup] Microsoft.HealthcareApis/workspaces/{workspaceName}/iotconnectors/{iotConnectorName}` | C | Add `@armResourceUpdate(IotConnector)` |
| No operation decorator | DELETE | [IotConnectorOperationGroup.delete](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/IotConnector.tsp#L142) `[resourceGroup] Microsoft.HealthcareApis/workspaces/{workspaceName}/iotconnectors/{iotConnectorName}` | C | Add `@armResourceDelete(IotConnector)` |
| Provider operation | GET | [Operations.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/main.tsp#L67) `[tenant] Microsoft.HealthcareApis/operations` | A | Add `@providerOperation` |
| Provider operation | GET | [OperationResultsOperationGroup.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/routes.tsp#L39) `[subscription] Microsoft.HealthcareApis/locations/{locationName}/operationresults/{operationResultId}` | A | Add `@providerOperation` |

### applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WebTestsApi

- Priority: **P2** · latest `2022-06-15` (added 2022-07-04) · 7 findings (Needs review: 1, Unregistered resource: 6) · registered resources: 0 (+1 after recipe B) · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WebTestsApi/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Resource models to fix**

| Model | Current shape | Ops | Recipe | Suggested API-neutral fix |
|---|---|---|---|---|
| [`WebTest`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WebTestsApi/WebTest.tsp#L22) | extends:WebtestsResource | 6 | B2 | Register without changing the base: declare `model WebTest is <Template><Props> { ...existing body }` where the template `extends WebtestsResource` and carries `@Azure.ResourceManager.Private.armResourceInternal(Props)` (`allOf` stays `WebtestsResource`), or put `@Azure.ResourceManager.Private.armResourceInternal(Props)` directly on the model. |

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Unregistered resource | GET | [WebTests.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WebTestsApi/WebTest.tsp#L46) `[resourceGroup] Microsoft.Insights/webtests/{webTestName}` | B2 | Register `WebTest` (see model table) |
| Unregistered resource | PUT | [WebTests.createOrUpdate](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WebTestsApi/WebTest.tsp#L52) `[resourceGroup] Microsoft.Insights/webtests/{webTestName}` | B2 | Register `WebTest` (see model table) |
| Unregistered resource | PATCH | [WebTests.updateTags](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WebTestsApi/WebTest.tsp#L62) `[resourceGroup] Microsoft.Insights/webtests/{webTestName}` | B2 | Register `WebTest` (see model table); then add `@armResourceUpdate(WebTest)` |
| Unregistered resource | DELETE | [WebTests.delete](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WebTestsApi/WebTest.tsp#L71) `[resourceGroup] Microsoft.Insights/webtests/{webTestName}` | B2 | Register `WebTest` (see model table) |
| Unregistered resource | GET | [WebTests.listByResourceGroup](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WebTestsApi/WebTest.tsp#L76) `[resourceGroup] Microsoft.Insights/webtests` | B2 | Register `WebTest` (see model table) |
| Unregistered resource | GET | [WebTests.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WebTestsApi/WebTest.tsp#L85) `[subscription] Microsoft.Insights/webtests` | B2 | Register `WebTest` (see model table); then add `@armResourceList(WebTest)` |
| Needs review | GET | [WebTestsOperationGroup.listByComponent](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/WebTestsApi/routes.tsp#L27) `[resourceGroup] Microsoft.Insights/components/{componentName}/webtests` | D | No registered resource for `Microsoft.Insights/components`: register it (recipe B, with `@parentResource` as needed) and decorate this operation, or mark `@providerOperation` |

**Open questions / uncertainty**

- Is `Microsoft.Insights/components` a real resource type owned by this spec? Decide between registering it and `@providerOperation`.
- This spec registers **no** resources. Decide whether it owns any resource types (register them locally). For parents owned by another spec: same provider namespace → `Legacy.LegacyOperations`/`RoutedOperations` with the parent's path parameters; different provider namespace → `@armVirtualResource` stub.

### appcomplianceautomation/resource-manager/Microsoft.AppComplianceAutomation/AppComplianceAutomation

- Priority: **P2** · latest `2024-06-27` (added 2024-06-03) · 6 findings (Unregistered resource: 6) · registered resources: 5 · Mechanical
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/appcomplianceautomation/resource-manager/Microsoft.AppComplianceAutomation/AppComplianceAutomation/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Resource models to fix**

| Model | Current shape | Ops | Recipe | Suggested API-neutral fix |
|---|---|---|---|---|
| `ProxyResource` | not-found | 6 | E0 | `ProxyResource` (library/common type) is not a resource; the operation references the wrong model. Point it at the real resource, or mark the operation `@providerOperation`. |

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Unregistered resource | POST | [ProviderActions.checkNameAvailability](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/appcomplianceautomation/resource-manager/Microsoft.AppComplianceAutomation/AppComplianceAutomation/routes.tsp#L50) `[tenant] Microsoft.AppComplianceAutomation/checkNameAvailability` | A | Referenced model `ProxyResource` is not the resource; RP-level action / name check with no owning resource instance; mark `@providerOperation` |
| Unregistered resource | POST | [ProviderActions.getCollectionCount](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/appcomplianceautomation/resource-manager/Microsoft.AppComplianceAutomation/AppComplianceAutomation/routes.tsp#L56) `[tenant] Microsoft.AppComplianceAutomation/getCollectionCount` | A | Referenced model `ProxyResource` is not the resource; RP-level action / name check with no owning resource instance; mark `@providerOperation` |
| Unregistered resource | POST | [ProviderActions.getOverviewStatus](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/appcomplianceautomation/resource-manager/Microsoft.AppComplianceAutomation/AppComplianceAutomation/routes.tsp#L62) `[tenant] Microsoft.AppComplianceAutomation/getOverviewStatus` | A | Referenced model `ProxyResource` is not the resource; RP-level action / name check with no owning resource instance; mark `@providerOperation` |
| Unregistered resource | POST | [ProviderActions.onboard](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/appcomplianceautomation/resource-manager/Microsoft.AppComplianceAutomation/AppComplianceAutomation/routes.tsp#L68) `[tenant] Microsoft.AppComplianceAutomation/onboard` | A | Referenced model `ProxyResource` is not the resource; RP-level action / name check with no owning resource instance; mark `@providerOperation` |
| Unregistered resource | POST | [ProviderActions.triggerEvaluation](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/appcomplianceautomation/resource-manager/Microsoft.AppComplianceAutomation/AppComplianceAutomation/routes.tsp#L71) `[tenant] Microsoft.AppComplianceAutomation/triggerEvaluation` | A | Referenced model `ProxyResource` is not the resource; RP-level action / name check with no owning resource instance; mark `@providerOperation` |
| Unregistered resource | POST | [ProviderActions.listInUseStorageAccounts](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/appcomplianceautomation/resource-manager/Microsoft.AppComplianceAutomation/AppComplianceAutomation/routes.tsp#L77) `[tenant] Microsoft.AppComplianceAutomation/listInUseStorageAccounts` | A | Referenced model `ProxyResource` is not the resource; RP-level action / name check with no owning resource instance; mark `@providerOperation` |

### applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/AnalyticsItems

- Priority: **P2** · latest `2015-05-01` (added 2018-12-05) · 4 findings (Needs review: 4) · registered resources: 0 · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/AnalyticsItems/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Needs review | GET | [AnalyticsItemsOperationGroup.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/AnalyticsItems/routes.tsp#L20) `[resourceGroup] microsoft.insights/components/{resourceName}/{scopePath}` | B3l | Parent `microsoft.insights/components` is in this spec's own provider namespace but defined in another spec: register the child/action target locally and expose operations through `Azure.ResourceManager.Legacy.LegacyOperations<ParentParameters, ResourceTypeParameter>` (or `RoutedOperations` for static routes), passing the parent's path parameters so no parent model is needed here. |
| Needs review | GET | [AnalyticsItemsOperationGroup.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/AnalyticsItems/routes.tsp#L61) `[resourceGroup] microsoft.insights/components/{resourceName}/{scopePath}/item` | B3l | Parent `microsoft.insights/components` is in this spec's own provider namespace but defined in another spec: register the child/action target locally and expose operations through `Azure.ResourceManager.Legacy.LegacyOperations<ParentParameters, ResourceTypeParameter>` (or `RoutedOperations` for static routes), passing the parent's path parameters so no parent model is needed here. |
| Needs review | PUT | [AnalyticsItemsOperationGroup.put](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/AnalyticsItems/routes.tsp#L95) `[resourceGroup] microsoft.insights/components/{resourceName}/{scopePath}/item` | B3l | Parent `microsoft.insights/components` is in this spec's own provider namespace but defined in another spec: register the child/action target locally and expose operations through `Azure.ResourceManager.Legacy.LegacyOperations<ParentParameters, ResourceTypeParameter>` (or `RoutedOperations` for static routes), passing the parent's path parameters so no parent model is needed here. |
| Needs review | DELETE | [AnalyticsItemsOperationGroup.delete](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/AnalyticsItems/routes.tsp#L129) `[resourceGroup] microsoft.insights/components/{resourceName}/{scopePath}/item` | B3l | Parent `microsoft.insights/components` is in this spec's own provider namespace but defined in another spec: register the child/action target locally and expose operations through `Azure.ResourceManager.Legacy.LegacyOperations<ParentParameters, ResourceTypeParameter>` (or `RoutedOperations` for static routes), passing the parent's path parameters so no parent model is needed here. |

**Open questions / uncertainty**

- This spec registers **no** resources. Decide whether it owns any resource types (register them locally). For parents owned by another spec: same provider namespace → `Legacy.LegacyOperations`/`RoutedOperations` with the parent's path parameters; different provider namespace → `@armVirtualResource` stub.

### applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Favorites

- Priority: **P2** · latest `2015-05-01` (added 2018-03-15) · 4 findings (Needs review: 4) · registered resources: 0 · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Favorites/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Needs review | GET | [FavoritesOperationGroup.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Favorites/routes.tsp#L68) `[resourceGroup] Microsoft.Insights/components/{resourceName}/favorites/{favoriteId}` | B3l | Parent `Microsoft.Insights/components` is in this spec's own provider namespace but defined in another spec: register the child/action target locally and expose operations through `Azure.ResourceManager.Legacy.LegacyOperations<ParentParameters, ResourceTypeParameter>` (or `RoutedOperations` for static routes), passing the parent's path parameters so no parent model is needed here. |
| Needs review | PUT | [FavoritesOperationGroup.add](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Favorites/routes.tsp#L91) `[resourceGroup] Microsoft.Insights/components/{resourceName}/favorites/{favoriteId}` | B3l | Parent `Microsoft.Insights/components` is in this spec's own provider namespace but defined in another spec: register the child/action target locally and expose operations through `Azure.ResourceManager.Legacy.LegacyOperations<ParentParameters, ResourceTypeParameter>` (or `RoutedOperations` for static routes), passing the parent's path parameters so no parent model is needed here. |
| Needs review | PATCH | [FavoritesOperationGroup.update](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Favorites/routes.tsp#L121) `[resourceGroup] Microsoft.Insights/components/{resourceName}/favorites/{favoriteId}` | B3l | Parent `Microsoft.Insights/components` is in this spec's own provider namespace but defined in another spec: register the child/action target locally and expose operations through `Azure.ResourceManager.Legacy.LegacyOperations<ParentParameters, ResourceTypeParameter>` (or `RoutedOperations` for static routes), passing the parent's path parameters so no parent model is needed here. |
| Needs review | DELETE | [FavoritesOperationGroup.delete](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Favorites/routes.tsp#L150) `[resourceGroup] Microsoft.Insights/components/{resourceName}/favorites/{favoriteId}` | B3l | Parent `Microsoft.Insights/components` is in this spec's own provider namespace but defined in another spec: register the child/action target locally and expose operations through `Azure.ResourceManager.Legacy.LegacyOperations<ParentParameters, ResourceTypeParameter>` (or `RoutedOperations` for static routes), passing the parent's path parameters so no parent model is needed here. |

**Open questions / uncertainty**

- This spec registers **no** resources. Decide whether it owns any resource types (register them locally). For parents owned by another spec: same provider namespace → `Legacy.LegacyOperations`/`RoutedOperations` with the parent's path parameters; different provider namespace → `@armVirtualResource` stub.

### billing/resource-manager/Microsoft.Billing/Billing

- Priority: **P2** · latest `2024-08-01-preview` (added 2025-01-16) · 4 findings (Needs review: 3, Provider operation: 1) · registered resources: 46 · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/billing/resource-manager/Microsoft.Billing/Billing/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Provider operation | GET | [Operations.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/billing/resource-manager/Microsoft.Billing/Billing/main.tsp#L94) `[tenant] Microsoft.Billing/operations` | A | Add `@providerOperation` |
| Needs review | GET | [AvailableBalances.getByBillingAccount](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/billing/resource-manager/Microsoft.Billing/Billing/AvailableBalance.tsp#L55) `[tenant] Microsoft.Billing/billingAccounts/{billingAccountName}/availableBalance/default` | D | Child of `BillingAccount` (+2 segments): register the intermediate child resource with `@parentResource(BillingAccount)`, then decorate |
| Needs review | GET | [AvailableBalanceOperationGroup.getByBillingProfile](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/billing/resource-manager/Microsoft.Billing/Billing/AvailableBalance.tsp#L77) `[tenant] Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/availableBalance/default` | D | Child of `BillingProfile` (+2 segments): register the intermediate child resource with `@parentResource(BillingProfile)`, then decorate |
| Needs review | POST | [InvoicesOperationGroup.downloadDocumentsByBillingSubscription](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/billing/resource-manager/Microsoft.Billing/Billing/routes.tsp#L46) `[tenant] Microsoft.Billing/billingAccounts/default/billingSubscriptions/{subscriptionId}/downloadDocuments` | A | Likely `@providerOperation` |

**Open questions / uncertainty**

- Unregistered child type under `BillingAccount` (`/availablebalance/default`); confirm whether it should be a registered resource.
- Unregistered child type under `BillingProfile` (`/availablebalance/default`); confirm whether it should be a registered resource.
- Confirm this is a provider-level operation (no owning resource).

### databox/resource-manager/Microsoft.DataBox/DataBox

- Priority: **P2** · latest `2025-07-01` (added 2025-07-21) · 4 findings (Provider operation: 1, Needs review: 3) · registered resources: 1 · Mechanical
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/databox/resource-manager/Microsoft.DataBox/DataBox/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Provider operation | GET | [Operations.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/databox/resource-manager/Microsoft.DataBox/DataBox/main.tsp#L54) `[tenant] Microsoft.DataBox/operations` | A | Add `@providerOperation` |
| Needs review | POST | [ServiceOperationGroup.listAvailableSkusByResourceGroup](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/databox/resource-manager/Microsoft.DataBox/DataBox/routes.tsp#L62) `[resourceGroup] Microsoft.DataBox/locations/{location}/availableSkus` | A | Location-scoped operation; mark `@providerOperation` unless a location-based resource is modeled (`@locationResource`) |
| Needs review | POST | [ServiceOperationGroup.regionConfigurationByResourceGroup](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/databox/resource-manager/Microsoft.DataBox/DataBox/routes.tsp#L80) `[resourceGroup] Microsoft.DataBox/locations/{location}/regionConfiguration` | A | Location-scoped operation; mark `@providerOperation` unless a location-based resource is modeled (`@locationResource`) |
| Needs review | POST | [ServiceOperationGroup.validateInputsByResourceGroup](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/databox/resource-manager/Microsoft.DataBox/DataBox/routes.tsp#L98) `[resourceGroup] Microsoft.DataBox/locations/{location}/validateInputs` | A | Location-scoped operation; mark `@providerOperation` unless a location-based resource is modeled (`@locationResource`) |

### resources/resource-manager/Microsoft.Resources/subscriptions

- Priority: **P2** · latest `2022-12-01` (added 2023-04-18) · 4 findings (Needs review: 4) · registered resources: 0 · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/resources/resource-manager/Microsoft.Resources/subscriptions/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Needs review | GET | [Subscriptions.listLocations](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/subscriptions/routes.tsp#L25) `/subscriptions/{subscriptionId}/locations` | A | Route has no `/providers/{namespace}` segment (ARM core or resource-ID-based route); mark `@providerOperation` |
| Needs review | GET | [Subscriptions.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/subscriptions/routes.tsp#L45) `/subscriptions/{subscriptionId}` | A | Route has no `/providers/{namespace}` segment (ARM core or resource-ID-based route); mark `@providerOperation` |
| Needs review | GET | [Subscriptions.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/subscriptions/routes.tsp#L55) `/subscriptions` | A | Route has no `/providers/{namespace}` segment (ARM core or resource-ID-based route); mark `@providerOperation` |
| Needs review | GET | [Tenants.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/subscriptions/routes.tsp#L80) `/tenants` | A | Route has no `/providers/{namespace}` segment (ARM core or resource-ID-based route); mark `@providerOperation` |

**Open questions / uncertainty**

- Core/ID-based routes (e.g. `/{resourceId}`, `/subscriptions/{id}/tagNames`) cannot be modeled as RP resources; confirm `@providerOperation` (or a rule exemption) is the intended outcome.
- This spec registers **no** resources. Decide whether it owns any resource types (register them locally). For parents owned by another spec: same provider namespace → `Legacy.LegacyOperations`/`RoutedOperations` with the parent's path parameters; different provider namespace → `@armVirtualResource` stub.

### workloads/resource-manager/Microsoft.Workloads/SAPVirtualInstance

- Priority: **P2** · latest `2024-09-01` (added 2024-08-27) · 4 findings (Unregistered resource: 4) · registered resources: 4 · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/workloads/resource-manager/Microsoft.Workloads/SAPVirtualInstance/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Resource models to fix**

| Model | Current shape | Ops | Recipe | Suggested API-neutral fix |
|---|---|---|---|---|
| `SubscriptionLocationResource` | not-found | 4 | Q | Locate declaration (common-types, `Azure.ResourceManager` library, or another spec) before choosing a recipe. |

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Unregistered resource | POST | [SAPVirtualInstances.getSizingRecommendations](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/workloads/resource-manager/Microsoft.Workloads/SAPVirtualInstance/SAPVirtualInstance.tsp#L80) `[subscription] Microsoft.Workloads/locations/{location}/sapVirtualInstanceMetadata/default/getSizingRecommendations` | Q | Register `SubscriptionLocationResource` (see model table) |
| Unregistered resource | POST | [SAPVirtualInstances.getSapSupportedSku](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/workloads/resource-manager/Microsoft.Workloads/SAPVirtualInstance/SAPVirtualInstance.tsp#L98) `[subscription] Microsoft.Workloads/locations/{location}/sapVirtualInstanceMetadata/default/getSapSupportedSku` | Q | Register `SubscriptionLocationResource` (see model table) |
| Unregistered resource | POST | [SAPVirtualInstances.getDiskConfigurations](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/workloads/resource-manager/Microsoft.Workloads/SAPVirtualInstance/SAPVirtualInstance.tsp#L116) `[subscription] Microsoft.Workloads/locations/{location}/sapVirtualInstanceMetadata/default/getDiskConfigurations` | Q | Register `SubscriptionLocationResource` (see model table) |
| Unregistered resource | POST | [SAPVirtualInstances.getAvailabilityZoneDetails](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/workloads/resource-manager/Microsoft.Workloads/SAPVirtualInstance/SAPVirtualInstance.tsp#L134) `[subscription] Microsoft.Workloads/locations/{location}/sapVirtualInstanceMetadata/default/getAvailabilityZoneDetails` | Q | Register `SubscriptionLocationResource` (see model table) |

**Open questions / uncertainty**

- Where is `SubscriptionLocationResource` declared? If it lives outside this spec, define a local registered model (B2/B4); for a parent owned by another spec use B3l (same provider namespace) or B3v (different namespace).

### authorization/resource-manager/Microsoft.Authorization/Authorization/ProviderOperations

- Priority: **P2** · latest `2022-04-01` (added 2022-07-27) · 2 findings (Unregistered resource: 2) · registered resources: 0 (+1 after recipe B) · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/ProviderOperations/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Resource models to fix**

| Model | Current shape | Ops | Recipe | Suggested API-neutral fix |
|---|---|---|---|---|
| [`ProviderOperationsMetadata`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/ProviderOperations/ProviderOperationsMetadata.tsp#L23) | extends:SettableResource,scopeDecorator | 2 | B2w | Register without changing the base: declare `model ProviderOperationsMetadata is <Template><Props> { ...existing body }` where the template `extends SettableResource` and carries `@Azure.ResourceManager.Private.armResourceWithParameter(Props, "<segment>", "<keyName>")` (does not seal `name` to read-only) (`allOf` stays `SettableResource`), or put `@Azure.ResourceManager.Private.armResourceWithParameter(Props, "<segment>", "<keyName>")` (does not seal `name` to read-only) directly on the model. |

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Unregistered resource | GET | [ProviderOperationsMetadataOperationGroup.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/ProviderOperations/ProviderOperationsMetadata.tsp#L58) `[tenant] Microsoft.Authorization/providerOperations/{resourceProviderNamespace}` | B2w | Register `ProviderOperationsMetadata` (see model table) |
| Unregistered resource | GET | [ProviderOperationsMetadataOperationGroup.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/ProviderOperations/ProviderOperationsMetadata.tsp#L68) `[tenant] Microsoft.Authorization/providerOperations` | B2w | Register `ProviderOperationsMetadata` (see model table) |

**Open questions / uncertainty**

- This spec registers **no** resources. Decide whether it owns any resource types (register them locally). For parents owned by another spec: same provider namespace → `Legacy.LegacyOperations`/`RoutedOperations` with the parent's path parameters; different provider namespace → `@armVirtualResource` stub.

### automation/resource-manager/Microsoft.Automation/Automation

- Priority: **P2** · latest `2024-10-23` (added 2024-12-09) · 2 findings (Wrong resource: 1, Wrong operation decorator: 1) · registered resources: 33 · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/automation/resource-manager/Microsoft.Automation/Automation/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Wrong resource | GET | [AutomationAccounts.jobListByAutomationAccount](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L263) `[resourceGroup] Microsoft.Automation/automationAccounts/{automationAccountName}/jobs` | E | Re-associate with `Job` (`@armResourceList(Job)`) |
| Wrong operation decorator | GET | [AutomationAccounts.jobListByAutomationAccount](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L263) `[resourceGroup] Microsoft.Automation/automationAccounts/{automationAccountName}/jobs` | E | Change to `@armResourceList(Job)` |

**Open questions / uncertainty**

- Changing the associated resource/lifecycle may change SDK operation grouping (no OpenAPI change expected if templates are not swapped); confirm with SDK owners.

### developerhub/resource-manager/Microsoft.DevHub/DeveloperHub

- Priority: **P2** · latest `2025-03-01-preview` (added 2025-09-26) · 2 findings (Provider operation: 2) · registered resources: 7 · Mechanical
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/developerhub/resource-manager/Microsoft.DevHub/DeveloperHub/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Provider operation | GET | [Operations.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/developerhub/resource-manager/Microsoft.DevHub/DeveloperHub/main.tsp#L59) `[tenant] Microsoft.DevHub/operations` | A | Add `@providerOperation` |
| Provider operation | POST | [DevHub.generatePreviewArtifacts](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/developerhub/resource-manager/Microsoft.DevHub/DeveloperHub/routes.tsp#L24) `[subscription] Microsoft.DevHub/locations/{location}/generatePreviewArtifacts` | A | Add `@providerOperation` |

### management/resource-manager/Microsoft.Management/ManagementGroups

- Priority: **P2** · latest `2024-02-01-preview` (added 2025-09-26) · 2 findings (Wrong resource: 1, Wrong operation decorator: 1) · registered resources: 3 · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/management/resource-manager/Microsoft.Management/ManagementGroups/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Wrong resource | GET | [ManagementGroups.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/management/resource-manager/Microsoft.Management/ManagementGroups/ManagementGroup.tsp#L159) `[tenant] Microsoft.Management/managementGroups/{groupId}/settings` | E | Re-associate with `TenantHierarchySettings` (Returns a list of child items: register `settings` as a child resource (`@parentResource(TenantManagementGroup)`) and use `@armResourceList(Child)`; if items are not individually addressable, `@armResourceAction(TenantManagementGroup)`) |
| Wrong operation decorator | GET | [ManagementGroups.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/management/resource-manager/Microsoft.Management/ManagementGroups/ManagementGroup.tsp#L159) `[tenant] Microsoft.Management/managementGroups/{groupId}/settings` | E | Change to Returns a list of child items: register `settings` as a child resource (`@parentResource(TenantManagementGroup)`) and use `@armResourceList(Child)`; if items are not individually addressable, `@armResourceAction(TenantManagementGroup)` |

**Open questions / uncertainty**

- Changing the associated resource/lifecycle may change SDK operation grouping (no OpenAPI change expected if templates are not swapped); confirm with SDK owners.

### maps/resource-manager/Microsoft.Maps/Maps

- Priority: **P2** · latest `2025-10-01-preview` (added 2025-10-13) · 2 findings (Provider operation: 2) · registered resources: 4 · Mechanical
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/maps/resource-manager/Microsoft.Maps/Maps/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Provider operation | GET | [OperationResultOperationGroup.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/maps/resource-manager/Microsoft.Maps/Maps/routes.tsp#L25) `[subscription] Microsoft.Maps/locations/{location}/operationResults/{operationId}` | A | Add `@providerOperation` |
| Provider operation | GET | [OperationStatusOperationGroup.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/maps/resource-manager/Microsoft.Maps/Maps/routes.tsp#L47) `[subscription] Microsoft.Maps/locations/{location}/operationStatuses/{operationId}` | A | Add `@providerOperation` |

### policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyTrackedResourcesApi

- Priority: **P2** · latest `2018-07-01-preview` (added 2018-09-10) · 2 findings (Needs review: 2) · registered resources: 0 · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyTrackedResourcesApi/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Needs review | POST | [PolicyTrackedResourcesOperationGroup.listQueryResultsForManagementGroup](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyTrackedResourcesApi/routes.tsp#L21) `[extension] Microsoft.PolicyInsights/policyTrackedResources/{policyTrackedResourcesResource}/queryResults` | B3v | Parent `{managementGroupsNamespace}/managementGroups` is in a different provider namespace: declare an `@armVirtualResource("{managementGroupsNamespace}")` stub for it, register the `Microsoft.PolicyInsights` child with `@parentResource(Stub)`, and decorate this operation. |
| Needs review | POST | [PolicyTrackedResourcesOperationGroup.listQueryResultsForResource](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyTrackedResourcesApi/routes.tsp#L137) `[extension] Microsoft.PolicyInsights/policyTrackedResources/{policyTrackedResourcesResource}/queryResults` | B3l | Parent `Microsoft.PolicyInsights/policyTrackedResources` is in this spec's own provider namespace but defined in another spec: register the child/action target locally and expose operations through `Azure.ResourceManager.Legacy.LegacyOperations<ParentParameters, ResourceTypeParameter>` (or `RoutedOperations` for static routes), passing the parent's path parameters so no parent model is needed here. |

**Open questions / uncertainty**

- This spec registers **no** resources. Decide whether it owns any resource types (register them locally). For parents owned by another spec: same provider namespace → `Legacy.LegacyOperations`/`RoutedOperations` with the parent's path parameters; different provider namespace → `@armVirtualResource` stub.

### reservations/resource-manager/Microsoft.Capacity/Reservations/Quota

- Priority: **P2** · latest `2020-10-25` (added 2020-12-15) · 2 findings (Unregistered resource: 2) · registered resources: 3 (+1 after recipe B) · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/reservations/resource-manager/Microsoft.Capacity/Reservations/Quota/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Resource models to fix**

| Model | Current shape | Ops | Recipe | Suggested API-neutral fix |
|---|---|---|---|---|
| [`QuotaRequestDetails`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/reservations/resource-manager/Microsoft.Capacity/Reservations/Quota/QuotaRequestDetails.tsp#L21) | customAzureResource,parentResource | 2 | B2 | Add `@Azure.ResourceManager.Private.armResourceInternal(Props)` to the model (keep `@customAzureResource`, which does not register on its own). |

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Unregistered resource | GET | [QuotaRequestStatus.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/reservations/resource-manager/Microsoft.Capacity/Reservations/Quota/QuotaRequestDetails.tsp#L76) `[subscription] Microsoft.Capacity/resourceProviders/{providerId}/locations/{location}/serviceLimitsRequests/{id}` | B2 | Register `QuotaRequestDetails` (see model table) |
| Unregistered resource | GET | [QuotaRequestStatus.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/reservations/resource-manager/Microsoft.Capacity/Reservations/Quota/QuotaRequestDetails.tsp#L82) `[subscription] Microsoft.Capacity/resourceProviders/{providerId}/locations/{location}/serviceLimitsRequests` | B2 | Register `QuotaRequestDetails` (see model table) |

**Open questions / uncertainty**

- `QuotaRequestDetails` has no `@key`/`@segment` name property; registration requires one. Adding `...ResourceNameParameter` may change the emitted `name` property - verify.

### reservations/resource-manager/Microsoft.Capacity/Reservations/Reservations

- Priority: **P2** · latest `2022-11-01` (added 2023-01-13) · 2 findings (Provider operation: 2) · registered resources: 2 · Mechanical
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/reservations/resource-manager/Microsoft.Capacity/Reservations/Reservations/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Provider operation | GET | [Operation.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/reservations/resource-manager/Microsoft.Capacity/Reservations/Reservations/main.tsp#L61) `[tenant] Microsoft.Capacity/operations` | A | Add `@providerOperation` |
| Provider operation | GET | [Reservations.getCatalog](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/reservations/resource-manager/Microsoft.Capacity/Reservations/Reservations/routes.tsp#L79) `[subscription] Microsoft.Capacity/catalogs` | A | Add `@providerOperation` |

### resources/resource-manager/Microsoft.Resources/deploymentScripts

- Priority: **P2** · latest `2023-08-01` (added 2023-10-06) · 2 findings (Wrong resource: 1, Wrong operation decorator: 1) · registered resources: 2 · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/resources/resource-manager/Microsoft.Resources/deploymentScripts/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Wrong resource | GET | [DeploymentScripts.getLogs](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/deploymentScripts/DeploymentScript.tsp#L126) `[resourceGroup] Microsoft.Resources/deploymentScripts/{scriptName}/logs` | E | Re-associate with `ScriptLog` (Returns a list of child items: register `logs` as a child resource (`@parentResource(DeploymentScript)`) and use `@armResourceList(Child)`; if items are not individually addressable, `@armResourceAction(DeploymentScript)`) |
| Wrong operation decorator | GET | [DeploymentScripts.getLogs](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/deploymentScripts/DeploymentScript.tsp#L126) `[resourceGroup] Microsoft.Resources/deploymentScripts/{scriptName}/logs` | E | Change to Returns a list of child items: register `logs` as a child resource (`@parentResource(DeploymentScript)`) and use `@armResourceList(Child)`; if items are not individually addressable, `@armResourceAction(DeploymentScript)` |

**Open questions / uncertainty**

- Changing the associated resource/lifecycle may change SDK operation grouping (no OpenAPI change expected if templates are not swapped); confirm with SDK owners.

### security/resource-manager/Microsoft.Security/Security/LocationsAPI

- Priority: **P2** · latest `2015-06-01-preview` (added 2019-02-25) · 2 findings (Unregistered resource: 2) · registered resources: 0 (+1 after recipe B) · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/security/resource-manager/Microsoft.Security/Security/LocationsAPI/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Resource models to fix**

| Model | Current shape | Ops | Recipe | Suggested API-neutral fix |
|---|---|---|---|---|
| [`AscLocation`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/security/resource-manager/Microsoft.Security/Security/LocationsAPI/AscLocation.tsp#L26) | customAzureResource,scopeDecorator,nameParam | 2 | B2 | Add `@Azure.ResourceManager.Private.armResourceInternal(Props)` to the model (keep `@customAzureResource`, which does not register on its own). |

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Unregistered resource | GET | [AscLocations.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/security/resource-manager/Microsoft.Security/Security/LocationsAPI/AscLocation.tsp#L43) `[subscription] Microsoft.Security/locations/{ascLocation}` | B2 | Register `AscLocation` (see model table) |
| Unregistered resource | GET | [AscLocations.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/security/resource-manager/Microsoft.Security/Security/LocationsAPI/AscLocation.tsp#L53) `[subscription] Microsoft.Security/locations` | B2 | Register `AscLocation` (see model table) |

**Open questions / uncertainty**

- This spec registers **no** resources. Decide whether it owns any resource types (register them locally). For parents owned by another spec: same provider namespace → `Legacy.LegacyOperations`/`RoutedOperations` with the parent's path parameters; different provider namespace → `@armVirtualResource` stub.

### security/resource-manager/Microsoft.Security/Security/SecuritySolutionsAPI

- Priority: **P2** · latest `2020-01-01` (added 2020-07-06) · 2 findings (Unregistered resource: 2) · registered resources: 7 (+1 after recipe B) · Mechanical
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/security/resource-manager/Microsoft.Security/Security/SecuritySolutionsAPI/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Resource models to fix**

| Model | Current shape | Ops | Recipe | Suggested API-neutral fix |
|---|---|---|---|---|
| [`ExternalSecuritySolution`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/security/resource-manager/Microsoft.Security/Security/SecuritySolutionsAPI/ExternalSecuritySolution.tsp#L28) | customAzureResource,parentResource,nameParam | 2 | B2 | Add `@Azure.ResourceManager.Private.armResourceInternal(Props)` to the model (keep `@customAzureResource`, which does not register on its own). |

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Unregistered resource | GET | [ExternalSecuritySolutions.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/security/resource-manager/Microsoft.Security/Security/SecuritySolutionsAPI/ExternalSecuritySolution.tsp#L63) `[resourceGroup] Microsoft.Security/locations/{ascLocation}/ExternalSecuritySolutions/{externalSecuritySolutionsName}` | B2 | Register `ExternalSecuritySolution` (see model table) |
| Unregistered resource | GET | [ExternalSecuritySolutions.listByHomeRegion](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/security/resource-manager/Microsoft.Security/Security/SecuritySolutionsAPI/ExternalSecuritySolution.tsp#L68) `[subscription] Microsoft.Security/locations/{ascLocation}/ExternalSecuritySolutions` | B2 | Register `ExternalSecuritySolution` (see model table); then add `@armResourceList(ExternalSecuritySolution)` |

### serialconsole/resource-manager/Microsoft.SerialConsole/SerialConsole

- Priority: **P2** · latest `2024-07-01` (added 2025-09-19) · 2 findings (Provider operation: 2) · registered resources: 1 · Mechanical
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/serialconsole/resource-manager/Microsoft.SerialConsole/SerialConsole/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Provider operation | GET | [Operations.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/serialconsole/resource-manager/Microsoft.SerialConsole/SerialConsole/main.tsp#L54) `[tenant] Microsoft.SerialConsole/operations` | A | Add `@providerOperation` |
| Provider operation | GET | [SerialConsole.getConsoleStatus](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/serialconsole/resource-manager/Microsoft.SerialConsole/SerialConsole/routes.tsp#L27) `[subscription] Microsoft.SerialConsole/consoleServices/{default}` | A | Add `@providerOperation` |

### subscription/resource-manager/Microsoft.Subscription/Subscription

- Priority: **P2** · latest `2025-11-01-preview` (added 2025-12-08) · 2 findings (Needs review: 1, Provider operation: 1) · registered resources: 5 · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/subscription/resource-manager/Microsoft.Subscription/Subscription/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Provider operation | GET | [SubscriptionOperationOperationGroup.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/subscription/resource-manager/Microsoft.Subscription/Subscription/routes.tsp#L89) `[tenant] Microsoft.Subscription/subscriptionOperations/{operationId}` | A | Add `@providerOperation` |
| Needs review | POST | [SubscriptionOperationGroup.acceptOwnership](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/subscription/resource-manager/Microsoft.Subscription/Subscription/routes.tsp#L57) `[tenant] Microsoft.Subscription/subscriptions/{subscriptionId}/acceptOwnership` | A | Likely `@providerOperation` |

**Open questions / uncertainty**

- Confirm this is a provider-level operation (no owning resource).

### alertsmanagement/resource-manager/Microsoft.AlertsManagement/PreviewAlertRule

- Priority: **P2** · latest `2025-07-01-preview` (added 2025-10-23) · 1 findings (Needs review: 1) · registered resources: 0 · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/alertsmanagement/resource-manager/Microsoft.AlertsManagement/PreviewAlertRule/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Needs review | POST | [AlertsManagement.previewAlertRule](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/alertsmanagement/resource-manager/Microsoft.AlertsManagement/PreviewAlertRule/routes.tsp#L23) `[extension] Microsoft.AlertsManagement/previewAlertRule` | A | RP-level action / name check with no owning resource instance; mark `@providerOperation` |

**Open questions / uncertainty**

- This spec registers **no** resources. Decide whether it owns any resource types (register them locally). For parents owned by another spec: same provider namespace → `Legacy.LegacyOperations`/`RoutedOperations` with the parent's path parameters; different provider namespace → `@armVirtualResource` stub.

### attestation/resource-manager/Microsoft.Attestation/Attestation

- Priority: **P2** · latest `2021-06-01` (added 2023-06-05) · 1 findings (Provider operation: 1) · registered resources: 2 · Mechanical
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/attestation/resource-manager/Microsoft.Attestation/Attestation/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Provider operation | GET | [Operations.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/attestation/resource-manager/Microsoft.Attestation/Attestation/main.tsp#L57) `[tenant] Microsoft.Attestation/operations` | A | Add `@providerOperation` |

### authorization/resource-manager/Microsoft.Authorization/Authorization/RoleDefinitions

- Priority: **P2** · latest `2022-05-01-preview` (added 2023-06-21) · 1 findings (Unregistered resource: 1) · registered resources: 1 · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleDefinitions/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Resource models to fix**

| Model | Current shape | Ops | Recipe | Suggested API-neutral fix |
|---|---|---|---|---|
| [`Permission`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleDefinitions/models.tsp#L21) | plain-model | 1 | E0 | Plain model with no key/parent; likely not a resource. Fix the operation's resource reference or mark it `@providerOperation`. |

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Unregistered resource | GET | [PermissionsOperationGroup.listForResource](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleDefinitions/routes.tsp#L126) `[extension] Microsoft.Authorization/permissions` | E0 | Re-point to the correct resource or `@providerOperation` |

**Open questions / uncertainty**

- Is `Permission` really an ARM resource? It has no key or `@parentResource`.

### authorization/resource-manager/Microsoft.Authorization/Authorization/RoleManagementAlerts

- Priority: **P2** · latest `2022-08-01-preview` (added 2022-09-29) · 1 findings (Needs review: 1) · registered resources: 4 · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleManagementAlerts/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Needs review | GET | [AlertOperationOperationGroup.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleManagementAlerts/routes.tsp#L47) `[extension] Microsoft.Authorization/roleManagementAlertOperations/{operationId}` | A | List over an arbitrary extension scope (`{scope}`/`{resourceUri}` prefix, or under another RP's resource) with no item instance path in this spec; mark `@providerOperation` unless the items are addressable extension resources (then register with `ExtensionResource<>`) |

**Open questions / uncertainty**

- Is each item returned by `roleManagementAlertOperations/{operationId}` individually addressable as `{scope}/providers/Microsoft.Authorization/roleManagementAlertOperations/{name}`? If yes, it is an extension resource to register; otherwise `@providerOperation`.

### botservice/resource-manager/Microsoft.BotService/BotService

- Priority: **P2** · latest `2023-09-15-preview` (added 2023-10-10) · 1 findings (Provider operation: 1) · registered resources: 5 · Mechanical
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/botservice/resource-manager/Microsoft.BotService/BotService/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Provider operation | GET | [OperationResultsOperationGroup.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/botservice/resource-manager/Microsoft.BotService/BotService/routes.tsp#L93) `[subscription] Microsoft.BotService/operationresults/{operationResultId}` | A | Add `@providerOperation` |

### devcenter/resource-manager/Microsoft.DevCenter/DevCenter

- Priority: **P2** · latest `2026-01-01-preview` (added 2025-12-11) · 1 findings (Provider operation: 1) · registered resources: 29 · Mechanical
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/devcenter/resource-manager/Microsoft.DevCenter/DevCenter/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Provider operation | GET | [OperationStatusesOperationGroup.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/devcenter/resource-manager/Microsoft.DevCenter/DevCenter/routes.tsp#L39) `[subscription] Microsoft.DevCenter/locations/{location}/operationStatuses/{operationId}` | A | Add `@providerOperation` |

### devtestlabs/resource-manager/Microsoft.DevTestLab/DevTestLabs

- Priority: **P2** · latest `2018-09-15` (added 2018-10-31) · 1 findings (Provider operation: 1) · registered resources: 22 · Mechanical
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/devtestlabs/resource-manager/Microsoft.DevTestLab/DevTestLabs/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Provider operation | GET | [Operations.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/devtestlabs/resource-manager/Microsoft.DevTestLab/DevTestLabs/routes.tsp#L27) `[subscription] Microsoft.DevTestLab/locations/{locationName}/operations/{name}` | A | Add `@providerOperation` |

### dynatrace/resource-manager/Dynatrace.Observability/DynatraceObservability

- Priority: **P2** · latest `2024-04-24` (added 2025-07-14) · 1 findings (Provider operation: 1) · registered resources: 4 · Mechanical
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/dynatrace/resource-manager/Dynatrace.Observability/DynatraceObservability/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Provider operation | GET | [CreationSupportedOperationGroup.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/dynatrace/resource-manager/Dynatrace.Observability/DynatraceObservability/routes.tsp#L49) `[subscription] Dynatrace.Observability/subscriptionStatuses/{dynatraceEnvironmentId}` | A | Add `@providerOperation` |

### edgeorder/resource-manager/Microsoft.EdgeOrder/EdgeOrder

- Priority: **P2** · latest `2024-02-01` (added 2024-01-12) · 1 findings (Needs review: 1) · registered resources: 4 · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/edgeorder/resource-manager/Microsoft.EdgeOrder/EdgeOrder/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Needs review | GET | [OrdersOperationGroup.listByResourceGroup](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/edgeorder/resource-manager/Microsoft.EdgeOrder/EdgeOrder/routes.tsp#L116) `[resourceGroup] Microsoft.EdgeOrder/orders` | D | No registered resource for `Microsoft.EdgeOrder/orders`: register it (recipe B, with `@parentResource` as needed) and decorate this operation, or mark `@providerOperation` |

**Open questions / uncertainty**

- Is `Microsoft.EdgeOrder/orders` a real resource type owned by this spec? Decide between registering it and `@providerOperation`.

### education/resource-manager/Microsoft.Education/Education

- Priority: **P2** · latest `2021-12-01-preview` (added 2022-04-19) · 1 findings (Unregistered resource: 1) · registered resources: 8 · Mechanical
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/education/resource-manager/Microsoft.Education/Education/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Resource models to fix**

| Model | Current shape | Ops | Recipe | Suggested API-neutral fix |
|---|---|---|---|---|
| `OperationListResult` | not-found | 1 | E0 | `OperationListResult` (library/common type) is not a resource; the operation references the wrong model. Point it at the real resource, or mark the operation `@providerOperation`. |

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Unregistered resource | GET | [Operations.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/education/resource-manager/Microsoft.Education/Education/main.tsp#L56) `[tenant] Microsoft.Education/operations` | A | Referenced model `OperationListResult` is not the resource; RP operations list; use the standard `Operations` interface or mark `@providerOperation` |

### hdinsight/resource-manager/Microsoft.HDInsight/HDInsight

- Priority: **P2** · latest `2025-01-15-preview` (added 2025-02-24) · 1 findings (Provider operation: 1) · registered resources: 10 · Mechanical
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Provider operation | GET | [LocationsOperationGroup.getAzureAsyncOperationStatus](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L60) `[subscription] Microsoft.HDInsight/locations/{location}/azureasyncoperations/{operationId}` | A | Add `@providerOperation` |

### marketplacecatalog/resource-manager/Microsoft.Marketplace/Products

- Priority: **P2** · latest `2025-05-01` (added 2025-12-05) · 1 findings (Unregistered resource: 1) · registered resources: 6 · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Resource models to fix**

| Model | Current shape | Ops | Recipe | Suggested API-neutral fix |
|---|---|---|---|---|
| [`ProductSummary`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/product.tsp#L127) | plain-model | 1 | E0 | Plain model with no key/parent; likely not a resource. Fix the operation's resource reference or mark it `@providerOperation`. |

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Unregistered resource | GET | [ProductList.listByTenant](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp#L44) `[tenant] Microsoft.Marketplace/products` | E0 | Re-point to `@armResourceList(ProductSingle)` |

**Open questions / uncertainty**

- Is `ProductSummary` really an ARM resource? It has no key or `@parentResource`.

### monitor/resource-manager/Microsoft.Insights/Insights/AlertRulesIncidentsApi

- Priority: **P2** · latest `2016-03-01` (added 2018-12-13) · 1 findings (Needs review: 1) · registered resources: 0 · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/monitor/resource-manager/Microsoft.Insights/Insights/AlertRulesIncidentsApi/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Needs review | GET | [AlertRuleIncidentsOperationGroup.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/monitor/resource-manager/Microsoft.Insights/Insights/AlertRulesIncidentsApi/routes.tsp#L28) `[resourceGroup] microsoft.insights/alertrules/{ruleName}/incidents/{incidentName}` | B3l | Parent `microsoft.insights/alertrules` is in this spec's own provider namespace but defined in another spec: register the child/action target locally and expose operations through `Azure.ResourceManager.Legacy.LegacyOperations<ParentParameters, ResourceTypeParameter>` (or `RoutedOperations` for static routes), passing the parent's path parameters so no parent model is needed here. |

**Open questions / uncertainty**

- This spec registers **no** resources. Decide whether it owns any resource types (register them locally). For parents owned by another spec: same provider namespace → `Legacy.LegacyOperations`/`RoutedOperations` with the parent's path parameters; different provider namespace → `@armVirtualResource` stub.

### monitor/resource-manager/Microsoft.Insights/Insights/MetricsApi

- Priority: **P2** · latest `2024-02-01` (added 2024-03-08) · 1 findings (Needs review: 1) · registered resources: 0 · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/monitor/resource-manager/Microsoft.Insights/Insights/MetricsApi/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Needs review | GET | [MetricNamespacesOperationGroup.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/monitor/resource-manager/Microsoft.Insights/Insights/MetricsApi/routes.tsp#L87) `[extension] microsoft.insights/metricNamespaces` | A | List over an arbitrary extension scope (`{scope}`/`{resourceUri}` prefix, or under another RP's resource) with no item instance path in this spec; mark `@providerOperation` unless the items are addressable extension resources (then register with `ExtensionResource<>`) |

**Open questions / uncertainty**

- Is each item returned by `metricNamespaces` individually addressable as `{scope}/providers/microsoft.insights/metricNamespaces/{name}`? If yes, it is an extension resource to register; otherwise `@providerOperation`.
- This spec registers **no** resources. Decide whether it owns any resource types (register them locally). For parents owned by another spec: same provider namespace → `Legacy.LegacyOperations`/`RoutedOperations` with the parent's path parameters; different provider namespace → `@armVirtualResource` stub.

### monitor/resource-manager/Microsoft.Insights/Insights/PrivateLinkScopesApi

- Priority: **P2** · latest `2023-06-01-preview` (added 2025-01-23) · 1 findings (Needs review: 1) · registered resources: 4 · Mechanical
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/monitor/resource-manager/Microsoft.Insights/Insights/PrivateLinkScopesApi/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Needs review | GET | [PrivateLinkScopeOperationStatusOperationGroup.get](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/monitor/resource-manager/Microsoft.Insights/Insights/PrivateLinkScopesApi/routes.tsp#L24) `[resourceGroup] Microsoft.Insights/privateLinkScopeOperationStatuses/{asyncOperationId}` | A | Async operation status/result endpoint; mark `@providerOperation` |

### purviewpolicy/resource-manager/Microsoft.Purview/PurviewPolicy

- Priority: **P2** · latest `2023-06-01-preview` (added 2023-10-09) · 1 findings (Unregistered resource: 1) · registered resources: 0 · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/purviewpolicy/resource-manager/Microsoft.Purview/PurviewPolicy/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Resource models to fix**

| Model | Current shape | Ops | Recipe | Suggested API-neutral fix |
|---|---|---|---|---|
| [`Policy`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/purviewpolicy/resource-manager/Microsoft.Purview/PurviewPolicy/policy.tsp#L74) | extends:Foundations.ProxyResource,scopeDecorator | 1 | B2 | Register without changing the base: declare `model Policy is <Template><Props> { ...existing body }` where the template `extends Foundations.ProxyResource` and carries `@Azure.ResourceManager.Private.armResourceInternal(Props)` (`allOf` stays `Foundations.ProxyResource`), or put `@Azure.ResourceManager.Private.armResourceInternal(Props)` directly on the model. |

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Unregistered resource | GET | [PurviewPolicies.list](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/purviewpolicy/resource-manager/Microsoft.Purview/PurviewPolicy/policy.tsp#L19) `[extension] Microsoft.Purview/policies` | B2 | Register `Policy` (see model table) |

**Open questions / uncertainty**

- `Policy` has no `@key`/`@segment` name property; registration requires one. Adding `...ResourceNameParameter` may change the emitted `name` property - verify.
- This spec registers **no** resources. Decide whether it owns any resource types (register them locally). For parents owned by another spec: same provider namespace → `Legacy.LegacyOperations`/`RoutedOperations` with the parent's path parameters; different provider namespace → `@armVirtualResource` stub.

### security/resource-manager/Microsoft.Security/Security/AlertsAPI

- Priority: **P2** · latest `2022-01-01` (added 2022-08-03) · 1 findings (Needs review: 1) · registered resources: 3 · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Needs review | POST | [AlertsOperationGroup.simulate](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI/routes.tsp#L55) `[subscription] Microsoft.Security/locations/{ascLocation}/alerts/default/simulate` | D | Child of `Location` (+3 segments): register the intermediate child resource with `@parentResource(Location)`, then decorate |

**Open questions / uncertainty**

- Unregistered child type under `Location` (`/alerts/default/simulate`); confirm whether it should be a registered resource.

### security/resource-manager/Microsoft.Security/Security/GovernanceAPI

- Priority: **P2** · latest `2022-01-01-preview` (added 2022-06-13) · 1 findings (Unregistered resource: 1) · registered resources: 3 (+1 after recipe B) · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/security/resource-manager/Microsoft.Security/Security/GovernanceAPI/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Resource models to fix**

| Model | Current shape | Ops | Recipe | Suggested API-neutral fix |
|---|---|---|---|---|
| [`OperationResult`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/security/resource-manager/Microsoft.Security/Security/GovernanceAPI/models.tsp#L381) | plain-model | 1 | E0 | `OperationResult` is not a resource; the operation decorator/template likely references the wrong model. Point it at the real resource, or mark the operation `@providerOperation`. |

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Unregistered resource | GET | [GovernanceRules.operationResults](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/security/resource-manager/Microsoft.Security/Security/GovernanceAPI/GovernanceRule.tsp#L129) `[extension] Microsoft.Security/governanceRules/{ruleId}/operationResults/{operationId}` | A | Referenced model `OperationResult` is not the resource; Async operation status/result endpoint; mark `@providerOperation` |

**Open questions / uncertainty**

- Which resource does the operation using `OperationResult` belong to (if any)?

### security/resource-manager/Microsoft.Security/Security/SecurityConnectorsDevOpsAPI

- Priority: **P2** · latest `2025-11-01-preview` (added 2025-10-26) · 1 findings (Unregistered resource: 1) · registered resources: 9 (+1 after recipe B) · Mechanical
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/security/resource-manager/Microsoft.Security/Security/SecurityConnectorsDevOpsAPI/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Resource models to fix**

| Model | Current shape | Ops | Recipe | Suggested API-neutral fix |
|---|---|---|---|---|
| `OperationStatusResult` | not-found | 1 | E0 | `OperationStatusResult` (library/common type) is not a resource; the operation references the wrong model. Point it at the real resource, or mark the operation `@providerOperation`. |

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Unregistered resource | GET | [DevOpsConfigurations.devOpsOperationResultsGet](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/security/resource-manager/Microsoft.Security/Security/SecurityConnectorsDevOpsAPI/DevOpsConfiguration.tsp#L202) `[resourceGroup] Microsoft.Security/securityConnectors/{securityConnectorName}/devops/default/operationResults/{operationResultId}` | A | Referenced model `OperationStatusResult` is not the resource; Async operation status/result endpoint; mark `@providerOperation` |

### servicelinker/resource-manager/Microsoft.ServiceLinker/ServiceLinker

- Priority: **P2** · latest `2024-07-01-preview` (added 2024-09-27) · 1 findings (Needs review: 1) · registered resources: 5 · Has open questions
- Findings: [CATEGORIES.md](https://github.com/markcowl/azure-rest-api-specs/blob/users/markcowl/arm-lint/report-provider-or-resource-operation-8e8e976d-20261204/specification/servicelinker/resource-manager/Microsoft.ServiceLinker/ServiceLinker/Report_20261204_provider-or-resource-operation/CATEGORIES.md)

**Operations**

| Category | Verb | Route | Recipe | Suggested fix |
|---|---|---|---|---|
| Needs review | GET | [LinkersOperationGroup.listDaprConfigurations](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/servicelinker/resource-manager/Microsoft.ServiceLinker/ServiceLinker/routes.tsp#L23) `[extension] Microsoft.ServiceLinker/daprConfigurations` | A | List over an arbitrary extension scope (`{scope}`/`{resourceUri}` prefix, or under another RP's resource) with no item instance path in this spec; mark `@providerOperation` unless the items are addressable extension resources (then register with `ExtensionResource<>`) |

**Open questions / uncertainty**

- Is each item returned by `daprConfigurations` individually addressable as `{scope}/providers/Microsoft.ServiceLinker/daprConfigurations/{name}`? If yes, it is an extension resource to register; otherwise `@providerOperation`.
