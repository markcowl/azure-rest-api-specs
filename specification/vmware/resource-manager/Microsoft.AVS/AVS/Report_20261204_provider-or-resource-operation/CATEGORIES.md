# Categorized ARM operation findings

- Spec: `specification/vmware/resource-manager/Microsoft.AVS/AVS`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Provider operation (1)

### PORO-AE4DC7F93F18FAAA — Provider operation

**Operation:** [`Microsoft.AVS.Skus.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/vmware/resource-manager/Microsoft.AVS/AVS/skus.tsp#L18)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.AVS/skus`  
**Origin:** [Rule diagnostic](README.md#poro-ae4dc7f93f18faaa)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** If this operation is genuinely provider-scoped, add `@providerOperation` or use a provider operation template.

**Evidence:**

- Subscription provider route; no registered resource instance matched.
- Successful response 200 body: `Microsoft.AVS.PagedResourceSku` (other).
