# provider-or-resource-operation details

- Spec: `specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/provider-or-resource-operation`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### PORO-5F346884DE1E5C0F

**Operation:** [`Microsoft.Maintenance.ScheduledEventOperationGroup.acknowledge`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/routes.tsp#L28)  
**Location:** [`specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/routes.tsp:28:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/routes.tsp#L28)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Compute/{resourceType}/{resourceName}/providers/Microsoft.Maintenance/scheduledevents/{scheduledEventId}/acknowledge`  
**Diagnostic (warning, missing-resource):** This action operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (associate-resource-operation):** Review the operation's intended role. If it is a resource operation, use `@armResourceAction` or a matching template with its exact registered resource model; register that model if necessary. Only if it is genuinely provider-scoped, use `@providerOperation` or a standard provider operation template. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `POST /subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Compute/{resourceType}/{resourceName}/providers/Microsoft.Maintenance/scheduledevents/{scheduledEventId}/acknowledge`.
- The diagnostic describes a resource-shaped `action` operation; this is a route heuristic, not proof of the operation's intended role.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-EBC1DE873189E02F

**Operation:** [`Microsoft.Maintenance.ScheduledEventOperationGroup.acknowledgeList`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/routes.tsp#L62)  
**Location:** [`specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/routes.tsp:62:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/routes.tsp#L62)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Compute/{resourceType}/{resourceName}/providers/Microsoft.Maintenance/scheduledevents`  
**Diagnostic (warning, unclassified):** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (review-operation-classification):** Review the operation's intended role. Use `@providerOperation` or a standard provider template only for a genuine provider operation. If it belongs to a resource, use `@armResourceAction` or a matching template with its registered model. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `POST /subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Compute/{resourceType}/{resourceName}/providers/Microsoft.Maintenance/scheduledevents`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-EEE33DEC8380B5C8

**Operation:** [`Microsoft.Maintenance.ApplyUpdatesOperationGroup.createOrUpdateParent`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/routes.tsp#L98)  
**Location:** [`specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/routes.tsp:98:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/routes.tsp#L98)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/{providerName}/{resourceParentType}/{resourceParentName}/{resourceType}/{resourceName}/providers/Microsoft.Maintenance/applyUpdates/default`  
**Diagnostic (warning, unclassified):** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (review-operation-classification):** Review the operation's intended role. Use `@providerOperation` or a standard provider template only for a genuine provider operation. If it belongs to a resource, use `@armResourceCreateOrUpdate` or a matching template with its registered model. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `PUT /subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/{providerName}/{resourceParentType}/{resourceParentName}/{resourceType}/{resourceName}/providers/Microsoft.Maintenance/applyUpdates/default`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-7C1D1E8839310087

**Operation:** [`Microsoft.Maintenance.ApplyUpdatesOperationGroup.createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/routes.tsp#L143)  
**Location:** [`specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/routes.tsp:143:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/routes.tsp#L143)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/{providerName}/{resourceType}/{resourceName}/providers/Microsoft.Maintenance/applyUpdates/default`  
**Diagnostic (warning, unclassified):** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (review-operation-classification):** Review the operation's intended role. Use `@providerOperation` or a standard provider template only for a genuine provider operation. If it belongs to a resource, use `@armResourceCreateOrUpdate` or a matching template with its registered model. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `PUT /subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/{providerName}/{resourceType}/{resourceName}/providers/Microsoft.Maintenance/applyUpdates/default`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-33C191A88ABF7A8B

**Operation:** [`Microsoft.Maintenance.ApplyUpdateForResourceGroupOperationGroup.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/routes.tsp#L183)  
**Location:** [`specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/routes.tsp:183:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/routes.tsp#L183)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Maintenance/applyUpdates`  
**Diagnostic (warning, missing-resource):** This list operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (associate-resource-operation):** Review the operation's intended role. If it is a resource operation, use `@armResourceList` or a matching template with its exact registered resource model; register that model if necessary. Only if it is genuinely provider-scoped, use `@providerOperation` or a standard provider operation template. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Maintenance/applyUpdates`.
- The diagnostic describes a resource-shaped `list` operation; this is a route heuristic, not proof of the operation's intended role.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-7B7FFFF239EC960F

**Operation:** [`Microsoft.Maintenance.ConfigurationAssignmentForResourceGroupOperationGroup.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/routes.tsp#L202)  
**Location:** [`specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/routes.tsp:202:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/routes.tsp#L202)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/{providerName}/{resourceType}/{resourceName}/providers/Microsoft.Maintenance/configurationAssignments`  
**Diagnostic (warning, unclassified):** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (review-operation-classification):** Review the operation's intended role. Use `@providerOperation` or a standard provider template only for a genuine provider operation. If it belongs to a resource, use `@armResourceRead` or `@armResourceList` or a matching template with its registered model. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/{providerName}/{resourceType}/{resourceName}/providers/Microsoft.Maintenance/configurationAssignments`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-EE45C59E2F5EF2A6

**Operation:** [`Microsoft.Maintenance.UpdatesOperationGroup.listParent`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/routes.tsp#L239)  
**Location:** [`specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/routes.tsp:239:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/routes.tsp#L239)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/{providerName}/{resourceParentType}/{resourceParentName}/{resourceType}/{resourceName}/providers/Microsoft.Maintenance/updates`  
**Diagnostic (warning, unclassified):** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (review-operation-classification):** Review the operation's intended role. Use `@providerOperation` or a standard provider template only for a genuine provider operation. If it belongs to a resource, use `@armResourceRead` or `@armResourceList` or a matching template with its registered model. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/{providerName}/{resourceParentType}/{resourceParentName}/{resourceType}/{resourceName}/providers/Microsoft.Maintenance/updates`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-9DE54366BA4510A4

**Operation:** [`Microsoft.Maintenance.UpdatesOperationGroup.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/routes.tsp#L282)  
**Location:** [`specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/routes.tsp:282:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/routes.tsp#L282)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/{providerName}/{resourceType}/{resourceName}/providers/Microsoft.Maintenance/updates`  
**Diagnostic (warning, unclassified):** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (review-operation-classification):** Review the operation's intended role. Use `@providerOperation` or a standard provider template only for a genuine provider operation. If it belongs to a resource, use `@armResourceRead` or `@armResourceList` or a matching template with its registered model. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/{providerName}/{resourceType}/{resourceName}/providers/Microsoft.Maintenance/updates`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.
