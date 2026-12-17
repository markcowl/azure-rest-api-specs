# recoveryservicesbackup › Microsoft.RecoveryServices/RecoveryServicesBackup

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup)
- **Bicep folders:** `recoveryservicesbackup`
- **TypeSpec issues:** 2 (2 needing work) · **complexity:** 🟡 moderate · **via PORO:** 0 fixed, 0 related, 0 rule gap · **Bicep-specific:** 2
- **Other issues (library, emitter, missing resources; no spec change):** 8

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Resource body properties differ](#properties) | 1 | 🟡 moderate |
| [TypeSpec-only resources removed by a clear filter rule](#generator-filter) | 7 | — |
| [Action attached to an ancestor resource (path has an unmodeled resource)](#generator-function-owner) | 1 | 🟡 moderate |
| [Bicep api-versions not in TypeSpec](#version-not-in-typespec) | 1 | — |

<a id="properties"></a>
## Resource body properties differ (1)

<a id="properties-1"></a>
#### 1. `Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings/vaultCredentials/operationResults`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · size 🟡 moderate
- **TypeSpec:** [recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup) · [Microsoft.RecoveryServices/RecoveryServicesBackup/CrossTenantVaultMappingResource.tsp:24](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/CrossTenantVaultMappingResource.tsp#L24) · **Bicep folder:** [recoveryservicesbackup](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservicesbackup)
- **Verdict:** Needs further research — Properties agree with the generated swagger; the difference is in how the body is assembled.
  - Generated swagger 2026-10-31-preview: TypeSpec-only properties `createdtime` present, `mappingname` present, `resourceguardoperationrequests` present, `sourcetenantid` present, `sourcevaultid` present; Bicep-only properties `aadaudience` present, `aadauthority` present, `aadtenantid` present, `authtype` present, `azuremanagementendpointaudience` present, `certificate` present, `friendlyname` present, `issuer` present, `resourceid` present, `serviceprincipalclientid` present, `serviceprincipalobjectid` present, `serviceresourceid` present, `subject` present, `thumbprint` present, `validfrom` present, `validto` present.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2026-03-31-preview, 2026-05-31-preview, 2026-08-31-preview, 2026-10-31-preview
- **Problem:** missing in typespec: aadaudience, aadauthority, aadtenantid, authtype, azuremanagementendpointaudience, certificate, friendlyname, issuer, resourceid, serviceprincipalclientid, serviceprincipalobjectid, serviceresourceid, subject, thumbprint, validfrom, validto; extra in typespec: createdtime, mappingname, resourceguardoperationrequests, sourcetenantid, sourcevaultid
- **Fix:** The `properties` bag differs for these versions. Check `@added`/`@removed`/`@renamedFrom` on the listed properties and flattened/inherited models so the version projection matches the swagger for that version.
- **Sources:** [Microsoft.RecoveryServices/RecoveryServicesBackup/CrossTenantVaultMappingResource.tsp:24](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/CrossTenantVaultMappingResource.tsp#L24)
- **Bicep:** [recoveryservicesbackup/microsoft.recoveryservices/2026-03-31-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservicesbackup/microsoft.recoveryservices/2026-03-31-preview/types.md) · [recoveryservicesbackup/microsoft.recoveryservices/2026-05-31-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservicesbackup/microsoft.recoveryservices/2026-05-31-preview/types.md) · [recoveryservicesbackup/microsoft.recoveryservices/2026-08-31-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservicesbackup/microsoft.recoveryservices/2026-08-31-preview/types.md) · [recoveryservicesbackup/microsoft.recoveryservices/2026-10-31-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservicesbackup/microsoft.recoveryservices/2026-10-31-preview/types.md)

<a id="generator-filter"></a>
## TypeSpec-only resources removed by a clear filter rule (7)

<a id="generator-filter-2"></a>
#### 2. `Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings/backupFabrics/recoveryPointOperationResults`

- **Fix type:** [TypeSpec-only resources removed by a clear filter rule](../fix-guide.md#generator-filter) · size —
- **TypeSpec:** [recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup) · [Microsoft.RecoveryServices/RecoveryServicesBackup/RecoveryPointResource.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/RecoveryPointResource.tsp#L14) · **Bicep folder:** [recoveryservicesbackup](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservicesbackup)
- **Verdict:** Bicep emitter mapping (metadata sufficient) — Bicep emitter mapping or filter rule; the metadata is sufficient.
- **Bicep api-versions:** 2026-08-31-preview, 2026-10-31-preview
- **Problem:** typespec-only resource (Tracked; ops: read)
- **Fix:** Filter: Bicep emits a GET-only type only when the GET response schema is an ARM resource (x-ms-azure-resource). Operation-status / utility GETs modeled as resources should be excluded (or remodeled as non-resource operations).
- **Sources:** [Microsoft.RecoveryServices/RecoveryServicesBackup/RecoveryPointResource.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/RecoveryPointResource.tsp#L14)

<a id="generator-filter-3"></a>
#### 3. `Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings/backupValidateOperationResults`

- **Fix type:** [TypeSpec-only resources removed by a clear filter rule](../fix-guide.md#generator-filter) · size —
- **TypeSpec:** [recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup) · [Microsoft.RecoveryServices/RecoveryServicesBackup/CrossTenantVaultMappingResource.tsp:24](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/CrossTenantVaultMappingResource.tsp#L24) · **Bicep folder:** [recoveryservicesbackup](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservicesbackup)
- **Verdict:** Bicep emitter mapping (metadata sufficient) — Bicep emitter mapping or filter rule; the metadata is sufficient.
- **Bicep api-versions:** 2026-03-31-preview, 2026-05-31-preview, 2026-08-31-preview, 2026-10-31-preview
- **Problem:** typespec-only resource (Proxy; ops: read)
- **Fix:** Filter: Bicep emits a GET-only type only when the GET response schema is an ARM resource (x-ms-azure-resource). Operation-status / utility GETs modeled as resources should be excluded (or remodeled as non-resource operations).
- **Sources:** [Microsoft.RecoveryServices/RecoveryServicesBackup/CrossTenantVaultMappingResource.tsp:24](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/CrossTenantVaultMappingResource.tsp#L24)

<a id="generator-filter-4"></a>
#### 4. `Microsoft.RecoveryServices/vaults/backupFabrics/protectionContainers/protectedItems/operationsStatus`

- **Fix type:** [TypeSpec-only resources removed by a clear filter rule](../fix-guide.md#generator-filter) · size —
- **TypeSpec:** [recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup) · [Microsoft.RecoveryServices/RecoveryServicesBackup/ProtectedItemResource.tsp:15](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/ProtectedItemResource.tsp#L15) · **Bicep folder:** [recoveryservicesbackup](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservicesbackup)
- **Verdict:** Bicep emitter mapping (metadata sufficient) — Bicep emitter mapping or filter rule; the metadata is sufficient.
- **Bicep api-versions:** 2025-02-01, 2025-08-01, 2026-01-01, 2026-01-31-preview, 2026-02-01, 2026-03-31-preview, 2026-05-01, 2026-05-31-preview, 2026-07-01, 2026-08-01, 2026-08-31-preview, 2026-10-01, 2026-10-31-preview, 2026-11-01
- **Problem:** typespec-only resource (Tracked; ops: read)
- **Fix:** Filter: Bicep emits a GET-only type only when the GET response schema is an ARM resource (x-ms-azure-resource). Operation-status / utility GETs modeled as resources should be excluded (or remodeled as non-resource operations).
- **Sources:** [Microsoft.RecoveryServices/RecoveryServicesBackup/ProtectedItemResource.tsp:15](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/ProtectedItemResource.tsp#L15)

<a id="generator-filter-5"></a>
#### 5. `Microsoft.RecoveryServices/vaults/backupJobs/operationResults`

- **Fix type:** [TypeSpec-only resources removed by a clear filter rule](../fix-guide.md#generator-filter) · size —
- **TypeSpec:** [recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup) · [Microsoft.RecoveryServices/RecoveryServicesBackup/JobResource.tsp:12](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/JobResource.tsp#L12) · **Bicep folder:** [recoveryservicesbackup](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservicesbackup)
- **Verdict:** Bicep emitter mapping (metadata sufficient) — Bicep emitter mapping or filter rule; the metadata is sufficient.
- **Bicep api-versions:** 2025-02-01, 2025-08-01, 2026-01-01, 2026-01-31-preview, 2026-02-01, 2026-03-31-preview, 2026-05-01, 2026-05-31-preview, 2026-07-01, 2026-08-01, 2026-08-31-preview, 2026-10-01, 2026-10-31-preview, 2026-11-01
- **Problem:** typespec-only resource (Tracked; ops: read)
- **Fix:** Filter: Bicep emits a GET-only type only when the GET response schema is an ARM resource (x-ms-azure-resource). Operation-status / utility GETs modeled as resources should be excluded (or remodeled as non-resource operations).
- **Sources:** [Microsoft.RecoveryServices/RecoveryServicesBackup/JobResource.tsp:12](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/JobResource.tsp#L12)

<a id="generator-filter-6"></a>
#### 6. `Microsoft.RecoveryServices/vaults/backupstorageconfig/operationResults`

- **Fix type:** [TypeSpec-only resources removed by a clear filter rule](../fix-guide.md#generator-filter) · size —
- **TypeSpec:** [recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup) · [Microsoft.RecoveryServices/RecoveryServicesBackup/BackupResourceConfigResource.tsp:12](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/BackupResourceConfigResource.tsp#L12) · **Bicep folder:** [recoveryservicesbackup](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservicesbackup)
- **Verdict:** Bicep emitter mapping (metadata sufficient) — Bicep emitter mapping or filter rule; the metadata is sufficient.
- **Bicep api-versions:** 2025-02-01, 2025-08-01, 2026-01-01, 2026-01-31-preview, 2026-02-01, 2026-03-31-preview, 2026-05-01, 2026-05-31-preview, 2026-07-01, 2026-08-01, 2026-08-31-preview, 2026-10-01, 2026-10-31-preview, 2026-11-01
- **Problem:** typespec-only resource (Tracked; ops: read)
- **Fix:** Filter: Bicep emits a GET-only type only when the GET response schema is an ARM resource (x-ms-azure-resource). Operation-status / utility GETs modeled as resources should be excluded (or remodeled as non-resource operations).
- **Sources:** [Microsoft.RecoveryServices/RecoveryServicesBackup/BackupResourceConfigResource.tsp:12](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/BackupResourceConfigResource.tsp#L12)

<a id="generator-filter-7"></a>
#### 7. `Microsoft.RecoveryServices/vaults/backupstorageconfig/operationStatus`

- **Fix type:** [TypeSpec-only resources removed by a clear filter rule](../fix-guide.md#generator-filter) · size —
- **TypeSpec:** [recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup) · [Microsoft.RecoveryServices/RecoveryServicesBackup/BackupResourceConfigResource.tsp:12](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/BackupResourceConfigResource.tsp#L12) · **Bicep folder:** [recoveryservicesbackup](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservicesbackup)
- **Verdict:** Bicep emitter mapping (metadata sufficient) — Bicep emitter mapping or filter rule; the metadata is sufficient.
- **Bicep api-versions:** 2025-02-01, 2025-08-01, 2026-01-01, 2026-01-31-preview, 2026-02-01, 2026-03-31-preview, 2026-05-01, 2026-05-31-preview, 2026-07-01, 2026-08-01, 2026-08-31-preview, 2026-10-01, 2026-10-31-preview, 2026-11-01
- **Problem:** typespec-only resource (Tracked; ops: read)
- **Fix:** Filter: Bicep emits a GET-only type only when the GET response schema is an ARM resource (x-ms-azure-resource). Operation-status / utility GETs modeled as resources should be excluded (or remodeled as non-resource operations).
- **Sources:** [Microsoft.RecoveryServices/RecoveryServicesBackup/BackupResourceConfigResource.tsp:12](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/BackupResourceConfigResource.tsp#L12)

<a id="generator-filter-8"></a>
#### 8. `Microsoft.RecoveryServices/vaults/privateEndpointConnections/operationsStatus`

- **Fix type:** [TypeSpec-only resources removed by a clear filter rule](../fix-guide.md#generator-filter) · size —
- **TypeSpec:** [recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup) · [Microsoft.RecoveryServices/RecoveryServicesBackup/PrivateEndpointConnectionResource.tsp:12](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/PrivateEndpointConnectionResource.tsp#L12) · **Bicep folder:** [recoveryservicesbackup](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservicesbackup)
- **Verdict:** Bicep emitter mapping (metadata sufficient) — Bicep emitter mapping or filter rule; the metadata is sufficient.
- **Bicep api-versions:** 2025-02-01, 2025-08-01, 2026-01-01, 2026-01-31-preview, 2026-02-01, 2026-03-31-preview, 2026-05-01, 2026-05-31-preview, 2026-07-01, 2026-08-01, 2026-08-31-preview, 2026-10-01, 2026-10-31-preview, 2026-11-01
- **Problem:** typespec-only resource (Tracked; ops: read)
- **Fix:** Filter: Bicep emits a GET-only type only when the GET response schema is an ARM resource (x-ms-azure-resource). Operation-status / utility GETs modeled as resources should be excluded (or remodeled as non-resource operations).
- **Sources:** [Microsoft.RecoveryServices/RecoveryServicesBackup/PrivateEndpointConnectionResource.tsp:12](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/PrivateEndpointConnectionResource.tsp#L12)

<a id="generator-function-owner"></a>
## Action attached to an ancestor resource (path has an unmodeled resource) (1)

<a id="generator-function-owner-9"></a>
#### 9. `Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings/vaultCredentials`

- **Fix type:** [Action attached to an ancestor resource (path has an unmodeled resource)](../fix-guide.md#generator-function-owner) · size 🟡 moderate
- **TypeSpec:** [recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup) · [Microsoft.RecoveryServices/RecoveryServicesBackup/CrossTenantVaultMappingResource.tsp:1071](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/CrossTenantVaultMappingResource.tsp#L1071) · **Bicep folder:** [recoveryservicesbackup](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservicesbackup)
- **Verdict:** TypeSpec encoding (API-neutral) — The action is attached to an ancestor resource; Bicep attaches it to the type parsed from the action path, which TypeSpec does not model as a resource. · cause: Operation attached to a resource whose instance path does not prefix the operation path (PORO `wrong-resource` (#5842, #6198))
  - POST `Microsoft.RecoveryServices/vaults/{vaultName}/backupCrossTenantVaultMappings/{crossTenantVaultMappingName}/vaultCredentials/{certificateName}/generate` resolves to `Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings`, not `Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings/vaultCredentials`.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2026-03-31-preview, 2026-05-31-preview, 2026-08-31-preview, 2026-10-31-preview
- **Problem:** Bicep function `generate` on `Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings/vaultCredentials`: the POST exists in TypeSpec but is an action on `Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings`.
- **Fix:** Generator mapping: attach Bicep functions to the type parsed from the action's path (`Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings/vaultCredentials`, not a Bicep resource), not to the resource whose interface declares the action (`Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings`).
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupCrossTenantVaultMappings/{crossTenantVaultMappingName}/vaultCredentials/{certificateName}/generate` — `generate` ([Microsoft.RecoveryServices/RecoveryServicesBackup/CrossTenantVaultMappingResource.tsp:1071](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/CrossTenantVaultMappingResource.tsp#L1071)), resolved as `Microsoft.RecoveryServices/vaults/backupCrossTenantVaultMappings`
- **Bicep:** [recoveryservicesbackup/microsoft.recoveryservices/2026-03-31-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservicesbackup/microsoft.recoveryservices/2026-03-31-preview/types.md) · [recoveryservicesbackup/microsoft.recoveryservices/2026-05-31-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservicesbackup/microsoft.recoveryservices/2026-05-31-preview/types.md) · [recoveryservicesbackup/microsoft.recoveryservices/2026-08-31-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservicesbackup/microsoft.recoveryservices/2026-08-31-preview/types.md) · [recoveryservicesbackup/microsoft.recoveryservices/2026-10-31-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservicesbackup/microsoft.recoveryservices/2026-10-31-preview/types.md)

<a id="version-not-in-typespec"></a>
## Bicep api-versions not in TypeSpec (1)

<a id="version-not-in-typespec-10"></a>
#### 10. Bicep api-versions not in TypeSpec

- **Fix type:** [Bicep api-versions not in TypeSpec](../fix-guide.md#version-not-in-typespec) · size —
- **TypeSpec:** [recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup) · **Bicep folder:** [recoveryservicesbackup](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservicesbackup)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2016-06-01, 2016-12-01, 2017-07-01, 2018-12-20, 2019-05-13, 2019-06-15, 2020-02-02, 2020-07-01, 2020-10-01, 2020-12-01, 2021-01-01, 2021-02-01, 2021-02-01-preview, 2021-02-10, 2021-03-01, 2021-04-01, 2021-06-01, 2021-07-01, 2021-08-01, 2021-10-01, 2021-11-15, 2021-12-01, 2022-01-01, 2022-02-01, 2022-03-01, 2022-04-01, 2022-06-01-preview, 2022-09-01-preview, 2022-09-30-preview, 2022-10-01, 2023-01-01, 2023-01-15, 2023-02-01, 2023-04-01, 2023-06-01, 2023-08-01, 2024-01-01, 2024-02-01, 2024-04-01, 2024-04-30-preview, 2024-07-30-preview, 2024-10-01, 2024-11-01-preview, 2025-01-01, 2025-02-28-preview
- **Problem:** 45/59 bicep api-versions have no TypeSpec version: 2016-06-01, 2016-12-01, 2017-07-01, 2018-12-20, 2019-05-13, 2019-06-15, 2020-02-02, 2020-07-01, 2020-10-01, 2020-12-01, 2021-01-01, 2021-02-01, 2021-02-01-preview, 2021-02-10, 2021-03-01, 2021-04-01, 2021-06-01, 2021-07-01, 2021-08-01, 2021-10-01, 2021-11-15, 2021-12-01, 2022-01-01, 2022-02-01, 2022-03-01, 2022-04-01, 2022-06-01-preview, 2022-09-01-preview, 2022-09-30-preview, 2022-10-01, 2023-01-01, 2023-01-15, 2023-02-01, 2023-04-01, 2023-06-01, 2023-08-01, 2024-01-01, 2024-02-01, 2024-04-01, 2024-04-30-preview, 2024-07-30-preview, 2024-10-01, 2024-11-01-preview, 2025-01-01, 2025-02-28-preview
- **Fix:** None in TypeSpec: these versions remain swagger-generated (hybrid generation).
