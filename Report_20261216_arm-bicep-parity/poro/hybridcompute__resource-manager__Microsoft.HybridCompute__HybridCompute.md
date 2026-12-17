# PORO violations: hybridcompute › Microsoft.HybridCompute/HybridCompute

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [hybridcompute › Microsoft.HybridCompute/HybridCompute](../specs/hybridcompute__resource-manager__Microsoft.HybridCompute__HybridCompute.md)

## Type/function not in Bicep (2)

- [PORO-865A4623ECEDBF86](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/hybridcompute/resource-manager/Microsoft.HybridCompute/HybridCompute/main.tsp#L102) `unregistered-resource` GET `/providers/Microsoft.HybridCompute/operations` — `list`
  - Bicep has no resource type `Microsoft.HybridCompute/operations` in `hybridcompute`.
- [PORO-0CD375EFE5C4183F](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/hybridcompute/resource-manager/Microsoft.HybridCompute/HybridCompute/routes.tsp#L93) `provider-operation` GET `/subscriptions/{subscriptionId}/providers/Microsoft.HybridCompute/locations/{location}/privateLinkScopes/{privateLinkScopeId}` — `getValidationDetails`
  - Bicep has no resource type `Microsoft.HybridCompute/locations/privateLinkScopes` in `hybridcompute`.
