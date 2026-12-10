# PORO violations: deviceregistry › Microsoft.DeviceRegistry/DeviceRegistry

[← PORO correlation](../lint-correlation.md)

## Type/function not in Bicep (3)

- [PORO-6BAABBD6657550B5](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/deviceregistry/resource-manager/Microsoft.DeviceRegistry/DeviceRegistry/main.tsp#L102) `provider-operation` GET `/subscriptions/{subscriptionId}/providers/Microsoft.DeviceRegistry/locations/{location}/asyncOperationStatuses/{operationId}` — `get`
  - Bicep has no resource type `Microsoft.DeviceRegistry/locations/asyncOperationStatuses` in `deviceregistry_0`, `deviceregistry_1`.
- [PORO-733D9CE89D32D4E8](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/deviceregistry/resource-manager/Microsoft.DeviceRegistry/DeviceRegistry/main.tsp#L81) `provider-operation` GET `/subscriptions/{subscriptionId}/providers/Microsoft.DeviceRegistry/locations/{location}/operationStatuses/{operationId}` — `get`
  - Bicep has no resource type `Microsoft.DeviceRegistry/locations/operationStatuses` in `deviceregistry_0`, `deviceregistry_1`.
- [PORO-8E96F64EE906C6F5](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/deviceregistry/resource-manager/Microsoft.DeviceRegistry/DeviceRegistry/jobRuns.tsp#L300) `no-operation-decorator` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceRegistry/namespaces/{namespaceName}/jobRuns` — `listByNamespace`
  - Bicep has no resource type `Microsoft.DeviceRegistry/namespaces/jobRuns` in `deviceregistry_0`, `deviceregistry_1`.
