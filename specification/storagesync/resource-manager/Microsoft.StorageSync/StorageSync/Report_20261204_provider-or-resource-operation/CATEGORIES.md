# Categorized ARM operation findings

- Spec: `specification/storagesync/resource-manager/Microsoft.StorageSync/StorageSync`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Provider operation (2)

### PORO-5E80536E25DD4977 — Provider operation

**Operation:** [`Microsoft.StorageSync.Operations.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/storagesync/resource-manager/Microsoft.StorageSync/StorageSync/main.tsp#L66)  
**HTTP:** `GET /providers/Microsoft.StorageSync/operations`  
**Origin:** [Rule diagnostic](README.md#poro-5e80536e25dd4977)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** If this operation is genuinely provider-scoped, add `@providerOperation` or use a provider operation template.

**Evidence:**

- Tenant provider route; no registered resource instance matched.
- Successful response 200 body: `Microsoft.StorageSync.OperationEntityListResult` (other).

### PORO-EECBE278467DF563 — Provider operation

**Operation:** [`Microsoft.StorageSync.locationOperationStatusGet`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/storagesync/resource-manager/Microsoft.StorageSync/StorageSync/routes.tsp#L45)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.StorageSync/locations/{locationName}/operations/{operationId}`  
**Origin:** [Rule diagnostic](README.md#poro-eecbe278467df563)  
**Diagnostic:** This read operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** If this operation is genuinely provider-scoped, add `@providerOperation` or use a provider operation template.

**Evidence:**

- Subscription, location-qualified provider route; no registered resource instance matched.
- Successful response 200 body: `Microsoft.StorageSync.LocationOperationStatus` (other).

## Needs review (1)

### PORO-B679C1290FD2D9FC — Needs review

**Operation:** [`Microsoft.StorageSync.OperationStatusOperationGroup.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/storagesync/resource-manager/Microsoft.StorageSync/StorageSync/routes.tsp#L79)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageSync/locations/{locationName}/workflows/{workflowId}/operations/{operationId}`  
**Origin:** [Rule diagnostic](README.md#poro-b679c1290fd2d9fc)  
**Diagnostic:** This read operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Microsoft.StorageSync.OperationStatus` (other).
