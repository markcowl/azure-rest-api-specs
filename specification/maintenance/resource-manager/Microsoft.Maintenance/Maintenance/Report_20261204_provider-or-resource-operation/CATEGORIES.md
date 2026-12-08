# Categorized ARM operation findings

- Spec: `specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## No operation decorator (1)

### PORO-7B7FFFF239EC960F — No operation decorator

**Operation:** [`Microsoft.Maintenance.ConfigurationAssignmentForResourceGroupOperationGroup.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/routes.tsp#L202)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/{providerName}/{resourceType}/{resourceName}/providers/Microsoft.Maintenance/configurationAssignments`  
**Origin:** [Rule diagnostic](README.md#poro-7b7ffff239ec960f)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Associate this operation with `MaintenanceGroupConfigurationAssignment` using `@armResourceList` or a matching template. Confirm the intended lifecycle or action semantics before changing it.

**Evidence:**

- The collection route matches registered resource `MaintenanceGroupConfigurationAssignment` (`Microsoft.Maintenance/configurationAssignments`).
- Registered resource: https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/ConfigurationAssignment.tsp#L13

## Needs review (7)

### PORO-5F346884DE1E5C0F — Needs review

**Operation:** [`Microsoft.Maintenance.ScheduledEventOperationGroup.acknowledge`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/routes.tsp#L28)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Compute/{resourceType}/{resourceName}/providers/Microsoft.Maintenance/scheduledevents/{scheduledEventId}/acknowledge`  
**Origin:** [Rule diagnostic](README.md#poro-5f346884de1e5c0f)  
**Diagnostic:** This action operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.

### PORO-EBC1DE873189E02F — Needs review

**Operation:** [`Microsoft.Maintenance.ScheduledEventOperationGroup.acknowledgeList`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/routes.tsp#L62)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Compute/{resourceType}/{resourceName}/providers/Microsoft.Maintenance/scheduledevents`  
**Origin:** [Rule diagnostic](README.md#poro-ebc1de873189e02f)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.

### PORO-EEE33DEC8380B5C8 — Needs review

**Operation:** [`Microsoft.Maintenance.ApplyUpdatesOperationGroup.createOrUpdateParent`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/routes.tsp#L98)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/{providerName}/{resourceParentType}/{resourceParentName}/{resourceType}/{resourceName}/providers/Microsoft.Maintenance/applyUpdates/default`  
**Origin:** [Rule diagnostic](README.md#poro-eee33dec8380b5c8)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Microsoft.Maintenance.ApplyUpdate` (resource).
- Successful response 201 body: `Microsoft.Maintenance.ApplyUpdate` (resource).

### PORO-7C1D1E8839310087 — Needs review

**Operation:** [`Microsoft.Maintenance.ApplyUpdatesOperationGroup.createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/routes.tsp#L143)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/{providerName}/{resourceType}/{resourceName}/providers/Microsoft.Maintenance/applyUpdates/default`  
**Origin:** [Rule diagnostic](README.md#poro-7c1d1e8839310087)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Microsoft.Maintenance.ApplyUpdate` (resource).
- Successful response 201 body: `Microsoft.Maintenance.ApplyUpdate` (resource).

### PORO-33C191A88ABF7A8B — Needs review

**Operation:** [`Microsoft.Maintenance.ApplyUpdateForResourceGroupOperationGroup.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/routes.tsp#L183)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Maintenance/applyUpdates`  
**Origin:** [Rule diagnostic](README.md#poro-33c191a88abf7a8b)  
**Diagnostic:** This list operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Microsoft.Maintenance.ListApplyUpdate` (resource-list).

### PORO-EE45C59E2F5EF2A6 — Needs review

**Operation:** [`Microsoft.Maintenance.UpdatesOperationGroup.listParent`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/routes.tsp#L239)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/{providerName}/{resourceParentType}/{resourceParentName}/{resourceType}/{resourceName}/providers/Microsoft.Maintenance/updates`  
**Origin:** [Rule diagnostic](README.md#poro-ee45c59e2f5ef2a6)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Microsoft.Maintenance.ListUpdatesResult` (other).

### PORO-9DE54366BA4510A4 — Needs review

**Operation:** [`Microsoft.Maintenance.UpdatesOperationGroup.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/routes.tsp#L282)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/{providerName}/{resourceType}/{resourceName}/providers/Microsoft.Maintenance/updates`  
**Origin:** [Rule diagnostic](README.md#poro-9de54366ba4510a4)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Microsoft.Maintenance.ListUpdatesResult` (other).
