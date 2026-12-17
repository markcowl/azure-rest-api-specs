# PORO violations: maps › Microsoft.Maps/Maps

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [maps › Microsoft.Maps/Maps](../specs/maps__resource-manager__Microsoft.Maps__Maps.md)

## Type/function not in Bicep (2)

- [PORO-5F06D4FAC6231CCD](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/maps/resource-manager/Microsoft.Maps/Maps/routes.tsp#L26) `provider-operation` GET `/subscriptions/{subscriptionId}/providers/Microsoft.Maps/locations/{location}/operationResults/{operationId}` — `get`
  - Bicep has no resource type `Microsoft.Maps/locations/operationResults` in `maps`.
- [PORO-EF2A4B69162D37FB](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/maps/resource-manager/Microsoft.Maps/Maps/routes.tsp#L48) `provider-operation` GET `/subscriptions/{subscriptionId}/providers/Microsoft.Maps/locations/{location}/operationStatuses/{operationId}` — `get`
  - Bicep has no resource type `Microsoft.Maps/locations/operationStatuses` in `maps`.
