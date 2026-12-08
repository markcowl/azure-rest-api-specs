# Categorized ARM operation findings

- Spec: `specification/azurestackhci/resource-manager/Microsoft.AzureStackHCI/StackHCI`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Unregistered resource (1)

### PORO-54D988C752576C5F — Unregistered resource

**Operation:** [`Microsoft.AzureStackHCI.OwnershipVouchers.validate`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/azurestackhci/resource-manager/Microsoft.AzureStackHCI/StackHCI/ValidateOwnershipVouchers.tsp#L21)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/locations/{location}/validateOwnershipVouchers`  
**Origin:** [Rule diagnostic](README.md#poro-54d988c752576c5f)  
**Diagnostic:** The resource "ResourceGroupLocationResource" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `ResourceGroupLocationResource` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `ResourceGroupLocationResource` is not registered.
