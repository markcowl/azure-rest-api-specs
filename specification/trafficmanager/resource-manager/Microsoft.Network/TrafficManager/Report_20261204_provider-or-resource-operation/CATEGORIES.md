# Categorized ARM operation findings

- Spec: `specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Unregistered resource (15)

### PORO-9BAD4135EAE050FD — Unregistered resource

**Operation:** [`Microsoft.Network.Endpoints.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/Endpoint.tsp#L63)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/trafficmanagerprofiles/{profileName}/{endpointType}/{endpointName}`  
**Origin:** [Rule diagnostic](README.md#poro-9bad4135eae050fd)  
**Diagnostic:** The resource "Endpoint" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `Endpoint` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `Endpoint` is not registered.

### PORO-B5EA6C7CA121698D — Unregistered resource

**Operation:** [`Microsoft.Network.Endpoints.createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/Endpoint.tsp#L68)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/trafficmanagerprofiles/{profileName}/{endpointType}/{endpointName}`  
**Origin:** [Rule diagnostic](README.md#poro-b5ea6c7ca121698d)  
**Diagnostic:** The resource "Endpoint" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `Endpoint` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `Endpoint` is not registered.

### PORO-89ADE2C5FB242E87 — Unregistered resource

**Operation:** [`Microsoft.Network.Endpoints.update`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/Endpoint.tsp#L74)  
**HTTP:** `PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/trafficmanagerprofiles/{profileName}/{endpointType}/{endpointName}`  
**Origin:** [Rule diagnostic](README.md#poro-89ade2c5fb242e87)  
**Diagnostic:** The resource "Endpoint" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `Endpoint` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `Endpoint` is not registered.

### PORO-ACCE6793071BACF2 — Unregistered resource

**Operation:** [`Microsoft.Network.Endpoints.delete`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/Endpoint.tsp#L80)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/trafficmanagerprofiles/{profileName}/{endpointType}/{endpointName}`  
**Origin:** [Rule diagnostic](README.md#poro-acce6793071bacf2)  
**Diagnostic:** The resource "Endpoint" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `Endpoint` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `Endpoint` is not registered.

### PORO-FD6941BA7A1EAAC0 — Unregistered resource

**Operation:** [`Microsoft.Network.HeatMapModels.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/HeatMapModel.tsp#L59)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/trafficmanagerprofiles/{profileName}/heatMaps/{heatMapType}`  
**Origin:** [Rule diagnostic](README.md#poro-fd6941ba7a1eaac0)  
**Diagnostic:** The resource "HeatMapModel" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `HeatMapModel` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `HeatMapModel` is not registered.

### PORO-35957AF5768BBB0D — Unregistered resource

**Operation:** [`Microsoft.Network.Profiles.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/Profile.tsp#L48)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/trafficmanagerprofiles/{profileName}`  
**Origin:** [Rule diagnostic](README.md#poro-35957af5768bbb0d)  
**Diagnostic:** The resource "Profile" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `Profile` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `Profile` is not registered.

### PORO-E590EFAA9A59E429 — Unregistered resource

**Operation:** [`Microsoft.Network.Profiles.createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/Profile.tsp#L53)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/trafficmanagerprofiles/{profileName}`  
**Origin:** [Rule diagnostic](README.md#poro-e590efaa9a59e429)  
**Diagnostic:** The resource "Profile" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `Profile` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `Profile` is not registered.

### PORO-7CA0CF161A2D1151 — Unregistered resource

**Operation:** [`Microsoft.Network.Profiles.update`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/Profile.tsp#L59)  
**HTTP:** `PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/trafficmanagerprofiles/{profileName}`  
**Origin:** [Rule diagnostic](README.md#poro-7ca0cf161a2d1151)  
**Diagnostic:** The resource "Profile" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `Profile` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `Profile` is not registered.

### PORO-07C4DDE87E50EAB3 — Unregistered resource

**Operation:** [`Microsoft.Network.Profiles.delete`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/Profile.tsp#L65)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/trafficmanagerprofiles/{profileName}`  
**Origin:** [Rule diagnostic](README.md#poro-07c4dde87e50eab3)  
**Diagnostic:** The resource "Profile" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `Profile` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `Profile` is not registered.

### PORO-CC1D3E1A456D430B — Unregistered resource

**Operation:** [`Microsoft.Network.Profiles.listBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/Profile.tsp#L74)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Network/trafficmanagerprofiles`  
**Origin:** [Rule diagnostic](README.md#poro-cc1d3e1a456d430b)  
**Diagnostic:** The resource "Profile" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `Profile` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `Profile` is not registered.

### PORO-39C2621EDBAFC309 — Unregistered resource

**Operation:** [`Microsoft.Network.Profiles.listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/Profile.tsp#L87)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/trafficmanagerprofiles`  
**Origin:** [Rule diagnostic](README.md#poro-39c2621edbafc309)  
**Diagnostic:** The resource "Profile" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `Profile` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `Profile` is not registered.

### PORO-6AD27CFD0BA8100D — Unregistered resource

**Operation:** [`Microsoft.Network.TrafficManagerGeographicHierarchies.getDefault`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/TrafficManagerGeographicHierarchy.tsp#L46)  
**HTTP:** `GET /providers/Microsoft.Network/trafficManagerGeographicHierarchies/default`  
**Origin:** [Rule diagnostic](README.md#poro-6ad27cfd0ba8100d)  
**Diagnostic:** The resource "TrafficManagerGeographicHierarchy" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `TrafficManagerGeographicHierarchy` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `TrafficManagerGeographicHierarchy` is not registered.

### PORO-2CBF31C253884AC6 — Unregistered resource

**Operation:** [`Microsoft.Network.UserMetricsModels.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/UserMetricsModel.tsp#L48)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Network/trafficManagerUserMetricsKeys/default`  
**Origin:** [Rule diagnostic](README.md#poro-2cbf31c253884ac6)  
**Diagnostic:** The resource "UserMetricsModel" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `UserMetricsModel` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `UserMetricsModel` is not registered.

### PORO-22819D48428CE4CF — Unregistered resource

**Operation:** [`Microsoft.Network.UserMetricsModels.createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/UserMetricsModel.tsp#L54)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/providers/Microsoft.Network/trafficManagerUserMetricsKeys/default`  
**Origin:** [Rule diagnostic](README.md#poro-22819d48428ce4cf)  
**Diagnostic:** The resource "UserMetricsModel" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `UserMetricsModel` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `UserMetricsModel` is not registered.

### PORO-1016C9B5DD639D26 — Unregistered resource

**Operation:** [`Microsoft.Network.UserMetricsModels.delete`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/UserMetricsModel.tsp#L65)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/providers/Microsoft.Network/trafficManagerUserMetricsKeys/default`  
**Origin:** [Rule diagnostic](README.md#poro-1016c9b5dd639d26)  
**Diagnostic:** The resource "UserMetricsModel" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `UserMetricsModel` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `UserMetricsModel` is not registered.
