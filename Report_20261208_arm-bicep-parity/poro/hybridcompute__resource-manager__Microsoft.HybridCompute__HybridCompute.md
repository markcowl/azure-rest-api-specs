# PORO violations: hybridcompute › Microsoft.HybridCompute/HybridCompute

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [hybridcompute › Microsoft.HybridCompute/HybridCompute](../specs/hybridcompute__resource-manager__Microsoft.HybridCompute__HybridCompute.md)

## Type/function not in Bicep (2)

- [PORO-865A4623ECEDBF86](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/hybridcompute/resource-manager/Microsoft.HybridCompute/HybridCompute/main.tsp#L102) `unregistered-resource` GET `/providers/Microsoft.HybridCompute/operations` — `list`
  - Bicep has no resource type `Microsoft.HybridCompute/operations` in `hybridcompute`.
- [PORO-13C590ED55B66076](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/hybridcompute/resource-manager/Microsoft.HybridCompute/HybridCompute/routes.tsp#L92) `provider-operation` GET `/subscriptions/{subscriptionId}/providers/Microsoft.HybridCompute/locations/{location}/privateLinkScopes/{privateLinkScopeId}` — `getValidationDetails`
  - Bicep has no resource type `Microsoft.HybridCompute/locations/privateLinkScopes` in `hybridcompute`.
