# Categorized ARM operation findings

- Spec: `specification/containerinstance/resource-manager/Microsoft.ContainerInstance/ContainerInstance`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Unregistered resource (11)

### PORO-4CC4A5137FD6D727 — Unregistered resource

**Operation:** [`Microsoft.ContainerInstance.ContainerGroups.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/containerinstance/resource-manager/Microsoft.ContainerInstance/ContainerInstance/ContainerGroup.tsp#L48)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerInstance/containerGroups/{containerGroupName}`  
**Origin:** [Rule diagnostic](README.md#poro-4cc4a5137fd6d727)  
**Diagnostic:** The resource "ContainerGroup" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `ContainerGroup` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `ContainerGroup` is not registered.

### PORO-07DCFCFE56EBD9F8 — Unregistered resource

**Operation:** [`Microsoft.ContainerInstance.ContainerGroups.createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/containerinstance/resource-manager/Microsoft.ContainerInstance/ContainerInstance/ContainerGroup.tsp#L54)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerInstance/containerGroups/{containerGroupName}`  
**Origin:** [Rule diagnostic](README.md#poro-07dcfcfe56ebd9f8)  
**Diagnostic:** The resource "ContainerGroup" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `ContainerGroup` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `ContainerGroup` is not registered.

### PORO-69CC89E12B58C9C6 — Unregistered resource

**Operation:** [`Microsoft.ContainerInstance.ContainerGroups.update`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/containerinstance/resource-manager/Microsoft.ContainerInstance/ContainerInstance/ContainerGroup.tsp#L66)  
**HTTP:** `PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerInstance/containerGroups/{containerGroupName}`  
**Origin:** [Rule diagnostic](README.md#poro-69cc89e12b58c9c6)  
**Diagnostic:** The resource "ContainerGroup" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `ContainerGroup` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `ContainerGroup` is not registered.

### PORO-A916977D79CC6AF1 — Unregistered resource

**Operation:** [`Microsoft.ContainerInstance.ContainerGroups.delete`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/containerinstance/resource-manager/Microsoft.ContainerInstance/ContainerInstance/ContainerGroup.tsp#L78)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerInstance/containerGroups/{containerGroupName}`  
**Origin:** [Rule diagnostic](README.md#poro-a916977d79cc6af1)  
**Diagnostic:** The resource "ContainerGroup" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `ContainerGroup` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `ContainerGroup` is not registered.

### PORO-8C6F74E39619D935 — Unregistered resource

**Operation:** [`Microsoft.ContainerInstance.ContainerGroups.restart`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/containerinstance/resource-manager/Microsoft.ContainerInstance/ContainerInstance/ContainerGroup.tsp#L93)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerInstance/containerGroups/{containerGroupName}/restart`  
**Origin:** [Rule diagnostic](README.md#poro-8c6f74e39619d935)  
**Diagnostic:** The resource "ContainerGroup" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `ContainerGroup` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `ContainerGroup` is not registered.

### PORO-5A43A473CDEE714D — Unregistered resource

**Operation:** [`Microsoft.ContainerInstance.ContainerGroups.stop`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/containerinstance/resource-manager/Microsoft.ContainerInstance/ContainerInstance/ContainerGroup.tsp#L107)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerInstance/containerGroups/{containerGroupName}/stop`  
**Origin:** [Rule diagnostic](README.md#poro-5a43a473cdee714d)  
**Diagnostic:** The resource "ContainerGroup" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `ContainerGroup` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `ContainerGroup` is not registered.

### PORO-2818F67CE2A7237B — Unregistered resource

**Operation:** [`Microsoft.ContainerInstance.ContainerGroups.start`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/containerinstance/resource-manager/Microsoft.ContainerInstance/ContainerInstance/ContainerGroup.tsp#L119)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerInstance/containerGroups/{containerGroupName}/start`  
**Origin:** [Rule diagnostic](README.md#poro-2818f67ce2a7237b)  
**Diagnostic:** The resource "ContainerGroup" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `ContainerGroup` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `ContainerGroup` is not registered.

### PORO-85EE3EF9184AC24F — Unregistered resource

**Operation:** [`Microsoft.ContainerInstance.ContainerGroups.getOutboundNetworkDependenciesEndpoints`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/containerinstance/resource-manager/Microsoft.ContainerInstance/ContainerInstance/ContainerGroup.tsp#L134)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerInstance/containerGroups/{containerGroupName}/outboundNetworkDependenciesEndpoints`  
**Origin:** [Rule diagnostic](README.md#poro-85ee3ef9184ac24f)  
**Diagnostic:** The resource "ContainerGroup" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `ContainerGroup` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `ContainerGroup` is not registered.

### PORO-00949AD76350E31A — Unregistered resource

**Operation:** [`Microsoft.ContainerInstance.ContainerGroups.listLogs`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/containerinstance/resource-manager/Microsoft.ContainerInstance/ContainerInstance/ContainerGroup.tsp#L147)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerInstance/containerGroups/{containerGroupName}/containers/{containerName}/logs`  
**Origin:** [Rule diagnostic](README.md#poro-00949ad76350e31a)  
**Diagnostic:** The resource "ContainerGroup" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `ContainerGroup` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `ContainerGroup` is not registered.

### PORO-1CA7E1BEA12CC89F — Unregistered resource

**Operation:** [`Microsoft.ContainerInstance.ContainerGroups.executeCommand`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/containerinstance/resource-manager/Microsoft.ContainerInstance/ContainerInstance/ContainerGroup.tsp#L179)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerInstance/containerGroups/{containerGroupName}/containers/{containerName}/exec`  
**Origin:** [Rule diagnostic](README.md#poro-1ca7e1bea12cc89f)  
**Diagnostic:** The resource "ContainerGroup" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `ContainerGroup` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `ContainerGroup` is not registered.

### PORO-16B40009C3CD8236 — Unregistered resource

**Operation:** [`Microsoft.ContainerInstance.ContainerGroups.attach`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/containerinstance/resource-manager/Microsoft.ContainerInstance/ContainerInstance/ContainerGroup.tsp#L198)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerInstance/containerGroups/{containerGroupName}/containers/{containerName}/attach`  
**Origin:** [Rule diagnostic](README.md#poro-16b40009c3cd8236)  
**Diagnostic:** The resource "ContainerGroup" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `ContainerGroup` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `ContainerGroup` is not registered.

## Needs review (1)

### PORO-E314A8A1203F4FC0 — Needs review

**Operation:** [`Microsoft.ContainerInstance.SubnetServiceAssociationLinkOperationGroup.delete`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/containerinstance/resource-manager/Microsoft.ContainerInstance/ContainerInstance/routes.tsp#L116)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworks/{virtualNetworkName}/subnets/{subnetName}/providers/Microsoft.ContainerInstance/serviceAssociationLinks/default`  
**Origin:** [Rule diagnostic](README.md#poro-e314a8a1203f4fc0)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
