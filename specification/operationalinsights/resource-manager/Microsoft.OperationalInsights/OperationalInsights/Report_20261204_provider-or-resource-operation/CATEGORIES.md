# Categorized ARM operation findings

- Spec: `specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Unregistered resource (4)

### PORO-2FB4D0DEA3039B71 — Unregistered resource

**Operation:** [`Microsoft.OperationalInsights.DataSources.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/DataSource.tsp#L61)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/dataSources/{dataSourceName}`  
**Origin:** [Rule diagnostic](README.md#poro-2fb4d0dea3039b71)  
**Diagnostic:** The resource "DataSource" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `DataSource` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `DataSource` is not registered.

### PORO-85E9F5BDF53F215F — Unregistered resource

**Operation:** [`Microsoft.OperationalInsights.DataSources.createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/DataSource.tsp#L66)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/dataSources/{dataSourceName}`  
**Origin:** [Rule diagnostic](README.md#poro-85e9f5bdf53f215f)  
**Diagnostic:** The resource "DataSource" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `DataSource` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `DataSource` is not registered.

### PORO-D3B7C01379BB79E0 — Unregistered resource

**Operation:** [`Microsoft.OperationalInsights.DataSources.delete`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/DataSource.tsp#L71)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/dataSources/{dataSourceName}`  
**Origin:** [Rule diagnostic](README.md#poro-d3b7c01379bb79e0)  
**Diagnostic:** The resource "DataSource" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `DataSource` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `DataSource` is not registered.

### PORO-6FA8BBEB820D888E — Unregistered resource

**Operation:** [`Microsoft.OperationalInsights.DataSources.listByWorkspace`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/DataSource.tsp#L76)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/dataSources`  
**Origin:** [Rule diagnostic](README.md#poro-6fa8bbeb820d888e)  
**Diagnostic:** The resource "DataSource" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `DataSource` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `DataSource` is not registered.

## Provider operation (1)

### PORO-D1AEA9AC136C98B7 — Provider operation

**Operation:** [`Microsoft.OperationalInsights.OperationStatusesOperationGroup.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/routes.tsp#L27)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.OperationalInsights/locations/{location}/operationStatuses/{asyncOperationId}`  
**Origin:** [Rule diagnostic](README.md#poro-d1aea9ac136c98b7)  
**Diagnostic:** This read operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** If this operation is genuinely provider-scoped, add `@providerOperation` or use a provider operation template.

**Evidence:**

- Subscription, location-qualified provider route; no registered resource instance matched.
- Successful response 200 body: `Microsoft.OperationalInsights.OperationStatus` (other).
