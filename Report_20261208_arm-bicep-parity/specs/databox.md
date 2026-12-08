# databox

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟡 Older versions only in swagger  
**Spec service:** `databox`  
**Bicep sources (log.out):** `specification/databox/resource-manager/Microsoft.DataBox/DataBox/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/databox/resource-manager/Microsoft.DataBox/DataBox` | same-dir | 2025-07-01 | ok |

## Versions

- Bicep api-versions (18): 2018-01-01, 2019-09-01, 2020-04-01, 2020-11-01, 2021-03-01, 2021-05-01, 2021-08-01-preview, 2021-12-01, 2022-02-01, 2022-09-01, 2022-10-01, 2022-12-01, 2023-03-01, 2023-12-01, 2024-02-01-preview, 2024-03-01-preview, 2025-02-01, 2025-07-01
- TypeSpec versions (1): 2025-07-01
- Compared: 2025-07-01

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 1 | 1 | 1 | 0 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| major | [Operation dropped by resolveArmResources](../issues.md#libraryoperation-dropped) | Microsoft.DataBox/jobs/mitigate | * | 1 operation(s) not returned by resolveArmResources: POST mitigate |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 17/18 bicep api-versions have no TypeSpec version (2023-12-01, 2024-02-01-preview, 2024-03-01-preview, 2025-02-01, …) |

## Recommendations

- **Operation dropped by resolveArmResources** — typespec-azure: return interface-less ARM operations in `providerOperations`. Spec workaround: move ops into an `interface` (also satisfies `arm-resource-interface-requires-decorator`, currently suppressed).
