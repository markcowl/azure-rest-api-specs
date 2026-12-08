# Categorized ARM operation findings

- Spec: `specification/purviewpolicy/resource-manager/Microsoft.Purview/PurviewPolicy`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Unregistered resource (1)

### PORO-0E4D622A4904B5EC — Unregistered resource

**Operation:** [`Microsoft.Purview.PurviewPolicies.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/purviewpolicy/resource-manager/Microsoft.Purview/PurviewPolicy/policy.tsp#L19)  
**HTTP:** `GET /{scope}/providers/Microsoft.Purview/policies`  
**Origin:** [Rule diagnostic](README.md#poro-0e4d622a4904b5ec)  
**Diagnostic:** The resource "Policy" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `Policy` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `Policy` is not registered.
