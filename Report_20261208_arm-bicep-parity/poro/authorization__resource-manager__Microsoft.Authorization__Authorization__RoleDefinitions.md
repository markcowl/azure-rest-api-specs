# PORO violations: authorization › Microsoft.Authorization/Authorization/RoleDefinitions

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [authorization › Microsoft.Authorization/Authorization/RoleDefinitions](../specs/authorization__resource-manager__Microsoft.Authorization__Authorization__RoleDefinitions.md)

## Type/function not in Bicep (1)

- [PORO-C760566293E6178A](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleDefinitions/routes.tsp#L126) `unregistered-resource` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{parentResourcePath}/{resourceType}/{resourceName}/providers/Microsoft.Authorization/permissions` — `listForResource`
  - Bicep has no resource type `Microsoft.Authorization/permissions` in `authorization`.
