# provider-or-resource-operation details

- Spec: `specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/provider-or-resource-operation`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### PORO-367D9CDCC1FF3A96

**Operation:** [`Microsoft.HealthcareApis.DicomServiceOperationGroup.update`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/DicomService.tsp#L94)  
**Location:** [`specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/DicomService.tsp:94:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/DicomService.tsp#L94)  
**HTTP:** `PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces/{workspaceName}/dicomservices/{dicomServiceName}`  
**Diagnostic (warning, missing-resource):** This update operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (associate-resource-operation):** Review the operation's intended role. If it is a resource operation, use `@armResourceUpdate` or a matching template with its exact registered resource model; register that model if necessary. Only if it is genuinely provider-scoped, use `@providerOperation` or a standard provider operation template. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces/{workspaceName}/dicomservices/{dicomServiceName}`.
- The diagnostic describes a resource-shaped `update` operation; this is a route heuristic, not proof of the operation's intended role.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-4303F80130AC546D

**Operation:** [`Microsoft.HealthcareApis.DicomServiceOperationGroup.delete`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/DicomService.tsp#L133)  
**Location:** [`specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/DicomService.tsp:133:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/DicomService.tsp#L133)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces/{workspaceName}/dicomservices/{dicomServiceName}`  
**Diagnostic (warning, missing-resource):** This delete operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (associate-resource-operation):** Review the operation's intended role. If it is a resource operation, use `@armResourceDelete` or a matching template with its exact registered resource model; register that model if necessary. Only if it is genuinely provider-scoped, use `@providerOperation` or a standard provider operation template. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces/{workspaceName}/dicomservices/{dicomServiceName}`.
- The diagnostic describes a resource-shaped `delete` operation; this is a route heuristic, not proof of the operation's intended role.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-B7B27935F7F51D85

**Operation:** [`Microsoft.HealthcareApis.FhirServiceOperationGroup.update`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/FhirService.tsp#L100)  
**Location:** [`specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/FhirService.tsp:100:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/FhirService.tsp#L100)  
**HTTP:** `PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces/{workspaceName}/fhirservices/{fhirServiceName}`  
**Diagnostic (warning, missing-resource):** This update operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (associate-resource-operation):** Review the operation's intended role. If it is a resource operation, use `@armResourceUpdate` or a matching template with its exact registered resource model; register that model if necessary. Only if it is genuinely provider-scoped, use `@providerOperation` or a standard provider operation template. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces/{workspaceName}/fhirservices/{fhirServiceName}`.
- The diagnostic describes a resource-shaped `update` operation; this is a route heuristic, not proof of the operation's intended role.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-EDAAECE7E349C2E6

**Operation:** [`Microsoft.HealthcareApis.FhirServiceOperationGroup.delete`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/FhirService.tsp#L139)  
**Location:** [`specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/FhirService.tsp:139:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/FhirService.tsp#L139)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces/{workspaceName}/fhirservices/{fhirServiceName}`  
**Diagnostic (warning, missing-resource):** This delete operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (associate-resource-operation):** Review the operation's intended role. If it is a resource operation, use `@armResourceDelete` or a matching template with its exact registered resource model; register that model if necessary. Only if it is genuinely provider-scoped, use `@providerOperation` or a standard provider operation template. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces/{workspaceName}/fhirservices/{fhirServiceName}`.
- The diagnostic describes a resource-shaped `delete` operation; this is a route heuristic, not proof of the operation's intended role.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-336B99BD89E13FCB

**Operation:** [`Microsoft.HealthcareApis.IotConnectorOperationGroup.update`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/IotConnector.tsp#L103)  
**Location:** [`specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/IotConnector.tsp:103:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/IotConnector.tsp#L103)  
**HTTP:** `PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces/{workspaceName}/iotconnectors/{iotConnectorName}`  
**Diagnostic (warning, missing-resource):** This update operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (associate-resource-operation):** Review the operation's intended role. If it is a resource operation, use `@armResourceUpdate` or a matching template with its exact registered resource model; register that model if necessary. Only if it is genuinely provider-scoped, use `@providerOperation` or a standard provider operation template. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces/{workspaceName}/iotconnectors/{iotConnectorName}`.
- The diagnostic describes a resource-shaped `update` operation; this is a route heuristic, not proof of the operation's intended role.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-B759D0FD14712355

**Operation:** [`Microsoft.HealthcareApis.IotConnectorOperationGroup.delete`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/IotConnector.tsp#L142)  
**Location:** [`specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/IotConnector.tsp:142:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/IotConnector.tsp#L142)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces/{workspaceName}/iotconnectors/{iotConnectorName}`  
**Diagnostic (warning, missing-resource):** This delete operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (associate-resource-operation):** Review the operation's intended role. If it is a resource operation, use `@armResourceDelete` or a matching template with its exact registered resource model; register that model if necessary. Only if it is genuinely provider-scoped, use `@providerOperation` or a standard provider operation template. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces/{workspaceName}/iotconnectors/{iotConnectorName}`.
- The diagnostic describes a resource-shaped `delete` operation; this is a route heuristic, not proof of the operation's intended role.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-385A0283291D7918

**Operation:** [`Microsoft.HealthcareApis.Operations.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/main.tsp#L67)  
**Location:** [`specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/main.tsp:67:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/main.tsp#L67)  
**HTTP:** `GET /providers/Microsoft.HealthcareApis/operations`  
**Diagnostic (warning, unclassified):** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (review-operation-classification):** Review the operation's intended role. Use `@providerOperation` or a standard provider template only for a genuine provider operation. If it belongs to a resource, use `@armResourceRead` or `@armResourceList` or a matching template with its registered model. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /providers/Microsoft.HealthcareApis/operations`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-D32B319BF72D9C81

**Operation:** [`Microsoft.HealthcareApis.OperationResultsOperationGroup.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/routes.tsp#L39)  
**Location:** [`specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/routes.tsp:39:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/routes.tsp#L39)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.HealthcareApis/locations/{locationName}/operationresults/{operationResultId}`  
**Diagnostic (warning, missing-resource):** This read operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (associate-resource-operation):** Review the operation's intended role. If it is a resource operation, use `@armResourceRead` or a matching template with its exact registered resource model; register that model if necessary. Only if it is genuinely provider-scoped, use `@providerOperation` or a standard provider operation template. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.HealthcareApis/locations/{locationName}/operationresults/{operationResultId}`.
- The diagnostic describes a resource-shaped `read` operation; this is a route heuristic, not proof of the operation's intended role.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.
