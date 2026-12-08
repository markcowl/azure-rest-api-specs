# Categorized ARM operation findings

- Spec: `specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## No operation decorator (6)

### PORO-367D9CDCC1FF3A96 — No operation decorator

**Operation:** [`Microsoft.HealthcareApis.DicomServiceOperationGroup.update`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/DicomService.tsp#L94)  
**HTTP:** `PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces/{workspaceName}/dicomservices/{dicomServiceName}`  
**Origin:** [Rule diagnostic](README.md#poro-367d9cdcc1ff3a96)  
**Diagnostic:** This update operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Associate this operation with `DicomService` using `@armResourceUpdate` or a matching template. Confirm the intended lifecycle or action semantics before changing it.

**Evidence:**

- The instance route matches registered resource `DicomService` (`Microsoft.HealthcareApis/workspaces/dicomservices`).
- Registered resource: https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/DicomService.tsp#L14

### PORO-4303F80130AC546D — No operation decorator

**Operation:** [`Microsoft.HealthcareApis.DicomServiceOperationGroup.delete`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/DicomService.tsp#L133)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces/{workspaceName}/dicomservices/{dicomServiceName}`  
**Origin:** [Rule diagnostic](README.md#poro-4303f80130ac546d)  
**Diagnostic:** This delete operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Associate this operation with `DicomService` using `@armResourceDelete` or a matching template. Confirm the intended lifecycle or action semantics before changing it.

**Evidence:**

- The instance route matches registered resource `DicomService` (`Microsoft.HealthcareApis/workspaces/dicomservices`).
- Registered resource: https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/DicomService.tsp#L14

### PORO-B7B27935F7F51D85 — No operation decorator

**Operation:** [`Microsoft.HealthcareApis.FhirServiceOperationGroup.update`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/FhirService.tsp#L100)  
**HTTP:** `PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces/{workspaceName}/fhirservices/{fhirServiceName}`  
**Origin:** [Rule diagnostic](README.md#poro-b7b27935f7f51d85)  
**Diagnostic:** This update operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Associate this operation with `FhirService` using `@armResourceUpdate` or a matching template. Confirm the intended lifecycle or action semantics before changing it.

**Evidence:**

- The instance route matches registered resource `FhirService` (`Microsoft.HealthcareApis/workspaces/fhirservices`).
- Registered resource: https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/FhirService.tsp#L14

### PORO-EDAAECE7E349C2E6 — No operation decorator

**Operation:** [`Microsoft.HealthcareApis.FhirServiceOperationGroup.delete`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/FhirService.tsp#L139)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces/{workspaceName}/fhirservices/{fhirServiceName}`  
**Origin:** [Rule diagnostic](README.md#poro-edaaece7e349c2e6)  
**Diagnostic:** This delete operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Associate this operation with `FhirService` using `@armResourceDelete` or a matching template. Confirm the intended lifecycle or action semantics before changing it.

**Evidence:**

- The instance route matches registered resource `FhirService` (`Microsoft.HealthcareApis/workspaces/fhirservices`).
- Registered resource: https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/FhirService.tsp#L14

### PORO-336B99BD89E13FCB — No operation decorator

**Operation:** [`Microsoft.HealthcareApis.IotConnectorOperationGroup.update`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/IotConnector.tsp#L103)  
**HTTP:** `PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces/{workspaceName}/iotconnectors/{iotConnectorName}`  
**Origin:** [Rule diagnostic](README.md#poro-336b99bd89e13fcb)  
**Diagnostic:** This update operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Associate this operation with `IotConnector` using `@armResourceUpdate` or a matching template. Confirm the intended lifecycle or action semantics before changing it.

**Evidence:**

- The instance route matches registered resource `IotConnector` (`Microsoft.HealthcareApis/workspaces/iotconnectors`).
- Registered resource: https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/IotConnector.tsp#L14

### PORO-B759D0FD14712355 — No operation decorator

**Operation:** [`Microsoft.HealthcareApis.IotConnectorOperationGroup.delete`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/IotConnector.tsp#L142)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces/{workspaceName}/iotconnectors/{iotConnectorName}`  
**Origin:** [Rule diagnostic](README.md#poro-b759d0fd14712355)  
**Diagnostic:** This delete operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Associate this operation with `IotConnector` using `@armResourceDelete` or a matching template. Confirm the intended lifecycle or action semantics before changing it.

**Evidence:**

- The instance route matches registered resource `IotConnector` (`Microsoft.HealthcareApis/workspaces/iotconnectors`).
- Registered resource: https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/IotConnector.tsp#L14

## Provider operation (2)

### PORO-385A0283291D7918 — Provider operation

**Operation:** [`Microsoft.HealthcareApis.Operations.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/main.tsp#L67)  
**HTTP:** `GET /providers/Microsoft.HealthcareApis/operations`  
**Origin:** [Rule diagnostic](README.md#poro-385a0283291d7918)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** If this operation is genuinely provider-scoped, add `@providerOperation` or use a provider operation template.

**Evidence:**

- Tenant provider route; no registered resource instance matched.
- Successful response 200 body: `Microsoft.HealthcareApis.ListOperations` (other).

### PORO-D32B319BF72D9C81 — Provider operation

**Operation:** [`Microsoft.HealthcareApis.OperationResultsOperationGroup.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/routes.tsp#L39)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.HealthcareApis/locations/{locationName}/operationresults/{operationResultId}`  
**Origin:** [Rule diagnostic](README.md#poro-d32b319bf72d9c81)  
**Diagnostic:** This read operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** If this operation is genuinely provider-scoped, add `@providerOperation` or use a provider operation template.

**Evidence:**

- Subscription, location-qualified provider route; no registered resource instance matched.
- Successful response 200 body: `Microsoft.HealthcareApis.OperationResultsDescription` (other).
