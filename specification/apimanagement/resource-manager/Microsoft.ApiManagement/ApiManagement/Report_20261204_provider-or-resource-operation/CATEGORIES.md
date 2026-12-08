# Categorized ARM operation findings

- Spec: `specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## No operation decorator (1)

### PORO-4E9BF24468FA74F8 — No operation decorator

**Operation:** [`Microsoft.ApiManagement.ApiExportOperationGroup.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/routes.tsp#L23)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/apis/{apiId}?export=true`  
**Origin:** [Rule diagnostic](README.md#poro-4e9bf24468fa74f8)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Associate this operation with `ServiceApis` using `@armResourceRead` or a matching template. Confirm the intended lifecycle or action semantics before changing it.

**Evidence:**

- The instance route matches registered resource `ServiceApis` (`Microsoft.ApiManagement/service/apis`).
- Registered resource: https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/ApiContract.tsp#L16

## Provider operation (2)

### PORO-7818FFF59430C269 — Provider operation

**Operation:** [`Microsoft.ApiManagement.OperationStatusOperationGroup.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/routes.tsp#L175)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.ApiManagement/locations/{location}/operationStatuses/{operationId}`  
**Origin:** [Rule diagnostic](README.md#poro-7818fff59430c269)  
**Diagnostic:** This read operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** If this operation is genuinely provider-scoped, add `@providerOperation` or use a provider operation template.

**Evidence:**

- Subscription, location-qualified provider route; no registered resource instance matched.
- Successful response 200 body: `Azure.ResourceManager.CommonTypes.OperationStatusResult` (other).

### PORO-609ABE761D304B7A — Provider operation

**Operation:** [`Microsoft.ApiManagement.OperationsResultsOperationGroup.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/routes.tsp#L198)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.ApiManagement/locations/{location}/operationResults/{operationId}`  
**Origin:** [Rule diagnostic](README.md#poro-609abe761d304b7a)  
**Diagnostic:** This read operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** If this operation is genuinely provider-scoped, add `@providerOperation` or use a provider operation template.

**Evidence:**

- Subscription, location-qualified provider route; no registered resource instance matched.
- Successful response 200 has no body.
- Successful response 202 has no body.

## Needs review (5)

### PORO-58B4F2844772D727 — Needs review

**Operation:** [`Microsoft.ApiManagement.WorkspaceNotification.checkEntityExists`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp#L476)  
**HTTP:** `HEAD /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/workspaces/{workspaceId}/notifications/{notificationName}/recipientUsers/{userId}`  
**Origin:** [Rule diagnostic](README.md#poro-58b4f2844772d727)  
**Diagnostic:** This checkExistence operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.

### PORO-E578DC92E2E15813 — Needs review

**Operation:** [`Microsoft.ApiManagement.WorkspaceNotification.delete`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp#L510)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/workspaces/{workspaceId}/notifications/{notificationName}/recipientUsers/{userId}`  
**Origin:** [Rule diagnostic](README.md#poro-e578dc92e2e15813)  
**Diagnostic:** This delete operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.

### PORO-1EEA58C96B895847 — Needs review

**Operation:** [`Microsoft.ApiManagement.WorkspaceNotification.workspaceNotificationRecipientEmailCheckEntityExists`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp#L530)  
**HTTP:** `HEAD /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/workspaces/{workspaceId}/notifications/{notificationName}/recipientEmails/{email}`  
**Origin:** [Rule diagnostic](README.md#poro-1eea58c96b895847)  
**Diagnostic:** This checkExistence operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.

### PORO-986A3241ABE61D62 — Needs review

**Operation:** [`Microsoft.ApiManagement.WorkspaceNotification.workspaceNotificationRecipientEmailDelete`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp#L561)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/workspaces/{workspaceId}/notifications/{notificationName}/recipientEmails/{email}`  
**Origin:** [Rule diagnostic](README.md#poro-986a3241abe61d62)  
**Diagnostic:** This delete operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.

### PORO-259E0E69E0E21FB7 — Needs review

**Operation:** [`Microsoft.ApiManagement.WorkspaceApiExportOperationGroup.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/routes.tsp#L122)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/workspaces/{workspaceId}/apis/{apiId}?export=true`  
**Origin:** [Rule diagnostic](README.md#poro-259e0e69e0e21fb7)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Microsoft.ApiManagement.ApiExportResult` (other).
