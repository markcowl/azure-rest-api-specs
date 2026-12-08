# Categorized ARM operation findings

- Spec: `specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Unregistered resource (5)

### PORO-8A27655B03F51D03 — Unregistered resource

**Operation:** [`Microsoft.AppConfiguration.NetworkSecurityPerimeterConfigurations.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration/NetworkSecurityPerimeterConfigurations.tsp#L32)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppConfiguration/configurationStores/{configStoreName}/networkSecurityPerimeterConfigurations/{networkSecurityPerimeterConfigurationName}`  
**Origin:** [Rule diagnostic](README.md#poro-8a27655b03f51d03)  
**Diagnostic:** The resource "NetworkSecurityPerimeterConfiguration" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `NetworkSecurityPerimeterConfiguration` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `NetworkSecurityPerimeterConfiguration` is not registered.

### PORO-7C5EA4DFEAC862B8 — Unregistered resource

**Operation:** [`Microsoft.AppConfiguration.NetworkSecurityPerimeterConfigurations.listByConfigurationStore`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration/NetworkSecurityPerimeterConfigurations.tsp#L37)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppConfiguration/configurationStores/{configStoreName}/networkSecurityPerimeterConfigurations`  
**Origin:** [Rule diagnostic](README.md#poro-7c5ea4dfeac862b8)  
**Diagnostic:** The resource "NetworkSecurityPerimeterConfiguration" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `NetworkSecurityPerimeterConfiguration` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `NetworkSecurityPerimeterConfiguration` is not registered.

### PORO-0157BCEB6679B831 — Unregistered resource

**Operation:** [`Microsoft.AppConfiguration.NetworkSecurityPerimeterConfigurations.reconcile`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration/NetworkSecurityPerimeterConfigurations.tsp#L42)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppConfiguration/configurationStores/{configStoreName}/networkSecurityPerimeterConfigurations/{networkSecurityPerimeterConfigurationName}/reconcile`  
**Origin:** [Rule diagnostic](README.md#poro-0157bceb6679b831)  
**Diagnostic:** The resource "NetworkSecurityPerimeterConfiguration" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `NetworkSecurityPerimeterConfiguration` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `NetworkSecurityPerimeterConfiguration` is not registered.

### PORO-4AC0D5733669A61D — Unregistered resource

**Operation:** [`Microsoft.AppConfiguration.Snapshots.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration/Snapshot.tsp#L40)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppConfiguration/configurationStores/{configStoreName}/snapshots/{snapshotName}`  
**Origin:** [Rule diagnostic](README.md#poro-4ac0d5733669a61d)  
**Diagnostic:** The resource "Snapshot" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `Snapshot` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `Snapshot` is not registered.

### PORO-9E3BE175B909EE79 — Unregistered resource

**Operation:** [`Microsoft.AppConfiguration.Snapshots.create`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration/Snapshot.tsp#L45)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppConfiguration/configurationStores/{configStoreName}/snapshots/{snapshotName}`  
**Origin:** [Rule diagnostic](README.md#poro-9e3be175b909ee79)  
**Diagnostic:** The resource "Snapshot" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `Snapshot` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `Snapshot` is not registered.
