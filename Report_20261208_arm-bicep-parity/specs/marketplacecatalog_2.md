# marketplacecatalog_2

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** ✅ Complete  
**Spec service:** `marketplacecatalog`  
**Bicep sources (log.out):** `specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products` | same-dir | 2025-05-01 | ok |

## Versions

- Bicep api-versions (0): none
- TypeSpec versions (1): 2025-05-01
- Compared: none

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 0 | 0 | 0 | 0 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Marketplace/products | * | 1 operation(s) not returned by resolveArmResources: GET ProductList.listByTenant |

## Recommendations

- **Interface operation not associated with any resource** — Use ArmResource* templates scoped to the right resource/parent (or `@armResourceOperations(Resource)`), so the path aligns with a resource instance path.
