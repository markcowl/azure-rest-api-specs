# Categorized ARM operation findings

- Spec: `specification/compute/resource-manager/Microsoft.Compute/Compute/Compute`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Unregistered resource (10)

### PORO-F479AB36080CB33F — Unregistered resource

**Operation:** [`Compute.VirtualMachineScaleSetExtensions.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineScaleSetExtension.tsp#L57)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}/extensions/{vmssExtensionName}`  
**Origin:** [Rule diagnostic](README.md#poro-f479ab36080cb33f)  
**Diagnostic:** The resource "VirtualMachineScaleSetExtension" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `VirtualMachineScaleSetExtension` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `VirtualMachineScaleSetExtension` is not registered.

### PORO-CC63D185BB010D7E — Unregistered resource

**Operation:** [`Compute.VirtualMachineScaleSetExtensions.createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineScaleSetExtension.tsp#L71)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}/extensions/{vmssExtensionName}`  
**Origin:** [Rule diagnostic](README.md#poro-cc63d185bb010d7e)  
**Diagnostic:** The resource "VirtualMachineScaleSetExtension" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `VirtualMachineScaleSetExtension` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `VirtualMachineScaleSetExtension` is not registered.

### PORO-C758514B30DAB10E — Unregistered resource

**Operation:** [`Compute.VirtualMachineScaleSetExtensions.update`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineScaleSetExtension.tsp#L81)  
**HTTP:** `PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}/extensions/{vmssExtensionName}`  
**Origin:** [Rule diagnostic](README.md#poro-c758514b30dab10e)  
**Diagnostic:** The resource "VirtualMachineScaleSetExtension" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `VirtualMachineScaleSetExtension` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `VirtualMachineScaleSetExtension` is not registered.

### PORO-FBDC472D9A097122 — Unregistered resource

**Operation:** [`Compute.VirtualMachineScaleSetExtensions.delete`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineScaleSetExtension.tsp#L99)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}/extensions/{vmssExtensionName}`  
**Origin:** [Rule diagnostic](README.md#poro-fbdc472d9a097122)  
**Diagnostic:** The resource "VirtualMachineScaleSetExtension" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `VirtualMachineScaleSetExtension` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `VirtualMachineScaleSetExtension` is not registered.

### PORO-FE6C42B1665A4A63 — Unregistered resource

**Operation:** [`Compute.VirtualMachineScaleSetExtensions.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineScaleSetExtension.tsp#L104)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}/extensions`  
**Origin:** [Rule diagnostic](README.md#poro-fe6c42b1665a4a63)  
**Diagnostic:** The resource "VirtualMachineScaleSetExtension" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `VirtualMachineScaleSetExtension` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `VirtualMachineScaleSetExtension` is not registered.

### PORO-60A4828BA693FE97 — Unregistered resource

**Operation:** [`Compute.VirtualMachineScaleSetVMExtensions.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineScaleSetVMExtension.tsp#L97)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}/virtualMachines/{instanceId}/extensions/{vmExtensionName}`  
**Origin:** [Rule diagnostic](README.md#poro-60a4828ba693fe97)  
**Diagnostic:** The resource "VirtualMachineScaleSetVMExtension" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `VirtualMachineScaleSetVMExtension` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `VirtualMachineScaleSetVMExtension` is not registered.

### PORO-3528FA71114DC3DF — Unregistered resource

**Operation:** [`Compute.VirtualMachineScaleSetVMExtensions.createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineScaleSetVMExtension.tsp#L113)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}/virtualMachines/{instanceId}/extensions/{vmExtensionName}`  
**Origin:** [Rule diagnostic](README.md#poro-3528fa71114dc3df)  
**Diagnostic:** The resource "VirtualMachineScaleSetVMExtension" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `VirtualMachineScaleSetVMExtension` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `VirtualMachineScaleSetVMExtension` is not registered.

### PORO-C35420518CB9C362 — Unregistered resource

**Operation:** [`Compute.VirtualMachineScaleSetVMExtensions.update`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineScaleSetVMExtension.tsp#L125)  
**HTTP:** `PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}/virtualMachines/{instanceId}/extensions/{vmExtensionName}`  
**Origin:** [Rule diagnostic](README.md#poro-c35420518cb9c362)  
**Diagnostic:** The resource "VirtualMachineScaleSetVMExtension" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `VirtualMachineScaleSetVMExtension` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `VirtualMachineScaleSetVMExtension` is not registered.

### PORO-87EB942117D6396D — Unregistered resource

**Operation:** [`Compute.VirtualMachineScaleSetVMExtensions.delete`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineScaleSetVMExtension.tsp#L141)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}/virtualMachines/{instanceId}/extensions/{vmExtensionName}`  
**Origin:** [Rule diagnostic](README.md#poro-87eb942117d6396d)  
**Diagnostic:** The resource "VirtualMachineScaleSetVMExtension" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `VirtualMachineScaleSetVMExtension` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `VirtualMachineScaleSetVMExtension` is not registered.

### PORO-EF0BA65EF8E6537C — Unregistered resource

**Operation:** [`Compute.VirtualMachineScaleSetVMExtensions.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineScaleSetVMExtension.tsp#L148)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}/virtualMachines/{instanceId}/extensions`  
**Origin:** [Rule diagnostic](README.md#poro-ef0ba65ef8e6537c)  
**Diagnostic:** The resource "VirtualMachineScaleSetVMExtension" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `VirtualMachineScaleSetVMExtension` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `VirtualMachineScaleSetVMExtension` is not registered.

## Provider operation (2)

### PORO-754405CD6A06940D — Provider operation

**Operation:** [`Compute.Operations.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/main.tsp#L98)  
**HTTP:** `GET /providers/Microsoft.Compute/operations`  
**Origin:** [Rule diagnostic](README.md#poro-754405cd6a06940d)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** If this operation is genuinely provider-scoped, add `@providerOperation` or use a provider operation template.

**Evidence:**

- Tenant provider route; no registered resource instance matched.
- Successful response 200 body: `Azure.ResourceManager.CommonTypes.OperationListResult` (other).

### PORO-663AB2667F40CFDF — Provider operation

**Operation:** [`Compute.VirtualMachineRunCommandsOperationGroup.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/routes.tsp#L615)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/runCommands/{commandId}`  
**Origin:** [Rule diagnostic](README.md#poro-663ab2667f40cfdf)  
**Diagnostic:** This read operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** If this operation is genuinely provider-scoped, add `@providerOperation` or use a provider operation template.

**Evidence:**

- Subscription, location-qualified provider route; no registered resource instance matched.
- Successful response 200 body: `Compute.RunCommandDocument` (other).

## Needs review (3)

### PORO-3C785DE5E1FDBD6E — Needs review

**Operation:** [`Compute.VirtualMachineImagesEdgeZoneOperationGroup.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/routes.tsp#L270)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/edgeZones/{edgeZone}/publishers/{publisherName}/artifacttypes/vmimage/offers/{offer}/skus/{skus}/versions/{version}`  
**Origin:** [Rule diagnostic](README.md#poro-3c785de5e1fdbd6e)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Compute.VirtualMachineImage` (other).

### PORO-8EF62815EAE8F9B1 — Needs review

**Operation:** [`Compute.VirtualMachineImagesOperationGroup.listWithProperties`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/routes.tsp#L471)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/publishers/{publisherName}/artifacttypes/vmimage/offers/{offer}/skus/{skus}/versions?$expand=Properties`  
**Origin:** [Rule diagnostic](README.md#poro-8ef62815eae8f9b1)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Compute.VirtualMachineImage[]` (other).

### PORO-8846248130A0C8A3 — Needs review

**Operation:** [`Compute.VirtualMachineImagesOperationGroup.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/routes.tsp#L519)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Compute/locations/{location}/publishers/{publisherName}/artifacttypes/vmimage/offers/{offer}/skus/{skus}/versions/{version}`  
**Origin:** [Rule diagnostic](README.md#poro-8846248130a0c8a3)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Compute.VirtualMachineImage` (other).
