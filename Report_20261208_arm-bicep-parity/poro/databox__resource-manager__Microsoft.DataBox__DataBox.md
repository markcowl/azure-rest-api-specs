# PORO violations: databox › Microsoft.DataBox/DataBox

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [databox › Microsoft.DataBox/DataBox](../specs/databox__resource-manager__Microsoft.DataBox__DataBox.md)

## No change to Bicep types (3)

- [PORO-82D00043E15C332E](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/databox/resource-manager/Microsoft.DataBox/DataBox/routes.tsp#L62) `needs-review` POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBox/locations/{location}/availableSkus` — `listAvailableSkusByResourceGroup`
  - POST `availableSkus` is not a list* action; Bicep only exposes list* actions as functions.
- [PORO-BB17446E53A9BB3B](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/databox/resource-manager/Microsoft.DataBox/DataBox/routes.tsp#L80) `needs-review` POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBox/locations/{location}/regionConfiguration` — `regionConfigurationByResourceGroup`
  - POST `regionConfiguration` is not a list* action; Bicep only exposes list* actions as functions.
- [PORO-1EB761CC8DE7BFAF](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/databox/resource-manager/Microsoft.DataBox/DataBox/routes.tsp#L98) `needs-review` POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBox/locations/{location}/validateInputs` — `validateInputsByResourceGroup`
  - POST `validateInputs` is not a list* action; Bicep only exposes list* actions as functions.

## Type/function not in Bicep (1)

- [PORO-20D09693B6DD5A2B](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/databox/resource-manager/Microsoft.DataBox/DataBox/main.tsp#L54) `provider-operation` GET `/providers/Microsoft.DataBox/operations` — `list`
  - Bicep has no resource type `Microsoft.DataBox/operations` in `databox`.
