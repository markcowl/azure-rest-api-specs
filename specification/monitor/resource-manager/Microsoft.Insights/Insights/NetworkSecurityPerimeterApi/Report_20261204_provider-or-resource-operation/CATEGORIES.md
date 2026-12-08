# Categorized ARM operation findings

- Spec: `specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Unregistered resource (9)

### PORO-CD994C2221813B85 — Unregistered resource

**Operation:** [`NetworkSecurityPerimeterApi.NetworkSecurityPerimeterConfigurations.getNSP`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp#L56)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/actionGroups/{actionGroupName}/networkSecurityPerimeterConfigurations/{networkSecurityPerimeterConfigurationName}`  
**Origin:** [Rule diagnostic](README.md#poro-cd994c2221813b85)  
**Diagnostic:** The resource "NetworkSecurityPerimeterConfiguration" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `NetworkSecurityPerimeterConfiguration` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `NetworkSecurityPerimeterConfiguration` is not registered.

### PORO-57C8699245F0214D — Unregistered resource

**Operation:** [`NetworkSecurityPerimeterApi.NetworkSecurityPerimeterConfigurations.listNSP`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp#L62)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/actionGroups/{actionGroupName}/networkSecurityPerimeterConfigurations`  
**Origin:** [Rule diagnostic](README.md#poro-57c8699245f0214d)  
**Diagnostic:** The resource "NetworkSecurityPerimeterConfiguration" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `NetworkSecurityPerimeterConfiguration` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `NetworkSecurityPerimeterConfiguration` is not registered.

### PORO-42439F3B26F663F3 — Unregistered resource

**Operation:** [`NetworkSecurityPerimeterApi.NetworkSecurityPerimeterConfigurations.reconcileNSP`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp#L72)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/actionGroups/{actionGroupName}/networkSecurityPerimeterConfigurations/{networkSecurityPerimeterConfigurationName}/reconcile`  
**Origin:** [Rule diagnostic](README.md#poro-42439f3b26f663f3)  
**Diagnostic:** The resource "NetworkSecurityPerimeterConfiguration" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `NetworkSecurityPerimeterConfiguration` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `NetworkSecurityPerimeterConfiguration` is not registered.

### PORO-6672818B95A193E6 — Unregistered resource

**Operation:** [`NetworkSecurityPerimeterApi.DataCollectionEndpoints.getNSP`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp#L113)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/dataCollectionEndpoints/{dataCollectionEndpointName}/networkSecurityPerimeterConfigurations/{networkSecurityPerimeterConfigurationName}`  
**Origin:** [Rule diagnostic](README.md#poro-6672818b95a193e6)  
**Diagnostic:** The resource "NetworkSecurityPerimeterConfiguration" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `NetworkSecurityPerimeterConfiguration` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `NetworkSecurityPerimeterConfiguration` is not registered.

### PORO-1724E8A4D1B613A2 — Unregistered resource

**Operation:** [`NetworkSecurityPerimeterApi.DataCollectionEndpoints.listNSP`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp#L121)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/dataCollectionEndpoints/{dataCollectionEndpointName}/networkSecurityPerimeterConfigurations`  
**Origin:** [Rule diagnostic](README.md#poro-1724e8a4d1b613a2)  
**Diagnostic:** The resource "NetworkSecurityPerimeterConfiguration" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `NetworkSecurityPerimeterConfiguration` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `NetworkSecurityPerimeterConfiguration` is not registered.

### PORO-07F5DC6291801E06 — Unregistered resource

**Operation:** [`NetworkSecurityPerimeterApi.DataCollectionEndpoints.reconcileNSP`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp#L133)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/dataCollectionEndpoints/{dataCollectionEndpointName}/networkSecurityPerimeterConfigurations/{networkSecurityPerimeterConfigurationName}/reconcile`  
**Origin:** [Rule diagnostic](README.md#poro-07f5dc6291801e06)  
**Diagnostic:** The resource "NetworkSecurityPerimeterConfiguration" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `NetworkSecurityPerimeterConfiguration` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `NetworkSecurityPerimeterConfiguration` is not registered.

### PORO-F73978F8CA8BD029 — Unregistered resource

**Operation:** [`NetworkSecurityPerimeterApi.ScheduledQueryRule.getNSP`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp#L173)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/scheduledQueryRules/{ruleName}/networkSecurityPerimeterConfigurations/{networkSecurityPerimeterConfigurationName}`  
**Origin:** [Rule diagnostic](README.md#poro-f73978f8ca8bd029)  
**Diagnostic:** The resource "NetworkSecurityPerimeterConfiguration" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `NetworkSecurityPerimeterConfiguration` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `NetworkSecurityPerimeterConfiguration` is not registered.

### PORO-6A3DBFE50223F269 — Unregistered resource

**Operation:** [`NetworkSecurityPerimeterApi.ScheduledQueryRule.listNSP`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp#L180)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/scheduledQueryRules/{ruleName}/networkSecurityPerimeterConfigurations`  
**Origin:** [Rule diagnostic](README.md#poro-6a3dbfe50223f269)  
**Diagnostic:** The resource "NetworkSecurityPerimeterConfiguration" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `NetworkSecurityPerimeterConfiguration` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `NetworkSecurityPerimeterConfiguration` is not registered.

### PORO-98C9390FDF867F84 — Unregistered resource

**Operation:** [`NetworkSecurityPerimeterApi.ScheduledQueryRule.reconcileNSP`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp#L191)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/scheduledQueryRules/{ruleName}/networkSecurityPerimeterConfigurations/{networkSecurityPerimeterConfigurationName}/reconcile`  
**Origin:** [Rule diagnostic](README.md#poro-98c9390fdf867f84)  
**Diagnostic:** The resource "NetworkSecurityPerimeterConfiguration" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `NetworkSecurityPerimeterConfiguration` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `NetworkSecurityPerimeterConfiguration` is not registered.
