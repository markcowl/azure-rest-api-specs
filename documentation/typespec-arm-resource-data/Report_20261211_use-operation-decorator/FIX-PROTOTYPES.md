# Operation decorator fix prototypes

Source: `4cc015901d05fa33f72a4c24f0fcd6b1ba441e64`. Project: `specification/advisor/resource-manager/Microsoft.Advisor/Advisor`.
Baseline: 4 selected-rule diagnostics, 0 compiler errors; 39 authored operations fingerprinted.

**All changes were in-memory overlays. No service or tool files were changed.**

## Evidence scope

Two independent comparisons: TypeSpec getHttpOperation snapshots for all authored operations, plus complete serialized OpenAPI documents generated in memory by the installed AutoRest emitter for all projected API versions. HTTP snapshots cover verb, route, request parameter names/kinds/types/optional flags, request bodies, response status codes/headers/body types/content types; recursive model inheritance/properties/indexers/scalars/unions/enums plus selected constraints.

HTTP snapshots alone are pre-projection metadata and may omit serialization details. Projected document equality additionally covers the installed emitter's complete documents; SDK output and resource registration/design correctness are not validated. Compiler-host writes are forbidden; examples are not copied.

## subscription-put-public-resource

- Operation: `Microsoft.Advisor.ConfigurationsOperationGroup.createInSubscription` ([source](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/advisor/resource-manager/Microsoft.Advisor/Advisor/routes.tsp#L39))
- Candidate edit: add `@Azure.ResourceManager.armResourceCreateOrUpdate(Microsoft.Advisor.ConfigData)` to the authored operation.
- Outcome: **target-cleared-wire-fingerprints-equal**.
- Condition: ConfigData must be an appropriately registered configuration resource. Tests whether a public lifecycle decorator alone is valid.
- Selected rule: operation 1 → 0; project 4 → 3.
- Compiler errors after edit: 0. HTTP fingerprints equal: **true** across 39 operations.
- Projected OpenAPI document hashes equal: **true** (5 baseline versioned documents). Emitter errors: 0.
- **Registration caveat:** ConfigData remains unregistered after this operation-only edit. Clearing use-operation-decorator is not validation of its resource registration or logical ARM resource mapping.
- Resource resolution: completed; inventory recorded in JSON.
- Qualification: HTTP fingerprint equality and projected OpenAPI document-hash equality are recorded separately. Neither proves correct ARM registration, logical resource association, SDK behavior, or intended provider/resource classification. No authored file was written.

## subscription-put-legacy-resource

- Operation: `Microsoft.Advisor.ConfigurationsOperationGroup.createInSubscription` ([source](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/advisor/resource-manager/Microsoft.Advisor/Advisor/routes.tsp#L39))
- Candidate edit: add `@Azure.ResourceManager.Private.legacyResourceOperation(Microsoft.Advisor.ConfigData, "createOrUpdate")` to the authored operation.
- Outcome: **target-cleared-wire-fingerprints-equal**.
- Condition: Legacy resource-operation metadata is plausible for this converted resource-shaped PUT, but registration and downstream ARM/SDK semantics require separate review.
- Selected rule: operation 1 → 0; project 4 → 3.
- Compiler errors after edit: 0. HTTP fingerprints equal: **true** across 39 operations.
- Projected OpenAPI document hashes equal: **true** (5 baseline versioned documents). Emitter errors: 0.
- **Registration caveat:** ConfigData remains unregistered after this operation-only edit. Clearing use-operation-decorator is not validation of its resource registration or logical ARM resource mapping.
- Resource resolution: completed; inventory recorded in JSON.
- Qualification: HTTP fingerprint equality and projected OpenAPI document-hash equality are recorded separately. Neither proves correct ARM registration, logical resource association, SDK behavior, or intended provider/resource classification. No authored file was written.

## resource-group-list-public-resource

- Operation: `Microsoft.Advisor.ConfigurationsOperationGroup.listByResourceGroup` ([source](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/advisor/resource-manager/Microsoft.Advisor/Advisor/routes.tsp#L65))
- Candidate edit: add `@Azure.ResourceManager.armResourceList(Microsoft.Advisor.ConfigData)` to the authored operation.
- Outcome: **target-cleared-wire-fingerprints-equal**.
- Condition: ConfigData must be an appropriately registered resource; response is ConfigurationListResult = Page<ConfigData>. Resource shape alone does not establish valid registration.
- Selected rule: operation 1 → 0; project 4 → 3.
- Compiler errors after edit: 0. HTTP fingerprints equal: **true** across 39 operations.
- Projected OpenAPI document hashes equal: **true** (5 baseline versioned documents). Emitter errors: 0.
- **Registration caveat:** ConfigData remains unregistered after this operation-only edit. Clearing use-operation-decorator is not validation of its resource registration or logical ARM resource mapping.
- Resource resolution: completed; inventory recorded in JSON.
- Qualification: HTTP fingerprint equality and projected OpenAPI document-hash equality are recorded separately. Neither proves correct ARM registration, logical resource association, SDK behavior, or intended provider/resource classification. No authored file was written.

## resource-group-list-legacy-resource

- Operation: `Microsoft.Advisor.ConfigurationsOperationGroup.listByResourceGroup` ([source](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/advisor/resource-manager/Microsoft.Advisor/Advisor/routes.tsp#L65))
- Candidate edit: add `@Azure.ResourceManager.Private.legacyResourceOperation(Microsoft.Advisor.ConfigData, "list")` to the authored operation.
- Outcome: **target-cleared-wire-fingerprints-equal**.
- Condition: Legacy list metadata is plausible for this converted resource collection, but registration and downstream semantics require review.
- Selected rule: operation 1 → 0; project 4 → 3.
- Compiler errors after edit: 0. HTTP fingerprints equal: **true** across 39 operations.
- Projected OpenAPI document hashes equal: **true** (5 baseline versioned documents). Emitter errors: 0.
- **Registration caveat:** ConfigData remains unregistered after this operation-only edit. Clearing use-operation-decorator is not validation of its resource registration or logical ARM resource mapping.
- Resource resolution: completed; inventory recorded in JSON.
- Qualification: HTTP fingerprint equality and projected OpenAPI document-hash equality are recorded separately. Neither proves correct ARM registration, logical resource association, SDK behavior, or intended provider/resource classification. No authored file was written.

## resource-group-put-legacy-resource

- Operation: `Microsoft.Advisor.ConfigurationsOperationGroup.createInResourceGroup` ([source](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/advisor/resource-manager/Microsoft.Advisor/Advisor/routes.tsp#L84))
- Candidate edit: add `@Azure.ResourceManager.Private.legacyResourceOperation(Microsoft.Advisor.ConfigData, "createOrUpdate")` to the authored operation.
- Outcome: **target-cleared-wire-fingerprints-equal**.
- Condition: Preserve published resourceGroup parameter name; confirm logical resource association across subscription and resource-group scopes.
- Selected rule: operation 1 → 0; project 4 → 3.
- Compiler errors after edit: 0. HTTP fingerprints equal: **true** across 39 operations.
- Projected OpenAPI document hashes equal: **true** (5 baseline versioned documents). Emitter errors: 0.
- **Registration caveat:** ConfigData remains unregistered after this operation-only edit. Clearing use-operation-decorator is not validation of its resource registration or logical ARM resource mapping.
- Resource resolution: completed; inventory recorded in JSON.
- Qualification: HTTP fingerprint equality and projected OpenAPI document-hash equality are recorded separately. Neither proves correct ARM registration, logical resource association, SDK behavior, or intended provider/resource classification. No authored file was written.

## generation-status-provider-metadata

- Operation: `Microsoft.Advisor.RecommendationsOperationGroup.getGenerateStatus` ([source](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/advisor/resource-manager/Microsoft.Advisor/Advisor/routes.tsp#L138))
- Candidate edit: add `@Azure.ResourceManager.armResourceCollectionAction` to the authored operation.
- Outcome: **target-cleared-wire-fingerprints-equal**.
- Condition: This operation polls the provider recommendation-generation process and returns accepted/no-content rather than a resource representation. Confirm provider-level status semantics before applying metadata.
- Selected rule: operation 1 → 0; project 4 → 3.
- Compiler errors after edit: 0. HTTP fingerprints equal: **true** across 39 operations.
- Projected OpenAPI document hashes equal: **true** (5 baseline versioned documents). Emitter errors: 0.
- Resource resolution: completed; inventory recorded in JSON.
- Qualification: HTTP fingerprint equality and projected OpenAPI document-hash equality are recorded separately. Neither proves correct ARM registration, logical resource association, SDK behavior, or intended provider/resource classification. No authored file was written.

## subscription-put-provider-negative-control

- Operation: `Microsoft.Advisor.ConfigurationsOperationGroup.createInSubscription` ([source](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/advisor/resource-manager/Microsoft.Advisor/Advisor/routes.tsp#L39))
- Candidate edit: add `@Azure.ResourceManager.armResourceCollectionAction` to the authored operation.
- Outcome: **target-diagnostic-remains**.
- Condition: Negative control: do not classify a resource-shaped PUT as provider merely to silence a missing-resource-decorator diagnostic.
- Selected rule: operation 1 → 1; project 4 → 4.
- Compiler errors after edit: 0. HTTP fingerprints equal: **true** across 39 operations.
- Projected OpenAPI document hashes equal: **true** (5 baseline versioned documents). Emitter errors: 0.
- **Registration caveat:** ConfigData remains unregistered after this operation-only edit. Clearing use-operation-decorator is not validation of its resource registration or logical ARM resource mapping.
- Resource resolution: completed; inventory recorded in JSON.
  - Remaining target diagnostic: Provider PUT operation must use GET or POST.
- Qualification: HTTP fingerprint equality and projected OpenAPI document-hash equality are recorded separately. Neither proves correct ARM registration, logical resource association, SDK behavior, or intended provider/resource classification. No authored file was written.
