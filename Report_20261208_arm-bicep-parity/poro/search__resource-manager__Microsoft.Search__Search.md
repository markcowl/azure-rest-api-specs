# PORO violations: search › Microsoft.Search/Search

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [search › Microsoft.Search/Search](../specs/search__resource-manager__Microsoft.Search__Search.md)

## Type/function not in Bicep (1)

- [PORO-7BBAEA258820C46F](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/search/resource-manager/Microsoft.Search/Search/routes.tsp#L87) `provider-operation` GET `/subscriptions/{subscriptionId}/providers/Microsoft.Search/locations/{location}/usages/{skuName}` — `usageBySubscriptionSku`
  - Bicep has no resource type `Microsoft.Search/locations/usages` in `search`.
