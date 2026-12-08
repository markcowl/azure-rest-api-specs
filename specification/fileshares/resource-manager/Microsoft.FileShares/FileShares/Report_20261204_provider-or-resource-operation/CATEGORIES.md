# Categorized ARM operation findings

- Spec: `specification/fileshares/resource-manager/Microsoft.FileShares/FileShares`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Unregistered resource (1)

### PORO-F26201AF89369F5C — Unregistered resource

**Operation:** [`Microsoft.FileShares.Operations.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/fileshares/resource-manager/Microsoft.FileShares/FileShares/fileshares.tsp#L485)  
**HTTP:** `GET /providers/Microsoft.FileShares/operations`  
**Origin:** [Rule diagnostic](README.md#poro-f26201af89369f5c)  
**Diagnostic:** The resource "OperationListResult" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `OperationListResult` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `OperationListResult` is not registered.
