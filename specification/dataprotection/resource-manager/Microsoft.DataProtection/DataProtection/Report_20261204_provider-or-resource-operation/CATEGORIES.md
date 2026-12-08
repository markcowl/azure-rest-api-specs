# Categorized ARM operation findings

- Spec: `specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Unregistered resource (14)

### PORO-F0480DD4EC33BBF2 — Unregistered resource

**Operation:** [`Microsoft.DataProtection.BackupInstanceOperationStatusFromDppCrossTenantVault.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/CrossTenantVaultMappingResource.tsp#L583)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/backupVaults/{vaultName}/crossTenantVaultMappings/{mappingName}/backupInstances/{backupInstanceName}/operationStatus/{operationId}`  
**Origin:** [Rule diagnostic](README.md#poro-f0480dd4ec33bbf2)  
**Diagnostic:** The resource "OperationResource" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `OperationResource` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `OperationResource` is not registered.

### PORO-A86B566C296130F7 — Unregistered resource

**Operation:** [`Microsoft.DataProtection.BackupInstanceOperationResultFromDppCrossTenantVault.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/CrossTenantVaultMappingResource.tsp#L655)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/backupVaults/{vaultName}/crossTenantVaultMappings/{mappingName}/backupInstances/{backupInstanceName}/operationResults/{operationId}`  
**Origin:** [Rule diagnostic](README.md#poro-a86b566c296130f7)  
**Diagnostic:** The resource "OperationJobExtendedInfo" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `OperationJobExtendedInfo` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `OperationJobExtendedInfo` is not registered.

### PORO-CBCA30B975A5F5B8 — Unregistered resource

**Operation:** [`Microsoft.DataProtection.ResourceGuards.getDefaultDeleteResourceGuardProxyRequestsObject`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/DppBaseResource.tsp#L82)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/resourceGuards/{resourceGuardsName}/deleteResourceGuardProxyRequests/{requestName}`  
**Origin:** [Rule diagnostic](README.md#poro-cbca30b975a5f5b8)  
**Diagnostic:** The resource "DppBaseResource" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `DppBaseResource` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `DppBaseResource` is not registered.

### PORO-0963E2FE19CC898E — Unregistered resource

**Operation:** [`Microsoft.DataProtection.ResourceGuards.getDeleteResourceGuardProxyRequestsObjects`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/DppBaseResource.tsp#L91)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/resourceGuards/{resourceGuardsName}/deleteResourceGuardProxyRequests`  
**Origin:** [Rule diagnostic](README.md#poro-0963e2fe19cc898e)  
**Diagnostic:** The resource "DppBaseResource" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `DppBaseResource` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `DppBaseResource` is not registered.

### PORO-B31928197514A387 — Unregistered resource

**Operation:** [`Microsoft.DataProtection.DppBaseResourceOperationGroup.getDefaultDisableSoftDeleteRequestsObject`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/DppBaseResource.tsp#L195)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/resourceGuards/{resourceGuardsName}/disableSoftDeleteRequests/{requestName}`  
**Origin:** [Rule diagnostic](README.md#poro-b31928197514a387)  
**Diagnostic:** The resource "DppBaseResource" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `DppBaseResource` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `DppBaseResource` is not registered.

### PORO-A2BA82F47FB18550 — Unregistered resource

**Operation:** [`Microsoft.DataProtection.DppBaseResourceOperationGroup.getDisableSoftDeleteRequestsObjects`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/DppBaseResource.tsp#L204)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/resourceGuards/{resourceGuardsName}/disableSoftDeleteRequests`  
**Origin:** [Rule diagnostic](README.md#poro-a2ba82f47fb18550)  
**Diagnostic:** The resource "DppBaseResource" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `DppBaseResource` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `DppBaseResource` is not registered.

### PORO-E6F49A57BDB71BED — Unregistered resource

**Operation:** [`Microsoft.DataProtection.DppBaseResourceOperationGroup.getDefaultUpdateProtectedItemRequestsObject`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/DppBaseResource.tsp#L212)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/resourceGuards/{resourceGuardsName}/updateProtectedItemRequests/{requestName}`  
**Origin:** [Rule diagnostic](README.md#poro-e6f49a57bdb71bed)  
**Diagnostic:** The resource "DppBaseResource" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `DppBaseResource` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `DppBaseResource` is not registered.

### PORO-BF581B0B80566483 — Unregistered resource

**Operation:** [`Microsoft.DataProtection.DppBaseResourceOperationGroup.getUpdateProtectedItemRequestsObjects`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/DppBaseResource.tsp#L221)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/resourceGuards/{resourceGuardsName}/updateProtectedItemRequests`  
**Origin:** [Rule diagnostic](README.md#poro-bf581b0b80566483)  
**Diagnostic:** The resource "DppBaseResource" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `DppBaseResource` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `DppBaseResource` is not registered.

### PORO-D58FF9D3A85D09FD — Unregistered resource

**Operation:** [`Microsoft.DataProtection.DppBaseResourceOperationGroup.getDefaultUpdateProtectionPolicyRequestsObject`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/DppBaseResource.tsp#L230)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/resourceGuards/{resourceGuardsName}/updateProtectionPolicyRequests/{requestName}`  
**Origin:** [Rule diagnostic](README.md#poro-d58ff9d3a85d09fd)  
**Diagnostic:** The resource "DppBaseResource" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `DppBaseResource` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `DppBaseResource` is not registered.

### PORO-B79D79601D1E3DB3 — Unregistered resource

**Operation:** [`Microsoft.DataProtection.DppBaseResourceOperationGroup.getUpdateProtectionPolicyRequestsObjects`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/DppBaseResource.tsp#L239)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/resourceGuards/{resourceGuardsName}/updateProtectionPolicyRequests`  
**Origin:** [Rule diagnostic](README.md#poro-b79d79601d1e3db3)  
**Diagnostic:** The resource "DppBaseResource" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `DppBaseResource` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `DppBaseResource` is not registered.

### PORO-4C1233429B015250 — Unregistered resource

**Operation:** [`Microsoft.DataProtection.DppBaseResourceOperationGroup.getDefaultDeleteProtectedItemRequestsObject`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/DppBaseResource.tsp#L248)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/resourceGuards/{resourceGuardsName}/deleteProtectedItemRequests/{requestName}`  
**Origin:** [Rule diagnostic](README.md#poro-4c1233429b015250)  
**Diagnostic:** The resource "DppBaseResource" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `DppBaseResource` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `DppBaseResource` is not registered.

### PORO-20A2D3CAF797001E — Unregistered resource

**Operation:** [`Microsoft.DataProtection.DppBaseResourceOperationGroup.getDeleteProtectedItemRequestsObjects`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/DppBaseResource.tsp#L257)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/resourceGuards/{resourceGuardsName}/deleteProtectedItemRequests`  
**Origin:** [Rule diagnostic](README.md#poro-20a2d3caf797001e)  
**Diagnostic:** The resource "DppBaseResource" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `DppBaseResource` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `DppBaseResource` is not registered.

### PORO-42E74BB17D26ECFB — Unregistered resource

**Operation:** [`Microsoft.DataProtection.DppBaseResourceOperationGroup.getDefaultBackupSecurityPINRequestsObject`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/DppBaseResource.tsp#L267)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/resourceGuards/{resourceGuardsName}/getBackupSecurityPINRequests/{requestName}`  
**Origin:** [Rule diagnostic](README.md#poro-42e74bb17d26ecfb)  
**Diagnostic:** The resource "DppBaseResource" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `DppBaseResource` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `DppBaseResource` is not registered.

### PORO-6461BB08471B1125 — Unregistered resource

**Operation:** [`Microsoft.DataProtection.DppBaseResourceOperationGroup.getBackupSecurityPINRequestsObjects`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/DppBaseResource.tsp#L277)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/resourceGuards/{resourceGuardsName}/getBackupSecurityPINRequests`  
**Origin:** [Rule diagnostic](README.md#poro-6461bb08471b1125)  
**Diagnostic:** The resource "DppBaseResource" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `DppBaseResource` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `DppBaseResource` is not registered.

## Provider operation (2)

### PORO-F6497447863C96C1 — Provider operation

**Operation:** [`Microsoft.DataProtection.OperationResultOperationGroup.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/routes.tsp#L50)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.DataProtection/locations/{location}/operationResults/{operationId}`  
**Origin:** [Rule diagnostic](README.md#poro-f6497447863c96c1)  
**Diagnostic:** This read operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** If this operation is genuinely provider-scoped, add `@providerOperation` or use a provider operation template.

**Evidence:**

- Subscription, location-qualified provider route; no registered resource instance matched.
- Successful response 200 body: `Microsoft.DataProtection.OperationJobExtendedInfo` (other).
- Successful response 202 has no body.

### PORO-6FC44BE4B734525E — Provider operation

**Operation:** [`Microsoft.DataProtection.OperationStatusOperationGroup.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/routes.tsp#L84)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.DataProtection/locations/{location}/operationStatus/{operationId}`  
**Origin:** [Rule diagnostic](README.md#poro-6fc44be4b734525e)  
**Diagnostic:** This read operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** If this operation is genuinely provider-scoped, add `@providerOperation` or use a provider operation template.

**Evidence:**

- Subscription, location-qualified provider route; no registered resource instance matched.
- Successful response 200 body: `Microsoft.DataProtection.OperationResource` (other).

## Needs review (8)

### PORO-0431BCBD1C348F77 — Needs review

**Operation:** [`Microsoft.DataProtection.BackupVaultsOperationGroup.checkNameAvailability`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/routes.tsp#L24)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/locations/{location}/checkNameAvailability`  
**Origin:** [Rule diagnostic](README.md#poro-0431bcbd1c348f77)  
**Diagnostic:** This action operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.

### PORO-0F7B0D017407C576 — Needs review

**Operation:** [`Microsoft.DataProtection.OperationStatusResourceGroupContextOperationGroup.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/routes.tsp#L103)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/operationStatus/{operationId}`  
**Origin:** [Rule diagnostic](README.md#poro-0f7b0d017407c576)  
**Diagnostic:** This read operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Microsoft.DataProtection.OperationResource` (other).

### PORO-990DD89994346AD6 — Needs review

**Operation:** [`Microsoft.DataProtection.BackupInstancesOperationGroup.triggerCrossRegionRestore`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/routes.tsp#L137)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/locations/{location}/crossRegionRestore`  
**Origin:** [Rule diagnostic](README.md#poro-990dd89994346ad6)  
**Diagnostic:** This action operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.

### PORO-DF9817FF9314AA15 — Needs review

**Operation:** [`Microsoft.DataProtection.BackupInstancesOperationGroup.validateCrossRegionRestore`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/routes.tsp#L158)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/locations/{location}/validateCrossRegionRestore`  
**Origin:** [Rule diagnostic](README.md#poro-df9817ff9314aa15)  
**Diagnostic:** This action operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.

### PORO-2AE9255CEFECA744 — Needs review

**Operation:** [`Microsoft.DataProtection.FetchSecondaryRecoveryPointsOperationGroup.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/routes.tsp#L183)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/locations/{location}/fetchSecondaryRecoveryPoints`  
**Origin:** [Rule diagnostic](README.md#poro-2ae9255cefeca744)  
**Diagnostic:** This action operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.

### PORO-344881680BE108EB — Needs review

**Operation:** [`Microsoft.DataProtection.FetchCrossRegionRestoreJobOperationGroup.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/routes.tsp#L218)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/locations/{location}/fetchCrossRegionRestoreJob`  
**Origin:** [Rule diagnostic](README.md#poro-344881680be108eb)  
**Diagnostic:** This action operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.

### PORO-CFE583AA20D851AD — Needs review

**Operation:** [`Microsoft.DataProtection.FetchCrossRegionRestoreJobsOperationGroup.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/routes.tsp#L240)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/locations/{location}/fetchCrossRegionRestoreJobs`  
**Origin:** [Rule diagnostic](README.md#poro-cfe583aa20d851ad)  
**Diagnostic:** This action operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.

### PORO-B78E91BDA9EDB01D — Needs review

**Operation:** [`Microsoft.DataProtection.BackupInstancesExtensionRoutingOperationGroup.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/routes.tsp#L269)  
**HTTP:** `GET /{resourceId}/providers/Microsoft.DataProtection/backupInstances`  
**Origin:** [Rule diagnostic](README.md#poro-b78e91bda9edb01d)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Microsoft.DataProtection.BackupInstanceResourceList` (resource-list).
