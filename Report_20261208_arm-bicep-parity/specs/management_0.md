# management_0

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟡 Older versions only in swagger  
**Spec service:** `management`  
**Bicep sources (log.out):** `specification/management/resource-manager/Microsoft.Management/ManagementGroups/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/management/resource-manager/Microsoft.Management/ManagementGroups` | same-dir | 2023-04-01 | ok |

## Versions

- Bicep api-versions (10): 2017-11-01-preview, 2018-01-01-preview, 2018-03-01-preview, 2019-11-01, 2020-02-01, 2020-05-01, 2020-10-01, 2021-04-01, 2023-04-01, 2024-02-01-preview
- TypeSpec versions (1): 2023-04-01
- Compared: 2023-04-01

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 3 | 3 | 3 | 0 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| major | [Operation dropped by resolveArmResources](../issues.md#libraryoperation-dropped) | Microsoft.Management/checkNameAvailability | * | 1 operation(s) not returned by resolveArmResources: POST checkNameAvailability |
| major | [Operation dropped by resolveArmResources](../issues.md#libraryoperation-dropped) | Microsoft.Management/startTenantBackfill | * | 1 operation(s) not returned by resolveArmResources: POST startTenantBackfill |
| major | [Operation dropped by resolveArmResources](../issues.md#libraryoperation-dropped) | Microsoft.Management/tenantBackfillStatus | * | 1 operation(s) not returned by resolveArmResources: POST tenantBackfillStatus |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 9/10 bicep api-versions have no TypeSpec version (2020-05-01, 2020-10-01, 2021-04-01, 2024-02-01-preview, …) |

## Recommendations

- **Operation dropped by resolveArmResources** — typespec-azure: return interface-less ARM operations in `providerOperations`. Spec workaround: move ops into an `interface` (also satisfies `arm-resource-interface-requires-decorator`, currently suppressed).
