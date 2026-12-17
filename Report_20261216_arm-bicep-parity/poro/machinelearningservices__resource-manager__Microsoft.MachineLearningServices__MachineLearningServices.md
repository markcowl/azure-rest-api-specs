# PORO violations: machinelearningservices › Microsoft.MachineLearningServices/MachineLearningServices

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [machinelearningservices › Microsoft.MachineLearningServices/MachineLearningServices](../specs/machinelearningservices__resource-manager__Microsoft.MachineLearningServices__MachineLearningServices.md)

## No change to Bicep types (1)

- [PORO-E5654B68232CD94E](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/machinelearningservices/resource-manager/Microsoft.MachineLearningServices/MachineLearningServices/Registry.tsp#L105) `needs-review` POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/registries/{registryName}/datareferences/{name}/versions/{version}` — `getBlobReferenceSAS`
  - POST `{version}` is not a list* action; Bicep only exposes list* actions as functions.
