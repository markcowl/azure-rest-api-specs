# marketplace › Microsoft.Marketplace/Marketplace

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/marketplace/resource-manager/Microsoft.Marketplace/Marketplace](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/marketplace/resource-manager/Microsoft.Marketplace/Marketplace)
- **Bicep folders:** `marketplace`
- **TypeSpec issues:** 2 (2 needing work) · **complexity:** 🟡 moderate · **via PORO:** 0 fixed, 0 related, 0 rule gap · **Bicep-specific:** 2

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Deployment scopes differ](#scope) | 1 | 🟢 simple |
| [Action attached to an ancestor resource (path has an unmodeled resource)](#generator-function-owner) | 1 | 🟡 moderate |

<a id="scope"></a>
## Deployment scopes differ (1)

<a id="scope-1"></a>
#### 1. `Microsoft.Marketplace/privateStores/adminRequestApprovals`

- **Fix type:** [Deployment scopes differ](../fix-guide.md#scope) · size 🟢 simple
- **Verdict:** Needs further research — TypeSpec reads at a scope Bicep does not expose; check how the Bicep generator derives readable scopes.
  - GET `Microsoft.Marketplace/privateStores/{privateStoreId}/adminRequestApprovals/{adminRequestApprovalId}` is decorated `@armResourceRead` on registered resource `AdminRequestApprovalsResource` in an `@armResourceOperations` interface, yet resolveArmResources returns it on `Microsoft.Marketplace/privateStores/adminRequestApprovals`.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2025-01-01
- **Problem:** bicep readable=None; typespec read ops derive Tenant
- **Fix:** The set of scopes (tenant / management group / subscription / resource group / extension) at which TypeSpec declares GET or PUT differs from Bicep. Add the missing scope-specific operations (or `@scopes`/extension templates), or remove ones the swagger doesn't have.
- **Sources:** [Microsoft.Marketplace/Marketplace/AdminRequestApprovalsResource.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/marketplace/resource-manager/Microsoft.Marketplace/Marketplace/AdminRequestApprovalsResource.tsp#L14) · [Microsoft.Marketplace/Marketplace/AdminRequestApprovalsResource.tsp:32](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/marketplace/resource-manager/Microsoft.Marketplace/Marketplace/AdminRequestApprovalsResource.tsp#L32) · [Microsoft.Marketplace/Marketplace/AdminRequestApprovalsResource.tsp:47](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/marketplace/resource-manager/Microsoft.Marketplace/Marketplace/AdminRequestApprovalsResource.tsp#L47)
- **Bicep:** [marketplace/microsoft.marketplace/2025-01-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/marketplace/microsoft.marketplace/2025-01-01/types.md)

<a id="generator-function-owner"></a>
## Action attached to an ancestor resource (path has an unmodeled resource) (1)

<a id="generator-function-owner-2"></a>
#### 2. `Microsoft.Marketplace/privateStores/offers`

- **Fix type:** [Action attached to an ancestor resource (path has an unmodeled resource)](../fix-guide.md#generator-function-owner) · size 🟡 moderate
- **Verdict:** TypeSpec encoding (API-neutral) — The action is attached to an ancestor resource; Bicep attaches it to the type parsed from the action path, which TypeSpec does not model as a resource. · cause: Action path has resource segments between the decorated resource and the action (proposed: action-path-matches-resource)
  - POST `Microsoft.Marketplace/privateStores/{privateStoreId}/offers/{offerId}/acknowledgeNotification` is an action on `PrivateStore` (`Microsoft.Marketplace/privateStores/{privateStoreId}`), but the action path has extra segments `/offers/{offerId}` that are not modeled as a resource.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2025-01-01
- **Problem:** Bicep function `acknowledgeNotification` on `Microsoft.Marketplace/privateStores/offers`: the POST exists in TypeSpec but is an action on `Microsoft.Marketplace/privateStores`.
- **Fix:** Generator mapping: attach Bicep functions to the type parsed from the action's path (`Microsoft.Marketplace/privateStores/offers`, not a Bicep resource), not to the resource whose interface declares the action (`Microsoft.Marketplace/privateStores`).
- **TypeSpec operations on this type's paths:**
  - POST `/providers/Microsoft.Marketplace/privateStores/{privateStoreId}/offers/{offerId}/acknowledgeNotification` — `acknowledgeOfferNotification` ([Microsoft.Marketplace/Marketplace/PrivateStore.tsp:174](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/marketplace/resource-manager/Microsoft.Marketplace/Marketplace/PrivateStore.tsp#L174)), resolved as `Microsoft.Marketplace/privateStores`
- **Bicep:** [marketplace/microsoft.marketplace/2025-01-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/marketplace/microsoft.marketplace/2025-01-01/types.md)
