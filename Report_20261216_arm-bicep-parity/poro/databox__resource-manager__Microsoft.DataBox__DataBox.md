# PORO violations: databox › Microsoft.DataBox/DataBox

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [databox › Microsoft.DataBox/DataBox](../specs/databox__resource-manager__Microsoft.DataBox__DataBox.md)

## No change to Bicep types (3)

- [PORO-8AF2A71527DA4EBD](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/databox/resource-manager/Microsoft.DataBox/DataBox/routes.tsp#L66) `needs-review` POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBox/locations/{location}/availableSkus` — `listAvailableSkusByResourceGroup`
  - POST `availableSkus` is not a list* action; Bicep only exposes list* actions as functions.
- [PORO-43D32B35D3AF8C48](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/databox/resource-manager/Microsoft.DataBox/DataBox/routes.tsp#L85) `needs-review` POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBox/locations/{location}/regionConfiguration` — `regionConfigurationByResourceGroup`
  - POST `regionConfiguration` is not a list* action; Bicep only exposes list* actions as functions.
- [PORO-9DDBE6D959077D58](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/databox/resource-manager/Microsoft.DataBox/DataBox/routes.tsp#L104) `needs-review` POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBox/locations/{location}/validateInputs` — `validateInputsByResourceGroup`
  - POST `validateInputs` is not a list* action; Bicep only exposes list* actions as functions.

## Type/function not in Bicep (1)

- [PORO-A33104AB74182CB7](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/databox/resource-manager/Microsoft.DataBox/DataBox/main.tsp#L55) `provider-operation` GET `/providers/Microsoft.DataBox/operations` — `list`
  - Bicep has no resource type `Microsoft.DataBox/operations` in `databox`.
