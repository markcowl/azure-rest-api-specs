# authorization › Microsoft.Authorization/Authorization/AccessReview

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview)
- **Bicep folders:** `authorization`
- **TypeSpec issues:** 1 (1 needing work) · **complexity:** 🟡 moderate · **via PORO:** 0 fixed, 0 related, 0 rule gap · **Bicep-specific:** 1

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Action attached to an ancestor resource (path has an unmodeled resource)](#generator-function-owner) | 1 | 🟡 moderate |

<a id="generator-function-owner"></a>
## Action attached to an ancestor resource (path has an unmodeled resource) (1)

<a id="generator-function-owner-1"></a>
#### 1. `Microsoft.Authorization/accessReviewHistoryDefinitions/instances`

- **Fix type:** [Action attached to an ancestor resource (path has an unmodeled resource)](../fix-guide.md#generator-function-owner) · size 🟡 moderate
- **Verdict:** TypeSpec encoding (API-neutral) — The action is attached to an ancestor resource; Bicep attaches it to the type parsed from the action path, which TypeSpec does not model as a resource. · cause: Operation has no ARM operation decorator (PORO `no-operation-decorator` (#5842))
  - POST `Microsoft.Authorization/accessReviewHistoryDefinitions/{historyDefinitionId}/instances/{instanceId}/generateDownloadUri` (`generateDownloadUri`) has no ARM operation decorator (only `@armOperationRoute`) although its interface is `@armResourceOperations`.
  - POST `Microsoft.Authorization/accessReviewHistoryDefinitions/{historyDefinitionId}/instances/{instanceId}/generateDownloadUri` (`generateDownloadUri`) has no ARM operation decorator (only `@armOperationRoute`) although its interface is `@armResourceOperations`.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2021-12-01-preview
- **Problem:** Bicep function `generateDownloadUri` on `Microsoft.Authorization/accessReviewHistoryDefinitions/instances`: the POST exists in TypeSpec but is an action on `Microsoft.Authorization/accessReviewHistoryDefinitions`.
- **Fix:** Generator mapping: attach Bicep functions to the type parsed from the action's path (`Microsoft.Authorization/accessReviewHistoryDefinitions/instances`, not a Bicep resource), not to the resource whose interface declares the action (`Microsoft.Authorization/accessReviewHistoryDefinitions`).
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/providers/Microsoft.Authorization/accessReviewHistoryDefinitions/{historyDefinitionId}/instances/{instanceId}/generateDownloadUri` — `generateDownloadUri` ([Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp:101](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp#L101)), resolved as `Microsoft.Authorization/accessReviewHistoryDefinitions`
  - POST `/{scope}/providers/Microsoft.Authorization/accessReviewHistoryDefinitions/{historyDefinitionId}/instances/{instanceId}/generateDownloadUri` — `generateDownloadUri` ([Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp:209](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp#L209)), resolved as `Microsoft.Authorization/accessReviewHistoryDefinitions`
- **Bicep:** [authorization/microsoft.authorization/2021-12-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/authorization/microsoft.authorization/2021-12-01-preview/types.md)
