# Categorized ARM operation findings

- Spec: `specification/security/resource-manager/Microsoft.Security/Security/LocationsAPI`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Unregistered resource (2)

### PORO-DA61E5945228FF3A — Unregistered resource

**Operation:** [`LocationsAPI.AscLocations.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/security/resource-manager/Microsoft.Security/Security/LocationsAPI/AscLocation.tsp#L43)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Security/locations/{ascLocation}`  
**Origin:** [Rule diagnostic](README.md#poro-da61e5945228ff3a)  
**Diagnostic:** The resource "AscLocation" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `AscLocation` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `AscLocation` is not registered.

### PORO-E298517DD180F0C5 — Unregistered resource

**Operation:** [`LocationsAPI.AscLocations.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/security/resource-manager/Microsoft.Security/Security/LocationsAPI/AscLocation.tsp#L53)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Security/locations`  
**Origin:** [Rule diagnostic](README.md#poro-e298517dd180f0c5)  
**Diagnostic:** The resource "AscLocation" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `AscLocation` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `AscLocation` is not registered.
