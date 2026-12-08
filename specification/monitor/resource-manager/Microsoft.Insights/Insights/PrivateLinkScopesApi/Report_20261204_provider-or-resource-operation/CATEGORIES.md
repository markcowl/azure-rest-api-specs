# Categorized ARM operation findings

- Spec: `specification/monitor/resource-manager/Microsoft.Insights/Insights/PrivateLinkScopesApi`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Needs review (1)

### PORO-64BA5F8AE635F54F — Needs review

**Operation:** [`PrivateLinkScopesApi.PrivateLinkScopeOperationStatusOperationGroup.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/monitor/resource-manager/Microsoft.Insights/Insights/PrivateLinkScopesApi/routes.tsp#L24)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/privateLinkScopeOperationStatuses/{asyncOperationId}`  
**Origin:** [Rule diagnostic](README.md#poro-64ba5f8ae635f54f)  
**Diagnostic:** This read operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `PrivateLinkScopesApi.OperationStatus` (other).
