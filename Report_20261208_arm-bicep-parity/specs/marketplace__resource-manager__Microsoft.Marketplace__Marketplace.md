# marketplace › Microsoft.Marketplace/Marketplace

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/marketplace/resource-manager/Microsoft.Marketplace/Marketplace](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/marketplace/resource-manager/Microsoft.Marketplace/Marketplace)
- **Bicep folders:** `marketplace`
- **Issues:** 1 · **estimated effort:** 4 h

| Fix type | Issues | Effort |
| --- | --- | --- |
| [Deployment scopes differ](#scope) | 1 | 4 h |

<a id="scope"></a>
## Deployment scopes differ (1)

<a id="scope-1"></a>
#### 1. `Microsoft.Marketplace/privateStores/adminRequestApprovals`

- **Fix type:** [Deployment scopes differ](../fix-guide.md#scope) · effort ≈ 4 h
- **Bicep api-versions:** 2025-01-01
- **Problem:** bicep readable=None; typespec read ops derive Tenant
- **Fix:** The set of scopes (tenant / management group / subscription / resource group / extension) at which TypeSpec declares GET or PUT differs from Bicep. Add the missing scope-specific operations (or `@scopes`/extension templates), or remove ones the swagger doesn't have.
- **Sources:** [Microsoft.Marketplace/Marketplace/AdminRequestApprovalsResource.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/marketplace/resource-manager/Microsoft.Marketplace/Marketplace/AdminRequestApprovalsResource.tsp#L14) · [Microsoft.Marketplace/Marketplace/AdminRequestApprovalsResource.tsp:32](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/marketplace/resource-manager/Microsoft.Marketplace/Marketplace/AdminRequestApprovalsResource.tsp#L32) · [Microsoft.Marketplace/Marketplace/AdminRequestApprovalsResource.tsp:47](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/marketplace/resource-manager/Microsoft.Marketplace/Marketplace/AdminRequestApprovalsResource.tsp#L47)
- **Bicep:** [marketplace/microsoft.marketplace/2025-01-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/marketplace/microsoft.marketplace/2025-01-01/types.md)
