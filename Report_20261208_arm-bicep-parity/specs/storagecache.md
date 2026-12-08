# storagecache

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟡 Older versions only in swagger  
**Spec service:** `storagecache`  
**Bicep sources (log.out):** `specification/storagecache/resource-manager/Microsoft.StorageCache/StorageCache/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/storagecache/resource-manager/Microsoft.StorageCache/StorageCache` | same-dir | 2026-01-01, 2026-08-01 | ok |

## Versions

- Bicep api-versions (18): 2019-08-01-preview, 2019-11-01, 2020-03-01, 2020-10-01, 2021-03-01, 2021-05-01, 2021-09-01, 2022-01-01, 2022-05-01, 2023-01-01, 2023-03-01-preview, 2023-05-01, 2023-11-01-preview, 2024-03-01, 2024-07-01, 2025-07-01, 2026-01-01, 2026-08-01
- TypeSpec versions (2): 2026-01-01, 2026-08-01
- Compared: 2026-01-01, 2026-08-01

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 15 | 15 | 15 | 0 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| major | [Operation dropped by resolveArmResources](../issues.md#libraryoperation-dropped) | Microsoft.StorageCache/checkAmlFSSubnets | * | 1 operation(s) not returned by resolveArmResources: POST checkAmlFSSubnets |
| major | [Operation dropped by resolveArmResources](../issues.md#libraryoperation-dropped) | Microsoft.StorageCache/getRequiredAmlFSSubnetsSize | * | 1 operation(s) not returned by resolveArmResources: POST getRequiredAmlFSSubnetsSize |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 16/18 bicep api-versions have no TypeSpec version (2023-11-01-preview, 2024-03-01, 2024-07-01, 2025-07-01, …) |

## Recommendations

- **Operation dropped by resolveArmResources** — typespec-azure: return interface-less ARM operations in `providerOperations`. Spec workaround: move ops into an `interface` (also satisfies `arm-resource-interface-requires-decorator`, currently suppressed).
