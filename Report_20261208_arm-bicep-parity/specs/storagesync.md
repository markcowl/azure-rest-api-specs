# storagesync

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟡 Older versions only in swagger  
**Spec service:** `storagesync`  
**Bicep sources (log.out):** `specification/storagesync/resource-manager/Microsoft.StorageSync/StorageSync/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/storagesync/resource-manager/Microsoft.StorageSync/StorageSync` | same-dir | 2022-09-01, 2025-12-01 | ok |

## Versions

- Bicep api-versions (13): 2017-06-05-preview, 2018-04-02, 2018-07-01, 2018-10-01, 2019-02-01, 2019-03-01, 2019-06-01, 2019-10-01, 2020-03-01, 2020-09-01, 2022-06-01, 2022-09-01, 2025-12-01
- TypeSpec versions (2): 2022-09-01, 2025-12-01
- Compared: 2022-09-01, 2025-12-01

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 14 | 14 | 12 | 0 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| major | [Operation dropped by resolveArmResources](../issues.md#libraryoperation-dropped) | Microsoft.StorageSync/locations/operations | * | 1 operation(s) not returned by resolveArmResources: GET locationOperationStatusGet |
| minor | [`properties` bag differs](../issues.md#modelproperties-bag) | Microsoft.StorageSync/storageSyncServices/syncGroups | 2022-09-01, 2025-12-01 | extra: syncgroupstatus, uniqueid |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 11/13 bicep api-versions have no TypeSpec version (2019-10-01, 2020-03-01, 2020-09-01, 2022-06-01, …) |

## Recommendations

- **Operation dropped by resolveArmResources** — typespec-azure: return interface-less ARM operations in `providerOperations`. Spec workaround: move ops into an `interface` (also satisfies `arm-resource-interface-requires-decorator`, currently suppressed).
- **`properties` bag differs** — Check @added/@removed versioning, `@visibility` and polymorphic bags.
