# PORO violations: mysql › Microsoft.DBforMySQL/FlexibleServers

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [mysql › Microsoft.DBforMySQL/FlexibleServers](../specs/mysql__resource-manager__Microsoft.DBforMySQL__FlexibleServers.md)

## Type/function not in Bicep (3)

- [PORO-814208CEEF751B78](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/mysql/resource-manager/Microsoft.DBforMySQL/FlexibleServers/main.tsp#L83) `provider-operation` GET `/providers/Microsoft.DBforMySQL/operations` — `list`
  - Bicep has no resource type `Microsoft.DBforMySQL/operations` in `mysql_0`.
- [PORO-65156FB51888C2C3](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/mysql/resource-manager/Microsoft.DBforMySQL/FlexibleServers/routes.tsp#L108) `provider-operation` GET `/subscriptions/{subscriptionId}/providers/Microsoft.DBforMySQL/locations/{locationName}/operationProgress/{operationId}` — `get`
  - Bicep has no resource type `Microsoft.DBforMySQL/locations/operationProgress` in `mysql_0`.
- [PORO-35D6DAAE3F611DD1](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/mysql/resource-manager/Microsoft.DBforMySQL/FlexibleServers/routes.tsp#L90) `provider-operation` GET `/subscriptions/{subscriptionId}/providers/Microsoft.DBforMySQL/locations/{locationName}/operationResults/{operationId}` — `get`
  - Bicep has no resource type `Microsoft.DBforMySQL/locations/operationResults` in `mysql_0`.
