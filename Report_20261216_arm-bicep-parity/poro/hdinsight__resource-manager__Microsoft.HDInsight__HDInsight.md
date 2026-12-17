# PORO violations: hdinsight › Microsoft.HDInsight/HDInsight

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [hdinsight › Microsoft.HDInsight/HDInsight](../specs/hdinsight__resource-manager__Microsoft.HDInsight__HDInsight.md)

## Type/function not in Bicep (1)

- [PORO-66DD8F5649B3A9E9](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L64) `provider-operation` GET `/subscriptions/{subscriptionId}/providers/Microsoft.HDInsight/locations/{location}/azureasyncoperations/{operationId}` — `getAzureAsyncOperationStatus`
  - Bicep has no resource type `Microsoft.HDInsight/locations/azureasyncoperations` in `hdinsight`.
