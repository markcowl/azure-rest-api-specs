# Categorized ARM operation findings

- Spec: `specification/iothub/resource-manager/Microsoft.Devices/IoTHub`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Unregistered resource (2)

### PORO-0EC9EE9F4CFD5108 — Unregistered resource

**Operation:** [`Microsoft.Devices.GroupIdInformations.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/GroupIdInformation.tsp#L63)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Devices/iotHubs/{resourceName}/privateLinkResources/{groupId}`  
**Origin:** [Rule diagnostic](README.md#poro-0ec9ee9f4cfd5108)  
**Diagnostic:** The resource "GroupIdInformation" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `GroupIdInformation` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `GroupIdInformation` is not registered.

### PORO-A9325B4BB507E9D4 — Unregistered resource

**Operation:** [`Microsoft.Devices.GroupIdInformations.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/GroupIdInformation.tsp#L70)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Devices/iotHubs/{resourceName}/privateLinkResources`  
**Origin:** [Rule diagnostic](README.md#poro-a9325b4bb507e9d4)  
**Diagnostic:** The resource "GroupIdInformation" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `GroupIdInformation` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `GroupIdInformation` is not registered.

## No operation decorator (1)

### PORO-C1B589694E4EDA98 — No operation decorator

**Operation:** [`Microsoft.Devices.IotHubDescriptionOperationGroup.getStats`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L339)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Devices/IotHubs/{resourceName}/IotHubStats`  
**Origin:** [Rule diagnostic](README.md#poro-c1b589694e4eda98)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Associate this operation with `IotHubDescription` using `@armResourceAction` or a matching template. Confirm the intended lifecycle or action semantics before changing it.

**Evidence:**

- The action route matches registered resource `IotHubDescription` (`Microsoft.Devices/IotHubs`).
- Registered resource: https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L13
