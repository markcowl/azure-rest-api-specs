# Categorized ARM operation findings

- Spec: `specification/security/resource-manager/Microsoft.Security/Security/SecuritySolutionsAPI`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Unregistered resource (2)

### PORO-0D767F4CEE2F94BE — Unregistered resource

**Operation:** [`SecuritySolutionsAPI.ExternalSecuritySolutions.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/security/resource-manager/Microsoft.Security/Security/SecuritySolutionsAPI/ExternalSecuritySolution.tsp#L63)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/locations/{ascLocation}/ExternalSecuritySolutions/{externalSecuritySolutionsName}`  
**Origin:** [Rule diagnostic](README.md#poro-0d767f4cee2f94be)  
**Diagnostic:** The resource "ExternalSecuritySolution" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `ExternalSecuritySolution` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `ExternalSecuritySolution` is not registered.

### PORO-3EF603A521F913C4 — Unregistered resource

**Operation:** [`SecuritySolutionsAPI.ExternalSecuritySolutions.listByHomeRegion`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/security/resource-manager/Microsoft.Security/Security/SecuritySolutionsAPI/ExternalSecuritySolution.tsp#L68)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Security/locations/{ascLocation}/ExternalSecuritySolutions`  
**Origin:** [Rule diagnostic](README.md#poro-3ef603a521f913c4)  
**Diagnostic:** The resource "ExternalSecuritySolution" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `ExternalSecuritySolution` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `ExternalSecuritySolution` is not registered.
