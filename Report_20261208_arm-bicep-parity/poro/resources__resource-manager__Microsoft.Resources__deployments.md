# PORO violations: resources › Microsoft.Resources/deployments

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [resources › Microsoft.Resources/deployments](../specs/resources__resource-manager__Microsoft.Resources__deployments.md)

## Type/function not in Bicep (2)

- [PORO-DD1F309FCDE466F6](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/deployments/routes.tsp#L71) `needs-review` GET `/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/deployments/{deploymentName}/operations` — `list`
  - Bicep has no resource type `?` in `resources_7`.
- [PORO-AA3D99D685832BAF](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/deployments/routes.tsp#L42) `needs-review` GET `/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/deployments/{deploymentName}/operations/{operationId}` — `get`
  - Bicep has no resource type `?` in `resources_7`.
