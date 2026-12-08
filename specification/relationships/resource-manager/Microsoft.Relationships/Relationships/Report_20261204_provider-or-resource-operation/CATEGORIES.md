# Categorized ARM operation findings

- Spec: `specification/relationships/resource-manager/Microsoft.Relationships/Relationships`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Needs review (1)

### PORO-1852EB42FD71ED1A — Needs review

**Operation:** [`Microsoft.Relationships.ContainsRelationships.listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/relationships/resource-manager/Microsoft.Relationships/Relationships/main.tsp#L377)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Relationships/contains`  
**Origin:** [Rule diagnostic](README.md#poro-1852eb42fd71ed1a)  
**Diagnostic:** This list operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Azure.ResourceManager.ResourceListResult<Microsoft.Relationships.ContainsRelationship>` (resource-list).
