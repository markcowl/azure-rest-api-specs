# authorization › Microsoft.Authorization/Authorization/AccessReview

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview)
- **Bicep folders:** `authorization`
- **TypeSpec issues:** 1 (1 needing work) · **complexity:** 🟡 moderate · **via PORO:** 0 fixed, 0 related, 0 rule gap · **Bicep-specific:** 1
- **Other issues (library, emitter, missing resources; no spec change):** 1

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Action attached to an ancestor resource (path has an unmodeled resource)](#generator-function-owner) | 1 | 🟡 moderate |
| [Bicep api-versions not in TypeSpec](#version-not-in-typespec) | 1 | — |

<a id="generator-function-owner"></a>
## Action attached to an ancestor resource (path has an unmodeled resource) (1)

<a id="generator-function-owner-1"></a>
#### 1. `Microsoft.Authorization/accessReviewHistoryDefinitions/instances`

- **Fix type:** [Action attached to an ancestor resource (path has an unmodeled resource)](../fix-guide.md#generator-function-owner) · size 🟡 moderate
- **TypeSpec:** [authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview) · [Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp:101](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp#L101) · **Bicep folder:** [authorization](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/authorization)
- **Verdict:** TypeSpec encoding (API-neutral) — The action is attached to an ancestor resource; Bicep attaches it to the type parsed from the action path, which TypeSpec does not model as a resource. · cause: Action path has resource segments between the decorated resource and the action (proposed: action-path-matches-resource)
  - POST `Microsoft.Authorization/accessReviewHistoryDefinitions/{historyDefinitionId}/instances/{instanceId}/generateDownloadUri` is an action on `AccessReviewHistoryDefinition` (`Microsoft.Authorization/accessReviewHistoryDefinitions/{historyDefinitionId}`), but the action path has extra segments `/instances/{instanceId}` that are not modeled as a resource.
  - POST `Microsoft.Authorization/accessReviewHistoryDefinitions/{historyDefinitionId}/instances/{instanceId}/generateDownloadUri` is an action on `AccessReviewHistoryDefinition` (`Microsoft.Authorization/accessReviewHistoryDefinitions/{historyDefinitionId}`), but the action path has extra segments `/instances/{instanceId}` that are not modeled as a resource.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2021-12-01-preview
- **Problem:** Bicep function `generateDownloadUri` on `Microsoft.Authorization/accessReviewHistoryDefinitions/instances`: the POST exists in TypeSpec but is an action on `Microsoft.Authorization/accessReviewHistoryDefinitions`.
- **Fix:** Generator mapping: attach Bicep functions to the type parsed from the action's path (`Microsoft.Authorization/accessReviewHistoryDefinitions/instances`, not a Bicep resource), not to the resource whose interface declares the action (`Microsoft.Authorization/accessReviewHistoryDefinitions`).
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/providers/Microsoft.Authorization/accessReviewHistoryDefinitions/{historyDefinitionId}/instances/{instanceId}/generateDownloadUri` — `generateDownloadUri` ([Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp:101](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp#L101)), resolved as `Microsoft.Authorization/accessReviewHistoryDefinitions`
  - POST `/{scope}/providers/Microsoft.Authorization/accessReviewHistoryDefinitions/{historyDefinitionId}/instances/{instanceId}/generateDownloadUri` — `generateDownloadUri` ([Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp:209](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp#L209)), resolved as `Microsoft.Authorization/accessReviewHistoryDefinitions`
- **Bicep:** [authorization/microsoft.authorization/2021-12-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/authorization/microsoft.authorization/2021-12-01-preview/types.md)

<a id="version-not-in-typespec"></a>
## Bicep api-versions not in TypeSpec (1)

<a id="version-not-in-typespec-2"></a>
#### 2. Bicep api-versions not in TypeSpec

- **Fix type:** [Bicep api-versions not in TypeSpec](../fix-guide.md#version-not-in-typespec) · size —
- **TypeSpec:** [authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview) · **Bicep folder:** [authorization](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/authorization)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2017-10-01-preview, 2018-01-01-preview, 2018-05-01-preview, 2018-09-01-preview, 2020-03-01-preview, 2020-04-01-preview, 2020-08-01-preview, 2020-10-01, 2020-10-01-preview, 2021-01-01-preview, 2021-03-01-preview, 2021-07-01-preview, 2021-11-16-preview, 2022-04-01-preview, 2024-02-01-preview
- **Problem:** 15/24 bicep api-versions have no TypeSpec version: 2017-10-01-preview, 2018-01-01-preview, 2018-05-01-preview, 2018-09-01-preview, 2020-03-01-preview, 2020-04-01-preview, 2020-08-01-preview, 2020-10-01, 2020-10-01-preview, 2021-01-01-preview, 2021-03-01-preview, 2021-07-01-preview, 2021-11-16-preview, 2022-04-01-preview, 2024-02-01-preview
- **Fix:** None in TypeSpec: these versions remain swagger-generated (hybrid generation).
