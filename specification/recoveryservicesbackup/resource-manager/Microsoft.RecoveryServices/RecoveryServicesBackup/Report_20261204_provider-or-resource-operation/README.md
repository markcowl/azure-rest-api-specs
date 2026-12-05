# provider-or-resource-operation details

- Spec: `specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/provider-or-resource-operation`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### PORO-95BDB7A409BE4AB5

**Operation:** [`Microsoft.RecoveryServices.BulkRestoreOperationStatusesFromCrossTenantVault.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/CrossTenantVaultMappingResource.tsp#L566)  
**Location:** [`specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/CrossTenantVaultMappingResource.tsp:566:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/CrossTenantVaultMappingResource.tsp#L566)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupCrossTenantVaultMappings/{crossTenantVaultMappingName}/backupFabrics/{fabricName}/operationsStatus/{operationId}`  
**Diagnostic (warning, unregistered-resource):** The resource "OperationStatus" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `OperationStatus` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupCrossTenantVaultMappings/{crossTenantVaultMappingName}/backupFabrics/{fabricName}/operationsStatus/{operationId}`.
- The diagnostic names the referenced model `OperationStatus`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-F5C8C94D899DB529

**Operation:** [`Microsoft.RecoveryServices.BulkRestorePreCheckOperationStatusesFromCrossTenantVault.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/CrossTenantVaultMappingResource.tsp#L604)  
**Location:** [`specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/CrossTenantVaultMappingResource.tsp:604:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/CrossTenantVaultMappingResource.tsp#L604)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupCrossTenantVaultMappings/{crossTenantVaultMappingName}/backupFabrics/{fabricName}/validateBulkRestoreOperationsStatus/{operationId}`  
**Diagnostic (warning, unregistered-resource):** The resource "OperationStatus" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `OperationStatus` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupCrossTenantVaultMappings/{crossTenantVaultMappingName}/backupFabrics/{fabricName}/validateBulkRestoreOperationsStatus/{operationId}`.
- The diagnostic names the referenced model `OperationStatus`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-5C2790D6AB35B7F5

**Operation:** [`Microsoft.RecoveryServices.ProtectedItemOperationStatusesFromCrossTenantVault.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/CrossTenantVaultMappingResource.tsp#L685)  
**Location:** [`specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/CrossTenantVaultMappingResource.tsp:685:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/CrossTenantVaultMappingResource.tsp#L685)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupCrossTenantVaultMappings/{crossTenantVaultMappingName}/backupFabrics/{fabricName}/protectionContainers/{containerName}/protectedItems/{protectedItemName}/operationsStatus/{operationId}`  
**Diagnostic (warning, unregistered-resource):** The resource "OperationStatus" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `OperationStatus` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupCrossTenantVaultMappings/{crossTenantVaultMappingName}/backupFabrics/{fabricName}/protectionContainers/{containerName}/protectedItems/{protectedItemName}/operationsStatus/{operationId}`.
- The diagnostic names the referenced model `OperationStatus`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-2544AD3D9496AB18

**Operation:** [`Microsoft.RecoveryServices.ValidateOperationStatusFromCrossTenantVault.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/CrossTenantVaultMappingResource.tsp#L935)  
**Location:** [`specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/CrossTenantVaultMappingResource.tsp:935:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/CrossTenantVaultMappingResource.tsp#L935)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupCrossTenantVaultMappings/{crossTenantVaultMappingName}/backupValidateOperationsStatuses/{operationId}`  
**Diagnostic (warning, unregistered-resource):** The resource "OperationStatus" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `OperationStatus` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupCrossTenantVaultMappings/{crossTenantVaultMappingName}/backupValidateOperationsStatuses/{operationId}`.
- The diagnostic names the referenced model `OperationStatus`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-48197464E8D0FCB6

**Operation:** [`Microsoft.RecoveryServices.CrossTenantVaultCredentialOperationStatuses.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/CrossTenantVaultMappingResource.tsp#L1157)  
**Location:** [`specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/CrossTenantVaultMappingResource.tsp:1157:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/CrossTenantVaultMappingResource.tsp#L1157)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupCrossTenantVaultMappings/{crossTenantVaultMappingName}/vaultCredentials/{certificateName}/operationStatus/{operationId}`  
**Diagnostic (warning, unregistered-resource):** The resource "OperationStatus" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `OperationStatus` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupCrossTenantVaultMappings/{crossTenantVaultMappingName}/vaultCredentials/{certificateName}/operationStatus/{operationId}`.
- The diagnostic names the referenced model `OperationStatus`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-3F69795EB38BE2BC

**Operation:** [`Microsoft.RecoveryServices.ProtectionPolicyOperationStatuses.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/ProtectionPolicyResource.tsp#L169)  
**Location:** [`specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/ProtectionPolicyResource.tsp:169:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/ProtectionPolicyResource.tsp#L169)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupPolicies/{policyName}/operations/{operationId}`  
**Diagnostic (warning, unregistered-resource):** The resource "OperationStatus" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `OperationStatus` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupPolicies/{policyName}/operations/{operationId}`.
- The diagnostic names the referenced model `OperationStatus`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-1AC6C91C74BB43C2

**Operation:** [`Microsoft.RecoveryServices.ProtectionIntentOperationGroup.validate`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L32)  
**Location:** [`specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp:32:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L32)  
**HTTP:** `POST /subscriptions/{subscriptionId}/providers/Microsoft.RecoveryServices/locations/{azureRegion}/backupPreValidateProtection`  
**Diagnostic (warning, missing-resource):** This action operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (associate-resource-operation):** Review the operation's intended role. If it is a resource operation, use `@armResourceAction` or a matching template with its exact registered resource model; register that model if necessary. Only if it is genuinely provider-scoped, use `@providerOperation` or a standard provider operation template. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `POST /subscriptions/{subscriptionId}/providers/Microsoft.RecoveryServices/locations/{azureRegion}/backupPreValidateProtection`.
- The diagnostic describes a resource-shaped `action` operation; this is a route heuristic, not proof of the operation's intended role.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-AFDCCA958C37E7BB

**Operation:** [`Microsoft.RecoveryServices.BackupStatus.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L60)  
**Location:** [`specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp:60:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L60)  
**HTTP:** `POST /subscriptions/{subscriptionId}/providers/Microsoft.RecoveryServices/locations/{azureRegion}/backupStatus`  
**Diagnostic (warning, missing-resource):** This action operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (associate-resource-operation):** Review the operation's intended role. If it is a resource operation, use `@armResourceAction` or a matching template with its exact registered resource model; register that model if necessary. Only if it is genuinely provider-scoped, use `@providerOperation` or a standard provider operation template. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `POST /subscriptions/{subscriptionId}/providers/Microsoft.RecoveryServices/locations/{azureRegion}/backupStatus`.
- The diagnostic describes a resource-shaped `action` operation; this is a route heuristic, not proof of the operation's intended role.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-82E1CDF0744C6468

**Operation:** [`Microsoft.RecoveryServices.FeatureSupport.validate`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L88)  
**Location:** [`specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp:88:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L88)  
**HTTP:** `POST /subscriptions/{subscriptionId}/providers/Microsoft.RecoveryServices/locations/{azureRegion}/backupValidateFeatures`  
**Diagnostic (warning, missing-resource):** This action operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (associate-resource-operation):** Review the operation's intended role. If it is a resource operation, use `@armResourceAction` or a matching template with its exact registered resource model; register that model if necessary. Only if it is genuinely provider-scoped, use `@providerOperation` or a standard provider operation template. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `POST /subscriptions/{subscriptionId}/providers/Microsoft.RecoveryServices/locations/{azureRegion}/backupValidateFeatures`.
- The diagnostic describes a resource-shaped `action` operation; this is a route heuristic, not proof of the operation's intended role.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-A6A727A5987B70E8

**Operation:** [`Microsoft.RecoveryServices.BackupProtectionIntent.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L116)  
**Location:** [`specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp:116:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L116)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupProtectionIntents`  
**Diagnostic (warning, unclassified):** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (review-operation-classification):** Review the operation's intended role. Use `@providerOperation` or a standard provider template only for a genuine provider operation. If it belongs to a resource, use `@armResourceRead` or `@armResourceList` or a matching template with its registered model. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupProtectionIntents`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-114DD2382577E00E

**Operation:** [`Microsoft.RecoveryServices.BackupUsageSummaries.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L151)  
**Location:** [`specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp:151:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L151)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupUsageSummaries`  
**Diagnostic (warning, unclassified):** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (review-operation-classification):** Review the operation's intended role. Use `@providerOperation` or a standard provider template only for a genuine provider operation. If it belongs to a resource, use `@armResourceRead` or `@armResourceList` or a matching template with its registered model. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupUsageSummaries`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-8929E2AEDDF37476

**Operation:** [`Microsoft.RecoveryServices.Jobs.export`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L186)  
**Location:** [`specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp:186:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L186)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupJobsExport`  
**Diagnostic (warning, missing-resource):** This action operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (associate-resource-operation):** Review the operation's intended role. If it is a resource operation, use `@armResourceAction` or a matching template with its exact registered resource model; register that model if necessary. Only if it is genuinely provider-scoped, use `@providerOperation` or a standard provider operation template. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupJobsExport`.
- The diagnostic describes a resource-shaped `action` operation; this is a route heuristic, not proof of the operation's intended role.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-EECA62ECC45F0598

**Operation:** [`Microsoft.RecoveryServices.BackupProtectedItems.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L216)  
**Location:** [`specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp:216:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L216)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupProtectedItems`  
**Diagnostic (warning, unclassified):** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (review-operation-classification):** Review the operation's intended role. Use `@providerOperation` or a standard provider template only for a genuine provider operation. If it belongs to a resource, use `@armResourceRead` or `@armResourceList` or a matching template with its registered model. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupProtectedItems`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-D12C2BB5F5AA8EBF

**Operation:** [`Microsoft.RecoveryServices.OperationOperationGroup.validate`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L250)  
**Location:** [`specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp:250:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L250)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupValidateOperation`  
**Diagnostic (warning, missing-resource):** This action operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (associate-resource-operation):** Review the operation's intended role. If it is a resource operation, use `@armResourceAction` or a matching template with its exact registered resource model; register that model if necessary. Only if it is genuinely provider-scoped, use `@providerOperation` or a standard provider operation template. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupValidateOperation`.
- The diagnostic describes a resource-shaped `action` operation; this is a route heuristic, not proof of the operation's intended role.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-DA4BD80AC6E04C17

**Operation:** [`Microsoft.RecoveryServices.ValidateOperation.trigger`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L278)  
**Location:** [`specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp:278:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L278)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupTriggerValidateOperation`  
**Diagnostic (warning, missing-resource):** This action operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (associate-resource-operation):** Review the operation's intended role. If it is a resource operation, use `@armResourceAction` or a matching template with its exact registered resource model; register that model if necessary. Only if it is genuinely provider-scoped, use `@providerOperation` or a standard provider operation template. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupTriggerValidateOperation`.
- The diagnostic describes a resource-shaped `action` operation; this is a route heuristic, not proof of the operation's intended role.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-2949B1B448249B01

**Operation:** [`Microsoft.RecoveryServices.ValidateOperationResults.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L312)  
**Location:** [`specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp:312:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L312)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupValidateOperationResults/{operationId}`  
**Diagnostic (warning, missing-resource):** This read operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (associate-resource-operation):** Review the operation's intended role. If it is a resource operation, use `@armResourceRead` or a matching template with its exact registered resource model; register that model if necessary. Only if it is genuinely provider-scoped, use `@providerOperation` or a standard provider operation template. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupValidateOperationResults/{operationId}`.
- The diagnostic describes a resource-shaped `read` operation; this is a route heuristic, not proof of the operation's intended role.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-22C597297D4703B9

**Operation:** [`Microsoft.RecoveryServices.ValidateOperationStatuses.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L345)  
**Location:** [`specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp:345:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L345)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupValidateOperationsStatuses/{operationId}`  
**Diagnostic (warning, missing-resource):** This read operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (associate-resource-operation):** Review the operation's intended role. If it is a resource operation, use `@armResourceRead` or a matching template with its exact registered resource model; register that model if necessary. Only if it is genuinely provider-scoped, use `@providerOperation` or a standard provider operation template. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupValidateOperationsStatuses/{operationId}`.
- The diagnostic describes a resource-shaped `read` operation; this is a route heuristic, not proof of the operation's intended role.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-31E5714ECDF88B63

**Operation:** [`Microsoft.RecoveryServices.ProtectionContainerRefreshOperationResults.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L374)  
**Location:** [`specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp:374:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L374)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupFabrics/{fabricName}/operationResults/{operationId}`  
**Diagnostic (warning, missing-resource):** This read operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (associate-resource-operation):** Review the operation's intended role. If it is a resource operation, use `@armResourceRead` or a matching template with its exact registered resource model; register that model if necessary. Only if it is genuinely provider-scoped, use `@providerOperation` or a standard provider operation template. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupFabrics/{fabricName}/operationResults/{operationId}`.
- The diagnostic describes a resource-shaped `read` operation; this is a route heuristic, not proof of the operation's intended role.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-30E44CEA77D93870

**Operation:** [`Microsoft.RecoveryServices.ProtectableContainers.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L412)  
**Location:** [`specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp:412:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L412)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupFabrics/{fabricName}/protectableContainers`  
**Diagnostic (warning, unclassified):** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (review-operation-classification):** Review the operation's intended role. Use `@providerOperation` or a standard provider template only for a genuine provider operation. If it belongs to a resource, use `@armResourceRead` or `@armResourceList` or a matching template with its registered model. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupFabrics/{fabricName}/protectableContainers`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-D7825DD0C4AB68EA

**Operation:** [`Microsoft.RecoveryServices.ProtectionContainersOperationGroup.refresh`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L446)  
**Location:** [`specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp:446:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L446)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupFabrics/{fabricName}/refreshContainers`  
**Diagnostic (warning, missing-resource):** This action operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (associate-resource-operation):** Review the operation's intended role. If it is a resource operation, use `@armResourceAction` or a matching template with its exact registered resource model; register that model if necessary. Only if it is genuinely provider-scoped, use `@providerOperation` or a standard provider operation template. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupFabrics/{fabricName}/refreshContainers`.
- The diagnostic describes a resource-shaped `action` operation; this is a route heuristic, not proof of the operation's intended role.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-4C5A09359FA2B36D

**Operation:** [`Microsoft.RecoveryServices.BackupOperationResults.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L486)  
**Location:** [`specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp:486:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L486)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupOperationResults/{operationId}`  
**Diagnostic (warning, missing-resource):** This read operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (associate-resource-operation):** Review the operation's intended role. If it is a resource operation, use `@armResourceRead` or a matching template with its exact registered resource model; register that model if necessary. Only if it is genuinely provider-scoped, use `@providerOperation` or a standard provider operation template. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupOperationResults/{operationId}`.
- The diagnostic describes a resource-shaped `read` operation; this is a route heuristic, not proof of the operation's intended role.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-F17AF80A1D2AF6CA

**Operation:** [`Microsoft.RecoveryServices.BackupOperationStatuses.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L520)  
**Location:** [`specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp:520:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L520)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupOperations/{operationId}`  
**Diagnostic (warning, missing-resource):** This read operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (associate-resource-operation):** Review the operation's intended role. If it is a resource operation, use `@armResourceRead` or a matching template with its exact registered resource model; register that model if necessary. Only if it is genuinely provider-scoped, use `@providerOperation` or a standard provider operation template. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupOperations/{operationId}`.
- The diagnostic describes a resource-shaped `read` operation; this is a route heuristic, not proof of the operation's intended role.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-3227A5F307442244

**Operation:** [`Microsoft.RecoveryServices.BackupProtectableItems.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L550)  
**Location:** [`specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp:550:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L550)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupProtectableItems`  
**Diagnostic (warning, unclassified):** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (review-operation-classification):** Review the operation's intended role. Use `@providerOperation` or a standard provider template only for a genuine provider operation. If it belongs to a resource, use `@armResourceRead` or `@armResourceList` or a matching template with its registered model. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupProtectableItems`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-8696AD123F8325AC

**Operation:** [`Microsoft.RecoveryServices.BackupProtectionContainers.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L585)  
**Location:** [`specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp:585:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L585)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupProtectionContainers`  
**Diagnostic (warning, unclassified):** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (review-operation-classification):** Review the operation's intended role. Use `@providerOperation` or a standard provider template only for a genuine provider operation. If it belongs to a resource, use `@armResourceRead` or `@armResourceList` or a matching template with its registered model. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupProtectionContainers`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-BE9054C73D23D769

**Operation:** [`Microsoft.RecoveryServices.DeletedProtectionContainers.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L614)  
**Location:** [`specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp:614:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L614)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupDeletedProtectionContainers`  
**Diagnostic (warning, unclassified):** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (review-operation-classification):** Review the operation's intended role. Use `@providerOperation` or a standard provider template only for a genuine provider operation. If it belongs to a resource, use `@armResourceRead` or `@armResourceList` or a matching template with its registered model. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupDeletedProtectionContainers`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-C79206F3D3E54D60

**Operation:** [`Microsoft.RecoveryServices.SecurityPINs.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L642)  
**Location:** [`specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp:642:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L642)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupSecurityPIN`  
**Diagnostic (warning, missing-resource):** This action operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (associate-resource-operation):** Review the operation's intended role. If it is a resource operation, use `@armResourceAction` or a matching template with its exact registered resource model; register that model if necessary. Only if it is genuinely provider-scoped, use `@providerOperation` or a standard provider operation template. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupSecurityPIN`.
- The diagnostic describes a resource-shaped `action` operation; this is a route heuristic, not proof of the operation's intended role.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-A4A511BAC0C94669

**Operation:** [`Microsoft.RecoveryServices.FetchTieringCost.post`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L676)  
**Location:** [`specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp:676:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L676)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupTieringCost/default/fetchTieringCost`  
**Diagnostic (warning, unclassified):** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (review-operation-classification):** Review the operation's intended role. Use `@providerOperation` or a standard provider template only for a genuine provider operation. If it belongs to a resource, use `@armResourceAction` or a matching template with its registered model. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupTieringCost/default/fetchTieringCost`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-B5A723C09F796607

**Operation:** [`Microsoft.RecoveryServices.GetTieringCostOperationResult.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L717)  
**Location:** [`specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp:717:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L717)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupTieringCost/default/operationResults/{operationId}`  
**Diagnostic (warning, unclassified):** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (review-operation-classification):** Review the operation's intended role. Use `@providerOperation` or a standard provider template only for a genuine provider operation. If it belongs to a resource, use `@armResourceRead` or `@armResourceList` or a matching template with its registered model. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupTieringCost/default/operationResults/{operationId}`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-EB27D2AFDEF972D9

**Operation:** [`Microsoft.RecoveryServices.TieringCostOperationStatus.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L745)  
**Location:** [`specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp:745:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L745)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupTieringCost/default/operationsStatus/{operationId}`  
**Diagnostic (warning, unclassified):** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (review-operation-classification):** Review the operation's intended role. Use `@providerOperation` or a standard provider template only for a genuine provider operation. If it belongs to a resource, use `@armResourceRead` or `@armResourceList` or a matching template with its registered model. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupTieringCost/default/operationsStatus/{operationId}`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-8BD9188E47651508

**Operation:** [`Microsoft.RecoveryServices.RecoveryPointsExtendedInfo.getRPExtendedInfo`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L777)  
**Location:** [`specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp:777:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L777)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupFabrics/{fabricName}/getRPExtendedInfo`  
**Diagnostic (warning, missing-resource):** This action operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (associate-resource-operation):** Review the operation's intended role. If it is a resource operation, use `@armResourceAction` or a matching template with its exact registered resource model; register that model if necessary. Only if it is genuinely provider-scoped, use `@providerOperation` or a standard provider operation template. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupFabrics/{fabricName}/getRPExtendedInfo`.
- The diagnostic describes a resource-shaped `action` operation; this is a route heuristic, not proof of the operation's intended role.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-B740BAAC43545A0F

**Operation:** [`Microsoft.RecoveryServices.RecoveryPointsExtendedInfo.getRPExtendedInfoOperationResult`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L823)  
**Location:** [`specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp:823:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L823)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupFabrics/{fabricName}/getRPExtendedInfoOperationResult/{operationId}`  
**Diagnostic (warning, missing-resource):** This read operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (associate-resource-operation):** Review the operation's intended role. If it is a resource operation, use `@armResourceRead` or a matching template with its exact registered resource model; register that model if necessary. Only if it is genuinely provider-scoped, use `@providerOperation` or a standard provider operation template. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupFabrics/{fabricName}/getRPExtendedInfoOperationResult/{operationId}`.
- The diagnostic describes a resource-shaped `read` operation; this is a route heuristic, not proof of the operation's intended role.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-CEC17BDCD12A53F2

**Operation:** [`Microsoft.RecoveryServices.ProtectionContainerRefreshOperationStatuses.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L880)  
**Location:** [`specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp:880:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/recoveryservicesbackup/resource-manager/Microsoft.RecoveryServices/RecoveryServicesBackup/routes.tsp#L880)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupFabrics/{fabricName}/operationsStatus/{operationId}`  
**Diagnostic (warning, missing-resource):** This read operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (associate-resource-operation):** Review the operation's intended role. If it is a resource operation, use `@armResourceRead` or a matching template with its exact registered resource model; register that model if necessary. Only if it is genuinely provider-scoped, use `@providerOperation` or a standard provider operation template. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupFabrics/{fabricName}/operationsStatus/{operationId}`.
- The diagnostic describes a resource-shaped `read` operation; this is a route heuristic, not proof of the operation's intended role.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.
