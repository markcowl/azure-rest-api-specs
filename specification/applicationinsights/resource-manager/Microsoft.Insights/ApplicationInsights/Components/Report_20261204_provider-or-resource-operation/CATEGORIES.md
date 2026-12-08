# Categorized ARM operation findings

- Spec: `specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Unregistered resource (7)

### PORO-D11B64D7878FBACF — Unregistered resource

**Operation:** [`Components.ApplicationInsightsComponents.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp#L53)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}`  
**Origin:** [Rule diagnostic](README.md#poro-d11b64d7878fbacf)  
**Diagnostic:** The resource "ApplicationInsightsComponent" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `ApplicationInsightsComponent` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `ApplicationInsightsComponent` is not registered.

### PORO-98336AA1F05B835E — Unregistered resource

**Operation:** [`Components.ApplicationInsightsComponents.createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp#L62)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}`  
**Origin:** [Rule diagnostic](README.md#poro-98336aa1f05b835e)  
**Diagnostic:** The resource "ApplicationInsightsComponent" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `ApplicationInsightsComponent` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `ApplicationInsightsComponent` is not registered.

### PORO-70BB7991FB85EF9D — Unregistered resource

**Operation:** [`Components.ApplicationInsightsComponents.updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp#L72)  
**HTTP:** `PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}`  
**Origin:** [Rule diagnostic](README.md#poro-70bb7991fb85ef9d)  
**Diagnostic:** The resource "ApplicationInsightsComponent" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `ApplicationInsightsComponent` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `ApplicationInsightsComponent` is not registered.

### PORO-C454B9FD3902E6A8 — Unregistered resource

**Operation:** [`Components.ApplicationInsightsComponents.delete`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp#L81)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}`  
**Origin:** [Rule diagnostic](README.md#poro-c454b9fd3902e6a8)  
**Diagnostic:** The resource "ApplicationInsightsComponent" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `ApplicationInsightsComponent` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `ApplicationInsightsComponent` is not registered.

### PORO-CFC9B60F3C7B2EB5 — Unregistered resource

**Operation:** [`Components.ApplicationInsightsComponents.listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp#L89)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components`  
**Origin:** [Rule diagnostic](README.md#poro-cfc9b60f3c7b2eb5)  
**Diagnostic:** The resource "ApplicationInsightsComponent" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `ApplicationInsightsComponent` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `ApplicationInsightsComponent` is not registered.

### PORO-F356E20702407C06 — Unregistered resource

**Operation:** [`Components.ApplicationInsightsComponents.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp#L97)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Insights/components`  
**Origin:** [Rule diagnostic](README.md#poro-f356e20702407c06)  
**Diagnostic:** The resource "ApplicationInsightsComponent" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `ApplicationInsightsComponent` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `ApplicationInsightsComponent` is not registered.

### PORO-6E3D56441FAE972E — Unregistered resource

**Operation:** [`Components.ApplicationInsightsComponents.purge`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp#L110)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/purge`  
**Origin:** [Rule diagnostic](README.md#poro-6e3d56441fae972e)  
**Diagnostic:** The resource "ApplicationInsightsComponent" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `ApplicationInsightsComponent` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `ApplicationInsightsComponent` is not registered.

## Needs review (1)

### PORO-4ECCEF9740AE162F — Needs review

**Operation:** [`Components.ComponentPurgeStatusOperationGroup.getPurgeStatus`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp#L128)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/operations/{purgeId}`  
**Origin:** [Rule diagnostic](README.md#poro-4eccef9740ae162f)  
**Diagnostic:** This read operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Components.ComponentPurgeStatusResponse` (other).
