# batch

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟡 Older versions only in swagger  
**Spec service:** `batch`  
**Bicep sources (log.out):** `specification/batch/resource-manager/Microsoft.Batch/Batch/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/batch/resource-manager/Microsoft.Batch/Batch` | same-dir | 2024-07-01, 2025-06-01, 2026-10-01 | ok |

## Versions

- Bicep api-versions (21): 2015-12-01, 2017-01-01, 2017-05-01, 2017-09-01, 2018-12-01, 2019-04-01, 2019-08-01, 2020-03-01, 2020-05-01, 2020-09-01, 2021-01-01, 2021-06-01, 2022-01-01, 2022-06-01, 2022-10-01, 2023-05-01, 2023-11-01, 2024-02-01, 2024-07-01, 2025-06-01, 2026-10-01
- TypeSpec versions (3): 2024-07-01, 2025-06-01, 2026-10-01
- Compared: 2024-07-01, 2025-06-01, 2026-10-01

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 25 | 25 | 25 | 0 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Batch/batchAccounts/networkSecurityPerimeterConfigurations/reconcile | * | 1 operation(s) not returned by resolveArmResources: POST NetworkSecurityPerimeterConfigurations.reconcileConfiguration |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 18/21 bicep api-versions have no TypeSpec version (2022-10-01, 2023-05-01, 2023-11-01, 2024-02-01, …) |

## Recommendations

- **Interface operation not associated with any resource** — Use ArmResource* templates scoped to the right resource/parent (or `@armResourceOperations(Resource)`), so the path aligns with a resource instance path.
