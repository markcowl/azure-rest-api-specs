# recoveryservicesbackup › Microsoft.RecoveryServices/RecoveryServicesBackup

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup)
- **Bicep folders:** `recoveryservicesbackup`
- **Issues:** 5 · **estimated effort:** 6 h

| Fix type | Issues | Effort |
| --- | --- | --- |
| [Resource body properties differ](#properties) | 1 | 2 h |
| [list* function not a resource action](#list-function) | 4 | 4 h |

<a id="properties"></a>
## Resource body properties differ (1)

<a id="properties-1"></a>
#### 1. `Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings/vaultCredentials/operationResults`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · effort ≈ 2 h
- **Bicep api-versions:** 2026-03-31-preview, 2026-05-31-preview, 2026-08-31-preview, 2026-10-31-preview
- **Problem:** missing in typespec: aadaudience, aadauthority, aadtenantid, authtype, azuremanagementendpointaudience, certificate, friendlyname, issuer, resourceid, serviceprincipalclientid, serviceprincipalobjectid, serviceresourceid, subject, thumbprint, validfrom, validto; extra in typespec: createdtime, mappingname, resourceguardoperationrequests, sourcetenantid, sourcevaultid
- **Fix:** The `properties` bag differs for these versions. Check `@added`/`@removed`/`@renamedFrom` on the listed properties and flattened/inherited models so the version projection matches the swagger for that version.
- **Sources:** [Microsoft.RecoveryServices/RecoveryServicesBackup/CrossTenantVaultMappingResource.tsp:24](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/CrossTenantVaultMappingResource.tsp#L24)
- **Bicep:** [recoveryservicesbackup/microsoft.recoveryservices/2026-03-31-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservicesbackup/microsoft.recoveryservices/2026-03-31-preview/types.md) · [recoveryservicesbackup/microsoft.recoveryservices/2026-05-31-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservicesbackup/microsoft.recoveryservices/2026-05-31-preview/types.md) · [recoveryservicesbackup/microsoft.recoveryservices/2026-08-31-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservicesbackup/microsoft.recoveryservices/2026-08-31-preview/types.md) · [recoveryservicesbackup/microsoft.recoveryservices/2026-10-31-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservicesbackup/microsoft.recoveryservices/2026-10-31-preview/types.md)

<a id="list-function"></a>
## list* function not a resource action (4)

<a id="list-function-2"></a>
#### 2. `Microsoft.RecoveryServices/vaults`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · effort ≈ 1 h
- **Bicep api-versions:** 2026-03-31-preview, 2026-05-31-preview, 2026-08-31-preview, 2026-10-31-preview
- **Problem:** Bicep function `backupCrossTenantVaultMappingStatus` on `Microsoft.RecoveryServices/vaults`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Declare the POST on `Microsoft.RecoveryServices/vaults`'s `@armResourceOperations` interface with `ArmResourceActionSync<>` (or `@armResourceAction`) so it becomes a resource action.
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupCrossTenantVaultMappingStatus` — `check` ([Microsoft.RecoveryServices/RecoveryServicesBackup/CrossTenantVaultMappingResource.tsp:115](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/CrossTenantVaultMappingResource.tsp#L115)), resolved as **not in resolver output**
- **Bicep:** [recoveryservicesbackup/microsoft.recoveryservices/2026-03-31-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservicesbackup/microsoft.recoveryservices/2026-03-31-preview/types.md) · [recoveryservicesbackup/microsoft.recoveryservices/2026-05-31-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservicesbackup/microsoft.recoveryservices/2026-05-31-preview/types.md) · [recoveryservicesbackup/microsoft.recoveryservices/2026-08-31-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservicesbackup/microsoft.recoveryservices/2026-08-31-preview/types.md) · [recoveryservicesbackup/microsoft.recoveryservices/2026-10-31-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservicesbackup/microsoft.recoveryservices/2026-10-31-preview/types.md)

<a id="list-function-3"></a>
#### 3. `Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings/backupFabrics`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · effort ≈ 1 h
- **Bicep api-versions:** 2026-08-31-preview, 2026-10-31-preview
- **Problem:** Bicep function `getRecoveryPoints` on `Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings/backupFabrics`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Declare the POST on `Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings/backupFabrics`'s `@armResourceOperations` interface with `ArmResourceActionSync<>` (or `@armResourceAction`) so it becomes a resource action.
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupCrossTenantVaultMappings/{crossTenantVaultMappingName}/backupFabrics/{fabricName}/getRecoveryPoints` — `list` ([Microsoft.RecoveryServices/RecoveryServicesBackup/CrossTenantVaultMappingResource.tsp:477](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/CrossTenantVaultMappingResource.tsp#L477)), resolved as **not in resolver output**
- **Bicep:** [recoveryservicesbackup/microsoft.recoveryservices/2026-08-31-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservicesbackup/microsoft.recoveryservices/2026-08-31-preview/types.md) · [recoveryservicesbackup/microsoft.recoveryservices/2026-10-31-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservicesbackup/microsoft.recoveryservices/2026-10-31-preview/types.md)

<a id="list-function-4"></a>
#### 4. `Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings/backupFabrics`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · effort ≈ 1 h
- **Bicep api-versions:** 2026-08-31-preview, 2026-10-31-preview
- **Problem:** Bicep function `preCheckRestore` on `Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings/backupFabrics`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Declare the POST on `Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings/backupFabrics`'s `@armResourceOperations` interface with `ArmResourceActionSync<>` (or `@armResourceAction`) so it becomes a resource action.
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupCrossTenantVaultMappings/{crossTenantVaultMappingName}/backupFabrics/{fabricName}/preCheckRestore` — `preCheck` ([Microsoft.RecoveryServices/RecoveryServicesBackup/CrossTenantVaultMappingResource.tsp:450](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/CrossTenantVaultMappingResource.tsp#L450)), resolved as **not in resolver output**
- **Bicep:** [recoveryservicesbackup/microsoft.recoveryservices/2026-08-31-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservicesbackup/microsoft.recoveryservices/2026-08-31-preview/types.md) · [recoveryservicesbackup/microsoft.recoveryservices/2026-10-31-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservicesbackup/microsoft.recoveryservices/2026-10-31-preview/types.md)

<a id="list-function-5"></a>
#### 5. `Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings/backupFabrics`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · effort ≈ 1 h
- **Bicep api-versions:** 2026-08-31-preview, 2026-10-31-preview
- **Problem:** Bicep function `restore` on `Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings/backupFabrics`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Declare the POST on `Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings/backupFabrics`'s `@armResourceOperations` interface with `ArmResourceActionSync<>` (or `@armResourceAction`) so it becomes a resource action.
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupCrossTenantVaultMappings/{crossTenantVaultMappingName}/backupFabrics/{fabricName}/restore` — `trigger` ([Microsoft.RecoveryServices/RecoveryServicesBackup/CrossTenantVaultMappingResource.tsp:434](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/CrossTenantVaultMappingResource.tsp#L434)), resolved as **not in resolver output**
- **Bicep:** [recoveryservicesbackup/microsoft.recoveryservices/2026-08-31-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservicesbackup/microsoft.recoveryservices/2026-08-31-preview/types.md) · [recoveryservicesbackup/microsoft.recoveryservices/2026-10-31-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservicesbackup/microsoft.recoveryservices/2026-10-31-preview/types.md)
