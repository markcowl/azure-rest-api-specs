# resources_1

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟡 Older versions only in swagger  
**Spec service:** `resources`  
**Bicep sources (log.out):** `specification/resources/resource-manager/Microsoft.Authorization/policy/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/resources/resource-manager/Microsoft.Authorization/policy` | same-dir | 2025-03-01, 2025-11-01, 2025-12-01-preview, 2026-01-01-preview, 2026-06-01, 2026-07-01 | ok |

## Versions

- Bicep api-versions (27): 2015-10-01-preview, 2016-04-01, 2016-12-01, 2017-06-01-preview, 2018-03-01, 2018-05-01, 2019-01-01, 2019-06-01, 2019-09-01, 2020-03-01, 2020-07-01-preview, 2020-09-01, 2021-06-01, 2022-06-01, 2022-07-01-preview, 2022-08-01-preview, 2023-04-01, 2024-04-01, 2024-05-01, 2024-12-01-preview, 2025-01-01, 2025-03-01, 2025-11-01, 2025-12-01-preview, 2026-01-01-preview, 2026-06-01, 2026-07-01
- TypeSpec versions (6): 2025-03-01, 2025-11-01, 2025-12-01-preview, 2026-01-01-preview, 2026-06-01, 2026-07-01
- Compared: 2025-03-01, 2025-11-01, 2025-12-01-preview, 2026-01-01-preview, 2026-06-01, 2026-07-01

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 42 | 42 | 42 | 0 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| major | [Operation dropped by resolveArmResources](../issues.md#libraryoperation-dropped) |  | * | 4 operation(s) not returned by resolveArmResources: GET getById, PUT createById, PATCH updateById, DELETE deleteById |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 21/27 bicep api-versions have no TypeSpec version (2024-04-01, 2024-05-01, 2024-12-01-preview, 2025-01-01, …) |

## Recommendations

- **Operation dropped by resolveArmResources** — typespec-azure: return interface-less ARM operations in `providerOperations`. Spec workaround: move ops into an `interface` (also satisfies `arm-resource-interface-requires-decorator`, currently suppressed).
