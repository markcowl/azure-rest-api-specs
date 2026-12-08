# Categorized ARM operation findings

- Spec: `specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Provider operation (1)

### PORO-4D0A0891559AA39F — Provider operation

**Operation:** [`Microsoft.HDInsight.LocationsOperationGroup.getAzureAsyncOperationStatus`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L60)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.HDInsight/locations/{location}/azureasyncoperations/{operationId}`  
**Origin:** [Rule diagnostic](README.md#poro-4d0a0891559aa39f)  
**Diagnostic:** This read operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** If this operation is genuinely provider-scoped, add `@providerOperation` or use a provider operation template.

**Evidence:**

- Subscription, location-qualified provider route; no registered resource instance matched.
- Successful response 200 body: `Microsoft.HDInsight.AsyncOperationResult` (other).
