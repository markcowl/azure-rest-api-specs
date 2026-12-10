# PORO violations: iothub › Microsoft.Devices/IoTHub

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [iothub › Microsoft.Devices/IoTHub](../specs/iothub__resource-manager__Microsoft.Devices__IoTHub.md)

## Type/function not in Bicep (3)

- [PORO-C1B589694E4EDA98](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L339) `no-operation-decorator` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Devices/IotHubs/{resourceName}/IotHubStats` — `getStats`
  - Bicep has no resource type `Microsoft.Devices/IotHubs/IotHubStats` in `iothub`.
- [PORO-A9325B4BB507E9D4](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/GroupIdInformation.tsp#L70) `unregistered-resource` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Devices/iotHubs/{resourceName}/privateLinkResources` — `list`
  - Bicep has no resource type `Microsoft.Devices/iotHubs/privateLinkResources` in `iothub`.
- [PORO-0EC9EE9F4CFD5108](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/GroupIdInformation.tsp#L63) `unregistered-resource` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Devices/iotHubs/{resourceName}/privateLinkResources/{groupId}` — `get`
  - Bicep has no resource type `Microsoft.Devices/iotHubs/privateLinkResources` in `iothub`.
