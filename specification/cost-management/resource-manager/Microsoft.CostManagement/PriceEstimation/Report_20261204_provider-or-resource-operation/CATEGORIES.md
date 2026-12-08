# Categorized ARM operation findings

- Spec: `specification/cost-management/resource-manager/Microsoft.CostManagement/PriceEstimation`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Provider operation (1)

### PORO-E1E6011FFA0730BC — Provider operation

**Operation:** [`Microsoft.CostManagement.PriceEstimation.getEstimatePricesOperationResult`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cost-management/resource-manager/Microsoft.CostManagement/PriceEstimation/operations.tsp#L107)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.CostManagement/estimatePricesOperationResults/{operationId}`  
**Origin:** [Rule diagnostic](README.md#poro-e1e6011ffa0730bc)  
**Diagnostic:** This read operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** If this operation is genuinely provider-scoped, add `@providerOperation` or use a provider operation template.

**Evidence:**

- Subscription provider route; no registered resource instance matched.
- Successful response 200 body: `Microsoft.CostManagement.EstimateResult` (other).
- Successful response 202 has no body.
