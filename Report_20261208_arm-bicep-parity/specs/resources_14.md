# resources_14

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟡 Older versions only in swagger  
**Spec service:** `resources`  
**Bicep sources (log.out):** `specification/resources/resource-manager/Microsoft.Resources/subscriptions/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/resources/resource-manager/Microsoft.Resources/subscriptions` | same-dir | 2022-12-01 | ok |

## Versions

- Bicep api-versions (8): 2015-11-01, 2016-06-01, 2018-06-01, 2019-06-01, 2019-11-01, 2020-01-01, 2021-01-01, 2022-12-01
- TypeSpec versions (1): 2022-12-01
- Compared: 2022-12-01

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 0 | 0 | 0 | 0 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| major | [Operation dropped by resolveArmResources](../issues.md#libraryoperation-dropped) | Microsoft.Resources/checkResourceName | * | 1 operation(s) not returned by resolveArmResources: POST checkResourceName |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 7/8 bicep api-versions have no TypeSpec version (2019-06-01, 2019-11-01, 2020-01-01, 2021-01-01, …) |

## Recommendations

- **Operation dropped by resolveArmResources** — typespec-azure: return interface-less ARM operations in `providerOperations`. Spec workaround: move ops into an `interface` (also satisfies `arm-resource-interface-requires-decorator`, currently suppressed).
