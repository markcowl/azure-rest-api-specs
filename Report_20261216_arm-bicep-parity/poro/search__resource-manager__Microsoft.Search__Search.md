# PORO violations: search › Microsoft.Search/Search

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [search › Microsoft.Search/Search](../specs/search__resource-manager__Microsoft.Search__Search.md)

## Type/function not in Bicep (1)

- [PORO-9E47166E59ECE40E](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/search/resource-manager/Microsoft.Search/Search/routes.tsp#L90) `provider-operation` GET `/subscriptions/{subscriptionId}/providers/Microsoft.Search/locations/{location}/usages/{skuName}` — `usageBySubscriptionSku`
  - Bicep has no resource type `Microsoft.Search/locations/usages` in `search`.
