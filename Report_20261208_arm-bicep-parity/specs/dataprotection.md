# dataprotection

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟠 Resource gaps  
**Spec service:** `dataprotection`  
**Bicep sources (log.out):** `specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection` | same-dir | 2025-07-01, 2025-09-01, 2026-03-01, 2026-04-01-preview, 2026-06-01, 2026-07-01, 2026-08-31-preview | ok |

## Versions

- Bicep api-versions (35): 2021-01-01, 2021-02-01-preview, 2021-06-01-preview, 2021-07-01, 2021-10-01-preview, 2021-12-01-preview, 2022-01-01, 2022-02-01-preview, 2022-03-01, 2022-03-31-preview, 2022-04-01, 2022-05-01, 2022-09-01-preview, 2022-10-01-preview, 2022-11-01-preview, 2022-12-01, 2023-01-01, 2023-04-01-preview, 2023-05-01, 2023-06-01-preview, 2023-08-01-preview, 2023-11-01, 2023-12-01, 2024-02-01-preview, 2024-03-01, 2024-04-01, 2025-01-01, 2025-02-01, 2025-07-01, 2025-09-01, 2026-03-01, 2026-04-01-preview, 2026-06-01, 2026-07-01, 2026-08-31-preview
- TypeSpec versions (7): 2025-07-01, 2025-09-01, 2026-03-01, 2026-04-01-preview, 2026-06-01, 2026-07-01, 2026-08-31-preview
- Compared: 2025-07-01, 2025-09-01, 2026-03-01, 2026-04-01-preview, 2026-06-01, 2026-07-01, 2026-08-31-preview

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 122 | 80 | 80 | 42 | 13 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.DataProtection/resourceGuards/deleteProtectedItemRequests | 7 versions (2026-08-31-preview…) | bicep resource has operations in TypeSpec (operation GET getDefaultDeleteProtectedItemRequestsObject dropped by resolveArmResources) but resolveArmResources does not return it as a resource |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.DataProtection/resourceGuards/deleteResourceGuardProxyRequests | 7 versions (2026-08-31-preview…) | bicep resource has operations in TypeSpec (operation GET getDefaultDeleteResourceGuardProxyRequestsObject dropped by resolveArmResources) but resolveArmResources does not return it as a resource |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.DataProtection/resourceGuards/disableSoftDeleteRequests | 7 versions (2026-08-31-preview…) | bicep resource has operations in TypeSpec (operation GET getDefaultDisableSoftDeleteRequestsObject dropped by resolveArmResources) but resolveArmResources does not return it as a resource |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.DataProtection/resourceGuards/getBackupSecurityPINRequests | 7 versions (2026-08-31-preview…) | bicep resource has operations in TypeSpec (operation GET getDefaultBackupSecurityPINRequestsObject dropped by resolveArmResources) but resolveArmResources does not return it as a resource |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.DataProtection/resourceGuards/updateProtectedItemRequests | 7 versions (2026-08-31-preview…) | bicep resource has operations in TypeSpec (operation GET getDefaultUpdateProtectedItemRequestsObject dropped by resolveArmResources) but resolveArmResources does not return it as a resource |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.DataProtection/resourceGuards/updateProtectionPolicyRequests | 7 versions (2026-08-31-preview…) | bicep resource has operations in TypeSpec (operation GET getDefaultUpdateProtectionPolicyRequestsObject dropped by resolveArmResources) but resolveArmResources does not return it as a resource |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.DataProtection/backupVaults/backupInstances/resumeProtectionPreview | * | 1 operation(s) not returned by resolveArmResources: POST BackupInstanceResources.resumeProtectionPreview |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.DataProtection/backupVaults/backupJobs/{operationId} | * | 1 operation(s) not returned by resolveArmResources: GET BackupVaultResources.exportJobsOperationResultGet |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.DataProtection/backupVaults/crossTenantVaultMappings/backupInstances/findRestorableTimeRanges | * | 1 operation(s) not returned by resolveArmResources: POST RestorableTimeRangesFromDppCrossTenantVault.find |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.DataProtection/backupVaults/crossTenantVaultMappings/backupInstances/operationResults | * | 1 operation(s) not returned by resolveArmResources: GET BackupInstanceOperationResultFromDppCrossTenantVault.get |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.DataProtection/backupVaults/crossTenantVaultMappings/backupInstances/operationStatus | * | 1 operation(s) not returned by resolveArmResources: GET BackupInstanceOperationStatusFromDppCrossTenantVault.get |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.DataProtection/backupVaults/crossTenantVaultMappings/backupInstances/restore | * | 1 operation(s) not returned by resolveArmResources: POST RestoresFromDppCrossTenantVault.trigger |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.DataProtection/backupVaults/crossTenantVaultMappings/backupInstances/validateRestore | * | 1 operation(s) not returned by resolveArmResources: POST ValidateRestoreFromDppCrossTenantVault.trigger |
| minor | [TypeSpec-only GET-only resource](../issues.md#resourceextra-read-only) | Microsoft.DataProtection/backupVaults/operationStatus | 7 versions (2026-08-31-preview…) | typespec-only resource (Tracked; ops: read) |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 28/35 bicep api-versions have no TypeSpec version (2024-03-01, 2024-04-01, 2025-01-01, 2025-02-01, …) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.DataProtection/locations | 6 versions (2026-08-31-preview…) | typespec-only resource (Proxy; ops: none) |

## Recommendations

- **Operations exist but no ARM resource is resolved** — Model as a resource (`@armResourceOperations` interface over TrackedResource/ProxyResource/ExtensionResource with `ArmResourceRead`/`ArmResourceCreateOrReplace*`).
- **Interface operation not associated with any resource** — Use ArmResource* templates scoped to the right resource/parent (or `@armResourceOperations(Resource)`), so the path aligns with a resource instance path.
- **TypeSpec-only GET-only resource** — Filter: emit GET-only types only when the model is a true ARM resource envelope. Long term, avoid modeling operation-status endpoints as resources (use LRO headers / non-resource operations).
