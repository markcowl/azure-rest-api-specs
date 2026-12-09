# recoveryservices › Microsoft.RecoveryServices/RecoveryServices

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/recoveryservices/resource-manager/Microsoft.RecoveryServices/RecoveryServices](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/recoveryservices/resource-manager/Microsoft.RecoveryServices/RecoveryServices)
- **Bicep folders:** `recoveryservices`
- **Issues:** 5 · **estimated effort:** 11 h

| Fix type | Issues | Effort |
| --- | --- | --- |
| [Register an unregistered resource](#register-resource) | 1 | 3 h |
| [Resource body properties differ](#properties) | 4 | 8 h |

<a id="register-resource"></a>
## Register an unregistered resource (1)

<a id="register-resource-1"></a>
#### 1. `Microsoft.RecoveryServices/vaults/operationResults`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · effort ≈ 3 h
- **Bicep api-versions:** 2025-02-01, 2025-08-01, 2026-01-01, 2026-02-01, 2026-03-31-preview, 2026-05-01, 2026-05-31-preview, 2026-07-01, 2026-08-31-preview, 2026-10-31-preview, 2026-11-01
- **Problem:** TypeSpec declares GET `getOperationResult` for `Microsoft.RecoveryServices/vaults/operationResults`, but as not attached to any resource; resolveArmResources returns no resource of this type.
- **Fix:** The response model is already registered as `microsoft.recoveryservices/vaults`. Create a separate resource model for `Microsoft.RecoveryServices/vaults/operationResults` (e.g. `model … is <existing model>` with `@segment("operationResults")`) and declare these operations with ARM resource operation templates on its own `@armResourceOperations` interface.
- **Registration details:**
  - Resource model: `Microsoft.RecoveryServices.Vault` ([Microsoft.RecoveryServices/RecoveryServices/Vault.tsp:16](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/recoveryservices/resource-manager/Microsoft.RecoveryServices/RecoveryServices/Vault.tsp#L16))
  - Base: TrackedResource; resource-group scoped
  - ⚠️ The model is already the registered model of `microsoft.recoveryservices/vaults` — a separate resource model is needed for this type
  - New model: `@segment("operationResults")`, key `"operationId"`
  - Parent: add `@parentResource(Vault)` (`Microsoft.RecoveryServices/vaults`, already registered)
  - Bicep scopes: readable ResourceGroup; writable None
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/operationResults/{operationId}` — `getOperationResult` ([Microsoft.RecoveryServices/RecoveryServices/Vault.tsp:319](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/recoveryservices/resource-manager/Microsoft.RecoveryServices/RecoveryServices/Vault.tsp#L319)), resolved as **not in resolver output**
- **Bicep:** [recoveryservices/microsoft.recoveryservices/2025-02-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservices/microsoft.recoveryservices/2025-02-01/types.md) · [recoveryservices/microsoft.recoveryservices/2025-08-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservices/microsoft.recoveryservices/2025-08-01/types.md) · [recoveryservices/microsoft.recoveryservices/2026-01-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservices/microsoft.recoveryservices/2026-01-01/types.md) · [recoveryservices/microsoft.recoveryservices/2026-02-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservices/microsoft.recoveryservices/2026-02-01/types.md) · [recoveryservices/microsoft.recoveryservices/2026-03-31-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservices/microsoft.recoveryservices/2026-03-31-preview/types.md) · [recoveryservices/microsoft.recoveryservices/2026-05-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservices/microsoft.recoveryservices/2026-05-01/types.md) · [recoveryservices/microsoft.recoveryservices/2026-05-31-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservices/microsoft.recoveryservices/2026-05-31-preview/types.md) · [recoveryservices/microsoft.recoveryservices/2026-07-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservices/microsoft.recoveryservices/2026-07-01/types.md) · [recoveryservices/microsoft.recoveryservices/2026-08-31-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservices/microsoft.recoveryservices/2026-08-31-preview/types.md) · [recoveryservices/microsoft.recoveryservices/2026-10-31-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservices/microsoft.recoveryservices/2026-10-31-preview/types.md) · [recoveryservices/microsoft.recoveryservices/2026-11-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservices/microsoft.recoveryservices/2026-11-01/types.md)

<a id="properties"></a>
## Resource body properties differ (4)

<a id="properties-2"></a>
#### 2. `Microsoft.RecoveryServices/vaults/certificates`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · effort ≈ 2 h
- **Bicep api-versions:** 2025-02-01, 2025-08-01, 2026-01-01, 2026-02-01, 2026-03-31-preview, 2026-05-01, 2026-05-31-preview, 2026-07-01, 2026-08-31-preview, 2026-10-31-preview, 2026-11-01
- **Problem:** extra in typespec: etag, identity, location, sku, tags
- **Fix:** Top-level body properties differ from the swagger definition Bicep uses (union of PUT request and GET response). Add/remove the envelope properties (e.g. `...ManagedServiceIdentityProperty`, `...ResourceSkuProperty`, `...EntityTagProperty`, `...ExtendedLocationProperty`, `kind`, `zones`, `plan`) so the TypeSpec resource matches.
- **Sources:** [Microsoft.RecoveryServices/RecoveryServices/Vault.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/recoveryservices/resource-manager/Microsoft.RecoveryServices/RecoveryServices/Vault.tsp#L13)
- **Bicep:** [recoveryservices/microsoft.recoveryservices/2025-02-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservices/microsoft.recoveryservices/2025-02-01/types.md) · [recoveryservices/microsoft.recoveryservices/2025-08-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservices/microsoft.recoveryservices/2025-08-01/types.md) · [recoveryservices/microsoft.recoveryservices/2026-01-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservices/microsoft.recoveryservices/2026-01-01/types.md) · [recoveryservices/microsoft.recoveryservices/2026-02-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservices/microsoft.recoveryservices/2026-02-01/types.md) · [recoveryservices/microsoft.recoveryservices/2026-03-31-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservices/microsoft.recoveryservices/2026-03-31-preview/types.md) · [recoveryservices/microsoft.recoveryservices/2026-05-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservices/microsoft.recoveryservices/2026-05-01/types.md) · [recoveryservices/microsoft.recoveryservices/2026-05-31-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservices/microsoft.recoveryservices/2026-05-31-preview/types.md) · [recoveryservices/microsoft.recoveryservices/2026-07-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservices/microsoft.recoveryservices/2026-07-01/types.md) · [recoveryservices/microsoft.recoveryservices/2026-08-31-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservices/microsoft.recoveryservices/2026-08-31-preview/types.md) · [recoveryservices/microsoft.recoveryservices/2026-10-31-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservices/microsoft.recoveryservices/2026-10-31-preview/types.md) · [recoveryservices/microsoft.recoveryservices/2026-11-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservices/microsoft.recoveryservices/2026-11-01/types.md)

<a id="properties-3"></a>
#### 3. `Microsoft.RecoveryServices/vaults/certificates`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · effort ≈ 2 h
- **Bicep api-versions:** 2025-02-01, 2025-08-01
- **Problem:** extra in typespec: backupstorageversion, bcdrsecuritylevel, encryption, monitoringsettings, movedetails, movestate, privateendpointconnections, privateendpointstateforbackup, privateendpointstateforsiterecovery, provisioningstate, publicnetworkaccess, redundancysettings, resourceguardoperationrequests, restoresettings, securescore, securitysettings, upgradedetails
- **Fix:** The `properties` bag differs for these versions. Check `@added`/`@removed`/`@renamedFrom` on the listed properties and flattened/inherited models so the version projection matches the swagger for that version.
- **Sources:** [Microsoft.RecoveryServices/RecoveryServices/Vault.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/recoveryservices/resource-manager/Microsoft.RecoveryServices/RecoveryServices/Vault.tsp#L13)
- **Bicep:** [recoveryservices/microsoft.recoveryservices/2025-02-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservices/microsoft.recoveryservices/2025-02-01/types.md) · [recoveryservices/microsoft.recoveryservices/2025-08-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservices/microsoft.recoveryservices/2025-08-01/types.md)

<a id="properties-4"></a>
#### 4. `Microsoft.RecoveryServices/vaults/certificates`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · effort ≈ 2 h
- **Bicep api-versions:** 2026-01-01, 2026-02-01, 2026-03-31-preview, 2026-05-01, 2026-05-31-preview
- **Problem:** extra in typespec: backupstorageversion, bcdrsecuritylevel, costmanagementsettings, encryption, monitoringsettings, movedetails, movestate, privateendpointconnections, privateendpointstateforbackup, privateendpointstateforsiterecovery, provisioningstate, publicnetworkaccess, redundancysettings, resourceguardoperationrequests, restoresettings, securescore, securitysettings, upgradedetails
- **Fix:** The `properties` bag differs for these versions. Check `@added`/`@removed`/`@renamedFrom` on the listed properties and flattened/inherited models so the version projection matches the swagger for that version.
- **Sources:** [Microsoft.RecoveryServices/RecoveryServices/Vault.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/recoveryservices/resource-manager/Microsoft.RecoveryServices/RecoveryServices/Vault.tsp#L13)
- **Bicep:** [recoveryservices/microsoft.recoveryservices/2026-01-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservices/microsoft.recoveryservices/2026-01-01/types.md) · [recoveryservices/microsoft.recoveryservices/2026-02-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservices/microsoft.recoveryservices/2026-02-01/types.md) · [recoveryservices/microsoft.recoveryservices/2026-03-31-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservices/microsoft.recoveryservices/2026-03-31-preview/types.md) · [recoveryservices/microsoft.recoveryservices/2026-05-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservices/microsoft.recoveryservices/2026-05-01/types.md) · [recoveryservices/microsoft.recoveryservices/2026-05-31-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservices/microsoft.recoveryservices/2026-05-31-preview/types.md)

<a id="properties-5"></a>
#### 5. `Microsoft.RecoveryServices/vaults/certificates`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · effort ≈ 2 h
- **Bicep api-versions:** 2026-07-01, 2026-08-31-preview, 2026-10-31-preview, 2026-11-01
- **Problem:** extra in typespec: backupstorageversion, bcdrsecuritylevel, costmanagementsettings, encryption, monitoringsettings, movedetails, movestate, privateendpointconnections, privateendpointstateforbackup, privateendpointstateforsiterecovery, provisioningstate, publicnetworkaccess, redundancysettings, regionofchoicesettings, resourceguardoperationrequests, restoresettings, securescore, securitysettings, upgradedetails
- **Fix:** The `properties` bag differs for these versions. Check `@added`/`@removed`/`@renamedFrom` on the listed properties and flattened/inherited models so the version projection matches the swagger for that version.
- **Sources:** [Microsoft.RecoveryServices/RecoveryServices/Vault.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/recoveryservices/resource-manager/Microsoft.RecoveryServices/RecoveryServices/Vault.tsp#L13)
- **Bicep:** [recoveryservices/microsoft.recoveryservices/2026-07-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservices/microsoft.recoveryservices/2026-07-01/types.md) · [recoveryservices/microsoft.recoveryservices/2026-08-31-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservices/microsoft.recoveryservices/2026-08-31-preview/types.md) · [recoveryservices/microsoft.recoveryservices/2026-10-31-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservices/microsoft.recoveryservices/2026-10-31-preview/types.md) · [recoveryservices/microsoft.recoveryservices/2026-11-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservices/microsoft.recoveryservices/2026-11-01/types.md)
