# Categorized ARM operation findings

- Spec: `specification/edgeorder/resource-manager/Microsoft.EdgeOrder/EdgeOrder`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Needs review (1)

### PORO-95D136C9BD991179 — Needs review

**Operation:** [`Microsoft.EdgeOrder.OrdersOperationGroup.listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/edgeorder/resource-manager/Microsoft.EdgeOrder/EdgeOrder/routes.tsp#L116)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EdgeOrder/orders`  
**Origin:** [Rule diagnostic](README.md#poro-95d136c9bd991179)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Microsoft.EdgeOrder.OrderResourceList` (resource-list).
