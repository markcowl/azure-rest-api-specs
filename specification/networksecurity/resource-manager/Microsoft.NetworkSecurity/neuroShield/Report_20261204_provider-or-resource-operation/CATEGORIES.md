# Categorized ARM operation findings

- Spec: `specification/networksecurity/resource-manager/Microsoft.NetworkSecurity/neuroShield`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Provider operation (1)

### PORO-F480CC84C6DD444A — Provider operation

**Operation:** [`NeuroShield.Management.NeuroShieldOperationStatuses.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/networksecurity/resource-manager/Microsoft.NetworkSecurity/neuroShield/main.tsp#L65)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.NetworkSecurity/locations/{location}/neuroShieldOperationStatuses/{operationId}`  
**Origin:** [Rule diagnostic](README.md#poro-f480cc84c6dd444a)  
**Diagnostic:** This read operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** If this operation is genuinely provider-scoped, add `@providerOperation` or use a provider operation template.

**Evidence:**

- Subscription, location-qualified provider route; no registered resource instance matched.
- Successful response 200 body: `Azure.ResourceManager.CommonTypes.OperationStatusResult` (other).
