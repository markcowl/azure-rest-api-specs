# marketplace

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟡 Older versions only in swagger  
**Spec service:** `marketplace`  
**Bicep sources (log.out):** `specification/marketplace/resource-manager/Microsoft.Marketplace/Marketplace/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/marketplace/resource-manager/Microsoft.Marketplace/Marketplace` | same-dir | 2025-01-01 | ok |

## Versions

- Bicep api-versions (8): 2020-01-01, 2020-12-01, 2021-06-01, 2021-12-01, 2022-03-01, 2022-09-01, 2023-01-01, 2025-01-01
- TypeSpec versions (1): 2025-01-01
- Compared: 2025-01-01

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 5 | 5 | 4 | 0 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Marketplace/privateStores/collections | * | 1 operation(s) not returned by resolveArmResources: POST PrivateStoreCollectionOperationGroup.post |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Marketplace/privateStores/collections/offers | * | 1 operation(s) not returned by resolveArmResources: POST PrivateStoreCollectionOfferOperationGroup.post |
| minor | [Resource function (list*) not attached](../issues.md#functionmissing) | Microsoft.Marketplace/privateStores/offers | 2025-01-01 | bicep function acknowledgeNotification on Microsoft.Marketplace/privateStores/offers has no POST action/list in TypeSpec resource operations |
| minor | [Readable scopes differ](../issues.md#scopereadable-mismatch) | Microsoft.Marketplace/privateStores/adminRequestApprovals | 2025-01-01 | bicep readable=None; typespec read ops derive Tenant |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 7/8 bicep api-versions have no TypeSpec version (2021-12-01, 2022-03-01, 2022-09-01, 2023-01-01, …) |

## Recommendations

- **Interface operation not associated with any resource** — Use ArmResource* templates scoped to the right resource/parent (or `@armResourceOperations(Resource)`), so the path aligns with a resource instance path.
- **Resource function (list*) not attached** — Model `listKeys`-style POSTs as `ArmResourceActionSync` on the resource interface.
- **Readable scopes differ** — Add missing scoped GET routes (e.g. MG/tenant variants) or check `Extension` vs fixed-scope modeling.
