# PORO violations: machinelearningservices › Microsoft.MachineLearningServices/MachineLearningServices

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [machinelearningservices › Microsoft.MachineLearningServices/MachineLearningServices](../specs/machinelearningservices__resource-manager__Microsoft.MachineLearningServices__MachineLearningServices.md)

## No change to Bicep types (1)

- [PORO-E5654B68232CD94E](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/machinelearningservices/resource-manager/Microsoft.MachineLearningServices/MachineLearningServices/Registry.tsp#L105) `needs-review` POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/registries/{registryName}/datareferences/{name}/versions/{version}` — `getBlobReferenceSAS`
  - POST `{version}` is not a list* action; Bicep only exposes list* actions as functions.
