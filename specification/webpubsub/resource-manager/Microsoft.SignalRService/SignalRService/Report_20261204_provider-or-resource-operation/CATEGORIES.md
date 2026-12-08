# Categorized ARM operation findings

- Spec: `specification/webpubsub/resource-manager/Microsoft.SignalRService/SignalRService`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Provider operation (1)

### PORO-5C2EFEF9F3221291 — Provider operation

**Operation:** [`Microsoft.SignalRService.Operations.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/webpubsub/resource-manager/Microsoft.SignalRService/SignalRService/main.tsp#L78)  
**HTTP:** `GET /providers/Microsoft.SignalRService/operations`  
**Origin:** [Rule diagnostic](README.md#poro-5c2efef9f3221291)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** If this operation is genuinely provider-scoped, add `@providerOperation` or use a provider operation template.

**Evidence:**

- Tenant provider route; no registered resource instance matched.
- Successful response 200 body: `Microsoft.SignalRService.OperationList` (other).
