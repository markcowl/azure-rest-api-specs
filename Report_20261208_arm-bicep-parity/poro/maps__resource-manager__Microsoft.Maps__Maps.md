# PORO violations: maps › Microsoft.Maps/Maps

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [maps › Microsoft.Maps/Maps](../specs/maps__resource-manager__Microsoft.Maps__Maps.md)

## Type/function not in Bicep (2)

- [PORO-5AEEA71EBE604713](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/maps/resource-manager/Microsoft.Maps/Maps/routes.tsp#L25) `provider-operation` GET `/subscriptions/{subscriptionId}/providers/Microsoft.Maps/locations/{location}/operationResults/{operationId}` — `get`
  - Bicep has no resource type `Microsoft.Maps/locations/operationResults` in `maps`.
- [PORO-5BCEC25FE7F8F8CC](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/maps/resource-manager/Microsoft.Maps/Maps/routes.tsp#L47) `provider-operation` GET `/subscriptions/{subscriptionId}/providers/Microsoft.Maps/locations/{location}/operationStatuses/{operationId}` — `get`
  - Bicep has no resource type `Microsoft.Maps/locations/operationStatuses` in `maps`.
