# PORO violations: securityinsights › Microsoft.SecurityInsights/SecurityInsights

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [securityinsights › Microsoft.SecurityInsights/SecurityInsights](../specs/securityinsights__resource-manager__Microsoft.SecurityInsights__SecurityInsights.md)

## Fixes a Bicep issue (2)

- [PORO-91C9EC672E614219](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/ActionResponse.tsp#L52) `no-operation-decorator` PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/alertRules/{ruleId}/actions/{actionId}` — `createOrUpdate`
  - Resolving it fixes `Microsoft.SecurityInsights/alertRules/actions`.
  - Bicep issue: [specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights|scope|scope.writable-missing|Microsoft.SecurityInsights/alertRules/actions|bicep writable=All; typespec PUT ops derive None](../specs/securityinsights__resource-manager__Microsoft.SecurityInsights__SecurityInsights.md#scope-5)
- [PORO-F02A74A76015AF56](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/ThreatIntelligenceInformation.tsp#L53) `unregistered-resource` PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/threatIntelligence/main/indicators/{name}` — `create`
  - Resolving it fixes `Microsoft.SecurityInsights/threatIntelligence/indicators`.
  - Bicep issue: [specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights|scope|scope.writable-missing|Microsoft.SecurityInsights/threatIntelligence/indicators|bicep writable=All; typespec PUT ops derive None](../specs/securityinsights__resource-manager__Microsoft.SecurityInsights__SecurityInsights.md#scope-6)

## Related to a Bicep issue (effect unknown) (2)

- [PORO-296BF62D8E5E1FAD](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/routes.tsp#L72) `needs-review` POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/enrichment/{enrichmentType}/listGeodataByIp` — `listGeodataByIp`
  - Linked to a Bicep issue on the same resource type; effect of resolving it is unknown.
  - Bicep issue: [specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights|list-function|function.missing|Microsoft.SecurityInsights/enrichment|Bicep function `listGeodataByIp` on `Microsoft.SecurityInsights/enrichment`: the POST exists in TypeSpec but is dropped by resolveArmResources.](../specs/securityinsights__resource-manager__Microsoft.SecurityInsights__SecurityInsights.md#list-function-1)
- [PORO-C66CB435A2B939FE](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/routes.tsp#L110) `needs-review` POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/enrichment/{enrichmentType}/listWhoisByDomain` — `listWhoisByDomain`
  - Linked to a Bicep issue on the same resource type; effect of resolving it is unknown.
  - Bicep issue: [specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights|list-function|function.missing|Microsoft.SecurityInsights/enrichment|Bicep function `listWhoisByDomain` on `Microsoft.SecurityInsights/enrichment`: the POST exists in TypeSpec but is dropped by resolveArmResources.](../specs/securityinsights__resource-manager__Microsoft.SecurityInsights__SecurityInsights.md#list-function-2)

## No change to Bicep types (3)

- [PORO-74EB5876DC18FFDF](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/routes.tsp#L38) `needs-review` POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/dataConnectorsCheckRequirements` — `post`
  - POST `dataConnectorsCheckRequirements` is not a list* action; Bicep only exposes list* actions as functions.
- [PORO-25E9BF30E2FB13C0](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/routes.tsp#L255) `needs-review` POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/threatIntelligence/{tiType}/count` — `count`
  - POST `count` is not a list* action; Bicep only exposes list* actions as functions.
- [PORO-50E2834DC72F89DF](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/routes.tsp#L289) `needs-review` POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/threatIntelligence/{tiType}/query` — `query`
  - POST `query` is not a list* action; Bicep only exposes list* actions as functions.

## Type/function not in Bicep (1)

- [PORO-EF3E5E6F82B93658](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/routes.tsp#L152) `needs-review` POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/listRepositories` — `listRepositories`
  - Bicep has no `listRepositories` function on `Microsoft.SecurityInsights/listRepositories` in the correlated folders.
