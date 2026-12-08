# Categorized ARM operation findings

- Spec: `specification/monitor/resource-manager/Microsoft.Insights/DataCollectionRuleConfigurationMetadata`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Provider operation (1)

### PORO-E12C21087D393149 — Provider operation

**Operation:** [`Microsoft.Insights.DataCollectionRuleConfigurationMetadata.fetch`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/monitor/resource-manager/Microsoft.Insights/DataCollectionRuleConfigurationMetadata/main.tsp#L44)  
**HTTP:** `POST /subscriptions/{subscriptionId}/providers/Microsoft.Insights/locations/{location}/fetchDataCollectionRuleConfigurationMetadata`  
**Origin:** [Rule diagnostic](README.md#poro-e12c21087d393149)  
**Diagnostic:** This action operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** If this operation is genuinely provider-scoped, add `@providerOperation` or use a provider operation template.

**Evidence:**

- Subscription, location-qualified provider route; no registered resource instance matched.
- Successful response 200 body: `DataCollectionRuleConfigurationMetadataResponse` (other).
