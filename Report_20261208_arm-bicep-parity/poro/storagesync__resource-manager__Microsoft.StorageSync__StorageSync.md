# PORO violations: storagesync › Microsoft.StorageSync/StorageSync

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [storagesync › Microsoft.StorageSync/StorageSync](../specs/storagesync__resource-manager__Microsoft.StorageSync__StorageSync.md)

## Type/function not in Bicep (3)

- [PORO-5E80536E25DD4977](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/storagesync/resource-manager/Microsoft.StorageSync/StorageSync/main.tsp#L66) `provider-operation` GET `/providers/Microsoft.StorageSync/operations` — `list`
  - Bicep has no resource type `Microsoft.StorageSync/operations` in `storagesync`.
- [PORO-EECBE278467DF563](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/storagesync/resource-manager/Microsoft.StorageSync/StorageSync/routes.tsp#L45) `provider-operation` GET `/subscriptions/{subscriptionId}/providers/Microsoft.StorageSync/locations/{locationName}/operations/{operationId}` — `locationOperationStatusGet`
  - Bicep has no resource type `Microsoft.StorageSync/locations/operations` in `storagesync`.
- [PORO-B679C1290FD2D9FC](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/storagesync/resource-manager/Microsoft.StorageSync/StorageSync/routes.tsp#L79) `needs-review` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageSync/locations/{locationName}/workflows/{workflowId}/operations/{operationId}` — `get`
  - Bicep has no resource type `Microsoft.StorageSync/locations/workflows/operations` in `storagesync`.
