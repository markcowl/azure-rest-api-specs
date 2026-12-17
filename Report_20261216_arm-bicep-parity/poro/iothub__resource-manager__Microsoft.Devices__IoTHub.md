# PORO violations: iothub › Microsoft.Devices/IoTHub

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [iothub › Microsoft.Devices/IoTHub](../specs/iothub__resource-manager__Microsoft.Devices__IoTHub.md)

## Type/function not in Bicep (3)

- [PORO-D5A98D83725C7086](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L359) `no-operation-decorator` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Devices/IotHubs/{resourceName}/IotHubStats` — `getStats`
  - Bicep has no resource type `Microsoft.Devices/IotHubs/IotHubStats` in `iothub`.
- [PORO-0586C923974079A3](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/GroupIdInformation.tsp#L72) `unregistered-resource` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Devices/iotHubs/{resourceName}/privateLinkResources` — `list`
  - Bicep has no resource type `Microsoft.Devices/iotHubs/privateLinkResources` in `iothub`.
- [PORO-EF8AE2B570D0119D](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/GroupIdInformation.tsp#L64) `unregistered-resource` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Devices/iotHubs/{resourceName}/privateLinkResources/{groupId}` — `get`
  - Bicep has no resource type `Microsoft.Devices/iotHubs/privateLinkResources` in `iothub`.
