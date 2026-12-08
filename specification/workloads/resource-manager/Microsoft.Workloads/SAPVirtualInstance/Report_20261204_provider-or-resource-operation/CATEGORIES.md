# Categorized ARM operation findings

- Spec: `specification/workloads/resource-manager/Microsoft.Workloads/SAPVirtualInstance`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Unregistered resource (4)

### PORO-E3F63EA2F1315836 — Unregistered resource

**Operation:** [`Microsoft.Workloads.SAPVirtualInstances.getSizingRecommendations`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/workloads/resource-manager/Microsoft.Workloads/SAPVirtualInstance/SAPVirtualInstance.tsp#L80)  
**HTTP:** `POST /subscriptions/{subscriptionId}/providers/Microsoft.Workloads/locations/{location}/sapVirtualInstanceMetadata/default/getSizingRecommendations`  
**Origin:** [Rule diagnostic](README.md#poro-e3f63ea2f1315836)  
**Diagnostic:** The resource "SubscriptionLocationResource" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `SubscriptionLocationResource` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `SubscriptionLocationResource` is not registered.

### PORO-058136EE43E664DE — Unregistered resource

**Operation:** [`Microsoft.Workloads.SAPVirtualInstances.getSapSupportedSku`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/workloads/resource-manager/Microsoft.Workloads/SAPVirtualInstance/SAPVirtualInstance.tsp#L98)  
**HTTP:** `POST /subscriptions/{subscriptionId}/providers/Microsoft.Workloads/locations/{location}/sapVirtualInstanceMetadata/default/getSapSupportedSku`  
**Origin:** [Rule diagnostic](README.md#poro-058136ee43e664de)  
**Diagnostic:** The resource "SubscriptionLocationResource" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `SubscriptionLocationResource` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `SubscriptionLocationResource` is not registered.

### PORO-8AD2B878ACEA0B8F — Unregistered resource

**Operation:** [`Microsoft.Workloads.SAPVirtualInstances.getDiskConfigurations`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/workloads/resource-manager/Microsoft.Workloads/SAPVirtualInstance/SAPVirtualInstance.tsp#L116)  
**HTTP:** `POST /subscriptions/{subscriptionId}/providers/Microsoft.Workloads/locations/{location}/sapVirtualInstanceMetadata/default/getDiskConfigurations`  
**Origin:** [Rule diagnostic](README.md#poro-8ad2b878acea0b8f)  
**Diagnostic:** The resource "SubscriptionLocationResource" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `SubscriptionLocationResource` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `SubscriptionLocationResource` is not registered.

### PORO-B4CAC7F4F1C0FB9F — Unregistered resource

**Operation:** [`Microsoft.Workloads.SAPVirtualInstances.getAvailabilityZoneDetails`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/workloads/resource-manager/Microsoft.Workloads/SAPVirtualInstance/SAPVirtualInstance.tsp#L134)  
**HTTP:** `POST /subscriptions/{subscriptionId}/providers/Microsoft.Workloads/locations/{location}/sapVirtualInstanceMetadata/default/getAvailabilityZoneDetails`  
**Origin:** [Rule diagnostic](README.md#poro-b4cac7f4f1c0fb9f)  
**Diagnostic:** The resource "SubscriptionLocationResource" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `SubscriptionLocationResource` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `SubscriptionLocationResource` is not registered.
