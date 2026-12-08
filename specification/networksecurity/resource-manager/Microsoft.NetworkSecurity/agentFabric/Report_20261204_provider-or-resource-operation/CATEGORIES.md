# Categorized ARM operation findings

- Spec: `specification/networksecurity/resource-manager/Microsoft.NetworkSecurity/agentFabric`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Provider operation (1)

### PORO-B122031D5D124503 — Provider operation

**Operation:** [`Microsoft.NetworkSecurity.OperationStatus.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/networksecurity/resource-manager/Microsoft.NetworkSecurity/agentFabric/agentFabric.tsp#L1669)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.NetworkSecurity/locations/{location}/operationStatuses/{operationId}`  
**Origin:** [Rule diagnostic](README.md#poro-b122031d5d124503)  
**Diagnostic:** This read operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** If this operation is genuinely provider-scoped, add `@providerOperation` or use a provider operation template.

**Evidence:**

- Subscription, location-qualified provider route; no registered resource instance matched.
- Successful response 200 body: `Azure.ResourceManager.CommonTypes.OperationStatusResult` (other).
