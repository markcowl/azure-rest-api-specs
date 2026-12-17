# PORO violations: policyinsights › Microsoft.PolicyInsights/PolicyInsights/PolicyTrackedResourcesApi

[← PORO correlation](../lint-correlation.md)

## No change to Bicep types (2)

- [PORO-8EA031B5D536A11F](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyTrackedResourcesApi/routes.tsp#L141) `needs-review` POST `/{resourceId}/providers/Microsoft.PolicyInsights/policyTrackedResources/{policyTrackedResourcesResource}/queryResults` — `listQueryResultsForResource`
  - POST `queryResults` is not a list* action; Bicep only exposes list* actions as functions.
- [PORO-B8480A630130CC2D](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyTrackedResourcesApi/routes.tsp#L22) `needs-review` POST `/providers/{managementGroupsNamespace}/managementGroups/{managementGroupName}/providers/Microsoft.PolicyInsights/policyTrackedResources/{policyTrackedResourcesResource}/queryResults` — `listQueryResultsForManagementGroup`
  - POST `queryResults` is not a list* action; Bicep only exposes list* actions as functions.
