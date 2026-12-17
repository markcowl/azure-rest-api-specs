# PORO violations: resources › Microsoft.Resources/deployments

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [resources › Microsoft.Resources/deployments](../specs/resources__resource-manager__Microsoft.Resources__deployments.md)

## Type/function not in Bicep (2)

- [PORO-4178AC708C689426](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/resources/resource-manager/Microsoft.Resources/deployments/routes.tsp#L76) `needs-review` GET `/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/deployments/{deploymentName}/operations` — `list`
  - Bicep has no resource type `?` in `resources_7`.
- [PORO-FEA83253A84A3772](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/resources/resource-manager/Microsoft.Resources/deployments/routes.tsp#L45) `needs-review` GET `/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/deployments/{deploymentName}/operations/{operationId}` — `get`
  - Bicep has no resource type `?` in `resources_7`.
