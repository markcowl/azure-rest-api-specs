# PORO violations: storagesync › Microsoft.StorageSync/StorageSync

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [storagesync › Microsoft.StorageSync/StorageSync](../specs/storagesync__resource-manager__Microsoft.StorageSync__StorageSync.md)

## Type/function not in Bicep (3)

- [PORO-D07281AA4860F658](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/storagesync/resource-manager/Microsoft.StorageSync/StorageSync/main.tsp#L67) `provider-operation` GET `/providers/Microsoft.StorageSync/operations` — `list`
  - Bicep has no resource type `Microsoft.StorageSync/operations` in `storagesync`.
- [PORO-B298D070E7F617C3](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/storagesync/resource-manager/Microsoft.StorageSync/StorageSync/routes.tsp#L47) `provider-operation` GET `/subscriptions/{subscriptionId}/providers/Microsoft.StorageSync/locations/{locationName}/operations/{operationId}` — `locationOperationStatusGet`
  - Bicep has no resource type `Microsoft.StorageSync/locations/operations` in `storagesync`.
- [PORO-D7C899376C2C5BF3](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/storagesync/resource-manager/Microsoft.StorageSync/StorageSync/routes.tsp#L82) `needs-review` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StorageSync/locations/{locationName}/workflows/{workflowId}/operations/{operationId}` — `get`
  - Bicep has no resource type `Microsoft.StorageSync/locations/workflows/operations` in `storagesync`.
