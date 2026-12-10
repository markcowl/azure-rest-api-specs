# PORO violations: cdn › Microsoft.Cdn/Cdn

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [cdn › Microsoft.Cdn/Cdn](../specs/cdn__resource-manager__Microsoft.Cdn__Cdn.md)

## Fixes a Bicep issue (1)

- [PORO-62FB5666D45772E9](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cdn/resource-manager/Microsoft.Cdn/Cdn/routes.tsp#L25) `needs-review` POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/checkEndpointNameAvailability` — `checkEndpointNameAvailability`
  - Resolving it fixes `Microsoft.Cdn`.
  - Bicep issue: [specification/cdn/resource-manager/Microsoft.Cdn/Cdn|list-function|function.missing|Microsoft.Cdn|Bicep function `checkEndpointNameAvailability` on `Microsoft.Cdn`: the POST exists in TypeSpec but is dropped by resolveArmResources.](../specs/cdn__resource-manager__Microsoft.Cdn__Cdn.md#list-function-3)

## No change to Bicep types (2)

- [PORO-99F151324991F451](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cdn/resource-manager/Microsoft.Cdn/Cdn/routes.tsp#L76) `needs-review` POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/canMigrate` — `canMigrate`
  - POST `canMigrate` is not a list* action; Bicep only exposes list* actions as functions.
- [PORO-92C51F8F61FC03BB](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cdn/resource-manager/Microsoft.Cdn/Cdn/routes.tsp#L98) `needs-review` POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/migrate` — `migrate`
  - POST `migrate` is not a list* action; Bicep only exposes list* actions as functions.
