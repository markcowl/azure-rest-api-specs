# resourcegraph

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟡 Older versions only in swagger  
**Spec service:** `resourcegraph`  
**Bicep sources (log.out):** `specification/resourcegraph/resource-manager/Microsoft.ResourceGraph/ResourceGraph/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/resourcegraph/resource-manager/Microsoft.ResourceGraph/ResourceGraph/GraphQueryApi` | descendant | 2024-04-01 | ok |
| `specification/resourcegraph/resource-manager/Microsoft.ResourceGraph/ResourceGraph/OnboardingApi` | descendant | 2026-05-01-preview | ok |
| `specification/resourcegraph/resource-manager/Microsoft.ResourceGraph/ResourceGraph/ResourceChanges` | descendant | 2020-09-01-preview | ok |
| `specification/resourcegraph/resource-manager/Microsoft.ResourceGraph/ResourceGraph/ResourceGraphApi` | descendant | 2024-04-01 | ok |
| `specification/resourcegraph/resource-manager/Microsoft.ResourceGraph/ResourceGraph/ResourceHistory` | descendant | 2021-06-01-preview | ok |

## Versions

- Bicep api-versions (10): 2018-09-01-preview, 2019-04-01, 2020-04-01-preview, 2020-09-01-preview, 2021-03-01, 2021-06-01-preview, 2022-10-01, 2023-09-01-preview, 2024-04-01, 2026-05-01-preview
- TypeSpec versions (4): 2020-09-01-preview, 2021-06-01-preview, 2024-04-01, 2026-05-01-preview
- Compared: 2020-09-01-preview, 2021-06-01-preview, 2024-04-01, 2026-05-01-preview

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 11 | 11 | 11 | 0 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| major | [Operation dropped by resolveArmResources](../issues.md#libraryoperation-dropped) | Microsoft.ResourceGraph/resources | * | 1 operation(s) not returned by resolveArmResources: POST resources |
| major | [Operation dropped by resolveArmResources](../issues.md#libraryoperation-dropped) | Microsoft.ThisWillBeReplaced/resourceChangeDetails | * | 1 operation(s) not returned by resolveArmResources: POST resourceChangeDetails |
| major | [Operation dropped by resolveArmResources](../issues.md#libraryoperation-dropped) | Microsoft.ThisWillBeReplaced/resourceChanges | * | 1 operation(s) not returned by resolveArmResources: POST resourceChanges |
| major | [Operation dropped by resolveArmResources](../issues.md#libraryoperation-dropped) | Microsoft.ThisWillBeReplaced/resourcesHistory | * | 1 operation(s) not returned by resolveArmResources: POST resourcesHistory |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 6/10 bicep api-versions have no TypeSpec version (2020-04-01-preview, 2021-03-01, 2022-10-01, 2023-09-01-preview, …) |

## Recommendations

- **Operation dropped by resolveArmResources** — typespec-azure: return interface-less ARM operations in `providerOperations`. Spec workaround: move ops into an `interface` (also satisfies `arm-resource-interface-requires-decorator`, currently suppressed).
