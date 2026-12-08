# Categorized ARM operation findings

- Spec: `specification/platformvalidation/resource-manager/Microsoft.PlatformValidation/PlatformValidation`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Provider operation (1)

### PORO-5AF2294AD376DC08 — Provider operation

**Operation:** [`Microsoft.PlatformValidation.OperationStatus.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/platformvalidation/resource-manager/Microsoft.PlatformValidation/PlatformValidation/common.tsp#L20)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.PlatformValidation/locations/{location}/operationStatuses/{operationId}`  
**Origin:** [Rule diagnostic](README.md#poro-5af2294ad376dc08)  
**Diagnostic:** This read operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** If this operation is genuinely provider-scoped, add `@providerOperation` or use a provider operation template.

**Evidence:**

- Subscription, location-qualified provider route; no registered resource instance matched.
- Successful response 200 body: `Azure.ResourceManager.CommonTypes.OperationStatusResult` (other).
