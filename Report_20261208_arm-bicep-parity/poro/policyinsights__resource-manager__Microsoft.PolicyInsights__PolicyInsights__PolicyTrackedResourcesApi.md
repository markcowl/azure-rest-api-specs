# PORO violations: policyinsights › Microsoft.PolicyInsights/PolicyInsights/PolicyTrackedResourcesApi

[← PORO correlation](../lint-correlation.md)

## No change to Bicep types (2)

- [PORO-9018D8C22D566378](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyTrackedResourcesApi/routes.tsp#L137) `needs-review` POST `/{resourceId}/providers/Microsoft.PolicyInsights/policyTrackedResources/{policyTrackedResourcesResource}/queryResults` — `listQueryResultsForResource`
  - POST `queryResults` is not a list* action; Bicep only exposes list* actions as functions.
- [PORO-251140B8CCA91458](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyTrackedResourcesApi/routes.tsp#L21) `needs-review` POST `/providers/{managementGroupsNamespace}/managementGroups/{managementGroupName}/providers/Microsoft.PolicyInsights/policyTrackedResources/{policyTrackedResourcesResource}/queryResults` — `listQueryResultsForManagementGroup`
  - POST `queryResults` is not a list* action; Bicep only exposes list* actions as functions.
