# PORO violations: healthcareapis › Microsoft.HealthcareApis/HealthcareApis

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [healthcareapis › Microsoft.HealthcareApis/HealthcareApis](../specs/healthcareapis__resource-manager__Microsoft.HealthcareApis__HealthcareApis.md)

## No change to Bicep types (6)

- [PORO-311695A0E5651850](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/DicomService.tsp#L98) `no-operation-decorator` PATCH `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces/{workspaceName}/dicomservices/{dicomServiceName}` — `update`
  - Bicep's `Microsoft.HealthcareApis/workspaces/dicomservices` already matches TypeSpec for the compared versions (this PATCH is not needed to derive it, or the versions differ).
- [PORO-944E8F1E27E773CA](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/DicomService.tsp#L138) `no-operation-decorator` DELETE `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces/{workspaceName}/dicomservices/{dicomServiceName}` — `delete`
  - Bicep's `Microsoft.HealthcareApis/workspaces/dicomservices` already matches TypeSpec for the compared versions (this DELETE is not needed to derive it, or the versions differ).
- [PORO-D71ECA77E18BB880](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/FhirService.tsp#L104) `no-operation-decorator` PATCH `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces/{workspaceName}/fhirservices/{fhirServiceName}` — `update`
  - Bicep's `Microsoft.HealthcareApis/workspaces/fhirservices` already matches TypeSpec for the compared versions (this PATCH is not needed to derive it, or the versions differ).
- [PORO-00983FABBB872203](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/FhirService.tsp#L144) `no-operation-decorator` DELETE `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces/{workspaceName}/fhirservices/{fhirServiceName}` — `delete`
  - Bicep's `Microsoft.HealthcareApis/workspaces/fhirservices` already matches TypeSpec for the compared versions (this DELETE is not needed to derive it, or the versions differ).
- [PORO-E6504EA2652A20DC](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/IotConnector.tsp#L107) `no-operation-decorator` PATCH `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces/{workspaceName}/iotconnectors/{iotConnectorName}` — `update`
  - Bicep's `Microsoft.HealthcareApis/workspaces/iotconnectors` already matches TypeSpec for the compared versions (this PATCH is not needed to derive it, or the versions differ).
- [PORO-EFADD6E0D420A15E](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/IotConnector.tsp#L147) `no-operation-decorator` DELETE `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces/{workspaceName}/iotconnectors/{iotConnectorName}` — `delete`
  - Bicep's `Microsoft.HealthcareApis/workspaces/iotconnectors` already matches TypeSpec for the compared versions (this DELETE is not needed to derive it, or the versions differ).

## Type/function not in Bicep (2)

- [PORO-D4583F9EF41547A4](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/main.tsp#L68) `provider-operation` GET `/providers/Microsoft.HealthcareApis/operations` — `list`
  - Bicep has no resource type `Microsoft.HealthcareApis/operations` in `healthcareapis`.
- [PORO-E0011EBD6C465755](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/routes.tsp#L41) `provider-operation` GET `/subscriptions/{subscriptionId}/providers/Microsoft.HealthcareApis/locations/{locationName}/operationresults/{operationResultId}` — `get`
  - Bicep has no resource type `Microsoft.HealthcareApis/locations/operationresults` in `healthcareapis`.
