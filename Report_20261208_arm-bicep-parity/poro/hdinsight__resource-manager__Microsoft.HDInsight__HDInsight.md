# PORO violations: hdinsight › Microsoft.HDInsight/HDInsight

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [hdinsight › Microsoft.HDInsight/HDInsight](../specs/hdinsight__resource-manager__Microsoft.HDInsight__HDInsight.md)

## Type/function not in Bicep (1)

- [PORO-4D0A0891559AA39F](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L60) `provider-operation` GET `/subscriptions/{subscriptionId}/providers/Microsoft.HDInsight/locations/{location}/azureasyncoperations/{operationId}` — `getAzureAsyncOperationStatus`
  - Bicep has no resource type `Microsoft.HDInsight/locations/azureasyncoperations` in `hdinsight`.
