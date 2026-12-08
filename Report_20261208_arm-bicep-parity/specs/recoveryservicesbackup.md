# recoveryservicesbackup

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟡 Older versions only in swagger  
**Spec service:** `recoveryservicesbackup`  
**Bicep sources (log.out):** `specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup` | same-dir | 2025-02-01, 2025-08-01, 2026-01-01, 2026-01-31-preview, 2026-02-01, 2026-03-31-preview, 2026-05-01, 2026-05-31-preview, 2026-07-01, 2026-08-01, 2026-08-31-preview, 2026-10-01, 2026-10-31-preview, 2026-11-01 | ok |

## Versions

- Bicep api-versions (59): 2016-06-01, 2016-12-01, 2017-07-01, 2018-12-20, 2019-05-13, 2019-06-15, 2020-02-02, 2020-07-01, 2020-10-01, 2020-12-01, 2021-01-01, 2021-02-01, 2021-02-01-preview, 2021-02-10, 2021-03-01, 2021-04-01, 2021-06-01, 2021-07-01, 2021-08-01, 2021-10-01, 2021-11-15, 2021-12-01, 2022-01-01, 2022-02-01, 2022-03-01, 2022-04-01, 2022-06-01-preview, 2022-09-01-preview, 2022-09-30-preview, 2022-10-01, 2023-01-01, 2023-01-15, 2023-02-01, 2023-04-01, 2023-06-01, 2023-08-01, 2024-01-01, 2024-02-01, 2024-04-01, 2024-04-30-preview, 2024-07-30-preview, 2024-10-01, 2024-11-01-preview, 2025-01-01, 2025-02-01, 2025-02-28-preview, 2025-08-01, 2026-01-01, 2026-01-31-preview, 2026-02-01, 2026-03-31-preview, 2026-05-01, 2026-05-31-preview, 2026-07-01, 2026-08-01, 2026-08-31-preview, 2026-10-01, 2026-10-31-preview, 2026-11-01
- TypeSpec versions (14): 2025-02-01, 2025-08-01, 2026-01-01, 2026-01-31-preview, 2026-02-01, 2026-03-31-preview, 2026-05-01, 2026-05-31-preview, 2026-07-01, 2026-08-01, 2026-08-31-preview, 2026-10-01, 2026-10-31-preview, 2026-11-01
- Compared: 2025-02-01, 2025-08-01, 2026-01-01, 2026-01-31-preview, 2026-02-01, 2026-03-31-preview, 2026-05-01, 2026-05-31-preview, 2026-07-01, 2026-08-01, 2026-08-31-preview, 2026-10-01, 2026-10-31-preview, 2026-11-01

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 236 | 236 | 232 | 0 | 116 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings/backupFabrics/getRecoveryPoints | * | 1 operation(s) not returned by resolveArmResources: POST RecoveryPointsFromCrossTenantVault.list |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings/backupFabrics/operationsStatus | * | 1 operation(s) not returned by resolveArmResources: GET BulkRestoreOperationStatusesFromCrossTenantVault.get |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings/backupFabrics/preCheckRestore | * | 1 operation(s) not returned by resolveArmResources: POST BulkRestoresFromCrossTenantVault.preCheck |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings/backupFabrics/protectionContainers/protectedItems/operationsStatus | * | 1 operation(s) not returned by resolveArmResources: GET ProtectedItemOperationStatusesFromCrossTenantVault.get |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings/backupFabrics/restore | * | 1 operation(s) not returned by resolveArmResources: POST BulkRestoresFromCrossTenantVault.trigger |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings/backupFabrics/validateBulkRestoreOperationsStatus | * | 1 operation(s) not returned by resolveArmResources: GET BulkRestorePreCheckOperationStatusesFromCrossTenantVault.get |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings/backupValidateOperationsStatuses | * | 1 operation(s) not returned by resolveArmResources: GET ValidateOperationStatusFromCrossTenantVault.get |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings/vaultCredentials/operationStatus | * | 1 operation(s) not returned by resolveArmResources: GET CrossTenantVaultCredentialOperationStatuses.get |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappingStatus | * | 1 operation(s) not returned by resolveArmResources: POST CrossTenantVaultMappingStatus.check |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.RecoveryServices/vaults/backupJobs/{operationId} | * | 1 operation(s) not returned by resolveArmResources: GET ExportJobsOperationResults.get |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.RecoveryServices/vaults/backupPolicies/operations | * | 1 operation(s) not returned by resolveArmResources: GET ProtectionPolicyOperationStatuses.get |
| minor | [Resource function (list*) not attached](../issues.md#functionmissing) | Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings/vaultCredentials | 4 versions (2026-10-31-preview…) | bicep function generate on Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings/vaultCredentials has no POST action/list in TypeSpec resource operations |
| minor | [`properties` bag differs](../issues.md#modelproperties-bag) | Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings/vaultCredentials/operationResults | 4 versions (2026-10-31-preview…) | missing: aadaudience, aadauthority, aadtenantid, authtype, azuremanagementendpointaudience, certificate, friendlyname, issuer, resourceid, serviceprincipalclientid, serviceprincipalobjectid, serviceresourceid…; extra: createdtime, mappingname, resourceguardoperationrequests, sourcetenantid, sourcevaultid |
| minor | [TypeSpec-only GET-only resource](../issues.md#resourceextra-read-only) | Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings/backupFabrics/recoveryPointOperationResults | 2026-08-31-preview, 2026-10-31-preview | typespec-only resource (Tracked; ops: read) |
| minor | [TypeSpec-only GET-only resource](../issues.md#resourceextra-read-only) | Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings/backupValidateOperationResults | 4 versions (2026-10-31-preview…) | typespec-only resource (Proxy; ops: read) |
| minor | [TypeSpec-only GET-only resource](../issues.md#resourceextra-read-only) | Microsoft.RecoveryServices/vaults/backupFabrics/protectionContainers/protectedItems/operationsStatus | 14 versions (2026-11-01…) | typespec-only resource (Tracked; ops: read) |
| minor | [TypeSpec-only GET-only resource](../issues.md#resourceextra-read-only) | Microsoft.RecoveryServices/vaults/backupJobs/operationResults | 14 versions (2026-11-01…) | typespec-only resource (Tracked; ops: read) |
| minor | [TypeSpec-only GET-only resource](../issues.md#resourceextra-read-only) | Microsoft.RecoveryServices/vaults/backupstorageconfig/operationResults | 14 versions (2026-11-01…) | typespec-only resource (Tracked; ops: read) |
| minor | [TypeSpec-only GET-only resource](../issues.md#resourceextra-read-only) | Microsoft.RecoveryServices/vaults/backupstorageconfig/operationStatus | 14 versions (2026-11-01…) | typespec-only resource (Tracked; ops: read) |
| minor | [TypeSpec-only GET-only resource](../issues.md#resourceextra-read-only) | Microsoft.RecoveryServices/vaults/privateEndpointConnections/operationsStatus | 14 versions (2026-11-01…) | typespec-only resource (Tracked; ops: read) |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 45/59 bicep api-versions have no TypeSpec version (2024-10-01, 2024-11-01-preview, 2025-01-01, 2025-02-28-preview, …) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.RecoveryServices/vaults | 14 versions (2026-11-01…) | typespec-only resource (Proxy; ops: none) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings/backupFabrics | 4 versions (2026-10-31-preview…) | typespec-only resource (Proxy; ops: none) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings/backupFabrics/protectionContainers | 4 versions (2026-10-31-preview…) | typespec-only resource (Proxy; ops: none) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings/vaultCredentials | 4 versions (2026-10-31-preview…) | typespec-only resource (Proxy; ops: none) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.RecoveryServices/vaults/backupFabrics | 14 versions (2026-11-01…) | typespec-only resource (Proxy; ops: none) |

## Recommendations

- **Interface operation not associated with any resource** — Use ArmResource* templates scoped to the right resource/parent (or `@armResourceOperations(Resource)`), so the path aligns with a resource instance path.
- **Resource function (list*) not attached** — Model `listKeys`-style POSTs as `ArmResourceActionSync` on the resource interface.
- **`properties` bag differs** — Check @added/@removed versioning, `@visibility` and polymorphic bags.
- **TypeSpec-only GET-only resource** — Filter: emit GET-only types only when the model is a true ARM resource envelope. Long term, avoid modeling operation-status endpoints as resources (use LRO headers / non-resource operations).
