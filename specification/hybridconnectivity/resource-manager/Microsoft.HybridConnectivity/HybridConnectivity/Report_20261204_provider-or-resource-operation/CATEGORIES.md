# Categorized ARM operation findings

- Spec: `specification/hybridconnectivity/resource-manager/Microsoft.HybridConnectivity/HybridConnectivity`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Provider operation (2)

### PORO-69FED482C2F37FE5 — Provider operation

**Operation:** [`Microsoft.HybridConnectivity.GenerateAwsTemplate.post`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/hybridconnectivity/resource-manager/Microsoft.HybridConnectivity/HybridConnectivity/PublicCloud.tsp#L469)  
**HTTP:** `POST /subscriptions/{subscriptionId}/providers/Microsoft.HybridConnectivity/generateAwsTemplate`  
**Origin:** [Rule diagnostic](README.md#poro-69fed482c2f37fe5)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** If this operation is genuinely provider-scoped, add `@providerOperation` or use a provider operation template.

**Evidence:**

- Subscription provider route; no registered resource instance matched.
- Successful response 200 body: `Microsoft.HybridConnectivity.GenerateAwsTemplateResponse` (other).

### PORO-9188E8CECC880F0C — Provider operation

**Operation:** [`Microsoft.HybridConnectivity.GenerateGcpTemplate.post`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/hybridconnectivity/resource-manager/Microsoft.HybridConnectivity/HybridConnectivity/PublicCloud.tsp#L498)  
**HTTP:** `POST /subscriptions/{subscriptionId}/providers/Microsoft.HybridConnectivity/generateGcpTemplate`  
**Origin:** [Rule diagnostic](README.md#poro-9188e8cecc880f0c)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** If this operation is genuinely provider-scoped, add `@providerOperation` or use a provider operation template.

**Evidence:**

- Subscription provider route; no registered resource instance matched.
- Successful response 200 body: `Microsoft.HybridConnectivity.GenerateGcpTemplateResponse` (other).
