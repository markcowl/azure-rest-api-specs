# PORO violations: monitor › Microsoft.Insights/DataCollectionRuleConfigurationMetadata

[← PORO correlation](../lint-correlation.md)

## No change to Bicep types (1)

- [PORO-E12C21087D393149](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/monitor/resource-manager/Microsoft.Insights/DataCollectionRuleConfigurationMetadata/main.tsp#L44) `provider-operation` POST `/subscriptions/{subscriptionId}/providers/Microsoft.Insights/locations/{location}/fetchDataCollectionRuleConfigurationMetadata` — `fetch`
  - POST `fetchDataCollectionRuleConfigurationMetadata` is not a list* action; Bicep only exposes list* actions as functions.
