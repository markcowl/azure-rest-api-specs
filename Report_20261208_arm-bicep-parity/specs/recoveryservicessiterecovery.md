# recoveryservicessiterecovery

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟡 Older versions only in swagger  
**Spec service:** `recoveryservicessiterecovery`  
**Bicep sources (log.out):** `specification/recoveryservicessiterecovery/resource-manager/Microsoft.RecoveryServices/SiteRecovery/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/recoveryservicessiterecovery/resource-manager/Microsoft.RecoveryServices/SiteRecovery` | same-dir | 2025-08-01, 2026-01-01, 2026-02-01, 2026-03-31-preview, 2026-05-01, 2026-05-31-preview, 2026-07-01, 2026-08-31-preview, 2026-10-31-preview, 2026-11-01 | ok |

## Versions

- Bicep api-versions (41): 2016-08-10, 2018-01-10, 2018-07-10, 2021-02-10, 2021-03-01, 2021-04-01, 2021-06-01, 2021-07-01, 2021-08-01, 2021-10-01, 2021-11-01, 2021-12-01, 2022-01-01, 2022-02-01, 2022-03-01, 2022-04-01, 2022-05-01, 2022-08-01, 2022-09-10, 2022-10-01, 2023-01-01, 2023-02-01, 2023-04-01, 2023-06-01, 2023-08-01, 2024-01-01, 2024-02-01, 2024-04-01, 2024-10-01, 2025-01-01, 2025-02-01, 2025-08-01, 2026-01-01, 2026-02-01, 2026-03-31-preview, 2026-05-01, 2026-05-31-preview, 2026-07-01, 2026-08-31-preview, 2026-10-31-preview, 2026-11-01
- TypeSpec versions (10): 2025-08-01, 2026-01-01, 2026-02-01, 2026-03-31-preview, 2026-05-01, 2026-05-31-preview, 2026-07-01, 2026-08-31-preview, 2026-10-31-preview, 2026-11-01
- Compared: 2025-08-01, 2026-01-01, 2026-02-01, 2026-03-31-preview, 2026-05-01, 2026-05-31-preview, 2026-07-01, 2026-08-31-preview, 2026-10-31-preview, 2026-11-01

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 250 | 250 | 250 | 0 | 20 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.RecoveryServices/vaults/replicationFabrics/replicationProtectionContainers/replicationProtectionClusters/recoveryPoints | * | 2 operation(s) not returned by resolveArmResources: GET ClusterRecoveryPointsOperationGroup.get, GET ClusterRecoveryPoints.listByReplicationProtectionCluster |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.RecoveryServices/vaults/replicationVaultSettings | * | 1 operation(s) not returned by resolveArmResources: GET VaultSettings.list |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 31/41 bicep api-versions have no TypeSpec version (2024-04-01, 2024-10-01, 2025-01-01, 2025-02-01, …) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.Compute/virtualMachines | 10 versions (2026-11-01…) | typespec-only resource (Proxy; ops: none) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.RecoveryServices/vaults | 10 versions (2026-11-01…) | typespec-only resource (Proxy; ops: none) |

## Recommendations

- **Interface operation not associated with any resource** — Use ArmResource* templates scoped to the right resource/parent (or `@armResourceOperations(Resource)`), so the path aligns with a resource instance path.
