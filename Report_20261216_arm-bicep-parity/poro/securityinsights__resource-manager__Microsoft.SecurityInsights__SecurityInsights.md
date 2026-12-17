# PORO violations: securityinsights › Microsoft.SecurityInsights/SecurityInsights

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [securityinsights › Microsoft.SecurityInsights/SecurityInsights](../specs/securityinsights__resource-manager__Microsoft.SecurityInsights__SecurityInsights.md)

## Fixes a Bicep issue (2)

- [PORO-83250B2A1B9BECC7](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/ActionResponse.tsp#L54) `no-operation-decorator` PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/alertRules/{ruleId}/actions/{actionId}` — `createOrUpdate`
  - Resolving it fixes `Microsoft.SecurityInsights/alertRules/actions`.
  - Bicep issue: [specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights|scope|scope.writable-missing|Microsoft.SecurityInsights/alertRules/actions|bicep writable=All; typespec PUT ops derive None](../specs/securityinsights__resource-manager__Microsoft.SecurityInsights__SecurityInsights.md#scope-3)
  - Bicep issue: [specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights|properties|model.properties-bag|Microsoft.SecurityInsights/alertRules/actions|missing in typespec: triggeruri](../specs/securityinsights__resource-manager__Microsoft.SecurityInsights__SecurityInsights.md#properties-5)
- [PORO-88E30AE6D976F5A6](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/ThreatIntelligenceInformation.tsp#L56) `unregistered-resource` PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/threatIntelligence/main/indicators/{name}` — `create`
  - Resolving it fixes `Microsoft.SecurityInsights/threatIntelligence/indicators`.
  - Bicep issue: [specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights|scope|scope.writable-missing|Microsoft.SecurityInsights/threatIntelligence/indicators|bicep writable=All; typespec PUT ops derive None](../specs/securityinsights__resource-manager__Microsoft.SecurityInsights__SecurityInsights.md#scope-4)
  - Bicep issue: [specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights|properties|model.top-level-properties|Microsoft.SecurityInsights/threatIntelligence/indicators|extra in typespec: kind](../specs/securityinsights__resource-manager__Microsoft.SecurityInsights__SecurityInsights.md#properties-6)

## Related to a Bicep issue (effect unknown) (2)

- [PORO-18C64A65293787FE](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/routes.tsp#L74) `needs-review` POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/enrichment/{enrichmentType}/listGeodataByIp` — `listGeodataByIp`
  - Linked to a Bicep issue on the same resource type; effect of resolving it is unknown.
  - Bicep issue: [specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights|list-function|function.missing|Microsoft.SecurityInsights/enrichment|Bicep function `listGeodataByIp` on `Microsoft.SecurityInsights/enrichment`: the POST exists in TypeSpec but is dropped by resolveArmResources.](../specs/securityinsights__resource-manager__Microsoft.SecurityInsights__SecurityInsights.md#list-function-1)
- [PORO-A9352CD7B6EB5CFF](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/routes.tsp#L113) `needs-review` POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/enrichment/{enrichmentType}/listWhoisByDomain` — `listWhoisByDomain`
  - Linked to a Bicep issue on the same resource type; effect of resolving it is unknown.
  - Bicep issue: [specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights|list-function|function.missing|Microsoft.SecurityInsights/enrichment|Bicep function `listWhoisByDomain` on `Microsoft.SecurityInsights/enrichment`: the POST exists in TypeSpec but is dropped by resolveArmResources.](../specs/securityinsights__resource-manager__Microsoft.SecurityInsights__SecurityInsights.md#list-function-2)

## No change to Bicep types (3)

- [PORO-C5DE1C1A1D147B30](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/routes.tsp#L39) `needs-review` POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/dataConnectorsCheckRequirements` — `post`
  - POST `dataConnectorsCheckRequirements` is not a list* action; Bicep only exposes list* actions as functions.
- [PORO-805D932F0D28BB43](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/routes.tsp#L263) `needs-review` POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/threatIntelligence/{tiType}/count` — `count`
  - POST `count` is not a list* action; Bicep only exposes list* actions as functions.
- [PORO-DCDA2E9DE5D392B1](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/routes.tsp#L298) `needs-review` POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/threatIntelligence/{tiType}/query` — `query`
  - POST `query` is not a list* action; Bicep only exposes list* actions as functions.

## Type/function not in Bicep (1)

- [PORO-C4E3EB2F493E4293](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/routes.tsp#L156) `needs-review` POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/listRepositories` — `listRepositories`
  - Bicep has no `listRepositories` function on `Microsoft.SecurityInsights/listRepositories` in the correlated folders.
