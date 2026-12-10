# PORO violations: healthcareapis › Microsoft.HealthcareApis/HealthcareApis

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [healthcareapis › Microsoft.HealthcareApis/HealthcareApis](../specs/healthcareapis__resource-manager__Microsoft.HealthcareApis__HealthcareApis.md)

## No change to Bicep types (6)

- [PORO-367D9CDCC1FF3A96](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/DicomService.tsp#L94) `no-operation-decorator` PATCH `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces/{workspaceName}/dicomservices/{dicomServiceName}` — `update`
  - Bicep's `Microsoft.HealthcareApis/workspaces/dicomservices` already matches TypeSpec for the compared versions (this PATCH is not needed to derive it, or the versions differ).
- [PORO-4303F80130AC546D](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/DicomService.tsp#L133) `no-operation-decorator` DELETE `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces/{workspaceName}/dicomservices/{dicomServiceName}` — `delete`
  - Bicep's `Microsoft.HealthcareApis/workspaces/dicomservices` already matches TypeSpec for the compared versions (this DELETE is not needed to derive it, or the versions differ).
- [PORO-B7B27935F7F51D85](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/FhirService.tsp#L100) `no-operation-decorator` PATCH `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces/{workspaceName}/fhirservices/{fhirServiceName}` — `update`
  - Bicep's `Microsoft.HealthcareApis/workspaces/fhirservices` already matches TypeSpec for the compared versions (this PATCH is not needed to derive it, or the versions differ).
- [PORO-EDAAECE7E349C2E6](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/FhirService.tsp#L139) `no-operation-decorator` DELETE `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces/{workspaceName}/fhirservices/{fhirServiceName}` — `delete`
  - Bicep's `Microsoft.HealthcareApis/workspaces/fhirservices` already matches TypeSpec for the compared versions (this DELETE is not needed to derive it, or the versions differ).
- [PORO-336B99BD89E13FCB](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/IotConnector.tsp#L103) `no-operation-decorator` PATCH `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces/{workspaceName}/iotconnectors/{iotConnectorName}` — `update`
  - Bicep's `Microsoft.HealthcareApis/workspaces/iotconnectors` already matches TypeSpec for the compared versions (this PATCH is not needed to derive it, or the versions differ).
- [PORO-B759D0FD14712355](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/IotConnector.tsp#L142) `no-operation-decorator` DELETE `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces/{workspaceName}/iotconnectors/{iotConnectorName}` — `delete`
  - Bicep's `Microsoft.HealthcareApis/workspaces/iotconnectors` already matches TypeSpec for the compared versions (this DELETE is not needed to derive it, or the versions differ).

## Type/function not in Bicep (2)

- [PORO-385A0283291D7918](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/main.tsp#L67) `provider-operation` GET `/providers/Microsoft.HealthcareApis/operations` — `list`
  - Bicep has no resource type `Microsoft.HealthcareApis/operations` in `healthcareapis`.
- [PORO-D32B319BF72D9C81](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/routes.tsp#L39) `provider-operation` GET `/subscriptions/{subscriptionId}/providers/Microsoft.HealthcareApis/locations/{locationName}/operationresults/{operationResultId}` — `get`
  - Bicep has no resource type `Microsoft.HealthcareApis/locations/operationresults` in `healthcareapis`.
