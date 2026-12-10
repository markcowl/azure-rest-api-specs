# PORO violations: monitor › Microsoft.Insights/DataCollectionRuleConfigurationMetadata

[← PORO correlation](../lint-correlation.md)

## No change to Bicep types (1)

- [PORO-E12C21087D393149](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/monitor/resource-manager/Microsoft.Insights/DataCollectionRuleConfigurationMetadata/main.tsp#L44) `provider-operation` POST `/subscriptions/{subscriptionId}/providers/Microsoft.Insights/locations/{location}/fetchDataCollectionRuleConfigurationMetadata` — `fetch`
  - POST `fetchDataCollectionRuleConfigurationMetadata` is not a list* action; Bicep only exposes list* actions as functions.
