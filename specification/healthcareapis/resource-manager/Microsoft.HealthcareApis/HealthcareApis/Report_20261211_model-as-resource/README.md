# model-as-resource details

- Spec: `specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis`
- Source commit: `9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/model-as-resource`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261211_model-as-resource/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### MAR-814EE46660AD5455

**Operation:** [`Microsoft.HealthcareApis.DicomServiceOperationGroup.update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/DicomService.tsp#L94)  
**Location:** [`specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/DicomService.tsp:94:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/DicomService.tsp#L94)  
**HTTP:** `PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces/{workspaceName}/dicomservices/{dicomServiceName}`  
**Diagnostic (warning, model-as-resource):** This PATCH operation looks like a resource operation. Use @armResourceUpdate or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceUpdate` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces/{workspaceName}/dicomservices/{dicomServiceName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `PATCH`.
- The rule recommends `@armResourceUpdate` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-A2C57B2EAE8118C1

**Operation:** [`Microsoft.HealthcareApis.DicomServiceOperationGroup.delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/DicomService.tsp#L133)  
**Location:** [`specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/DicomService.tsp:133:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/DicomService.tsp#L133)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces/{workspaceName}/dicomservices/{dicomServiceName}`  
**Diagnostic (warning, model-as-resource):** This DELETE operation looks like a resource operation. Use @armResourceDelete or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceDelete` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces/{workspaceName}/dicomservices/{dicomServiceName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `DELETE`.
- The rule recommends `@armResourceDelete` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-581E02B81B7AAE20

**Operation:** [`Microsoft.HealthcareApis.FhirServiceOperationGroup.update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/FhirService.tsp#L100)  
**Location:** [`specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/FhirService.tsp:100:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/FhirService.tsp#L100)  
**HTTP:** `PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces/{workspaceName}/fhirservices/{fhirServiceName}`  
**Diagnostic (warning, model-as-resource):** This PATCH operation looks like a resource operation. Use @armResourceUpdate or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceUpdate` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces/{workspaceName}/fhirservices/{fhirServiceName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `PATCH`.
- The rule recommends `@armResourceUpdate` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-D052C5F2CD370476

**Operation:** [`Microsoft.HealthcareApis.FhirServiceOperationGroup.delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/FhirService.tsp#L139)  
**Location:** [`specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/FhirService.tsp:139:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/FhirService.tsp#L139)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces/{workspaceName}/fhirservices/{fhirServiceName}`  
**Diagnostic (warning, model-as-resource):** This DELETE operation looks like a resource operation. Use @armResourceDelete or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceDelete` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces/{workspaceName}/fhirservices/{fhirServiceName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `DELETE`.
- The rule recommends `@armResourceDelete` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-8AADA2DBD0F72C4D

**Operation:** [`Microsoft.HealthcareApis.IotConnectorOperationGroup.update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/IotConnector.tsp#L103)  
**Location:** [`specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/IotConnector.tsp:103:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/IotConnector.tsp#L103)  
**HTTP:** `PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces/{workspaceName}/iotconnectors/{iotConnectorName}`  
**Diagnostic (warning, model-as-resource):** This PATCH operation looks like a resource operation. Use @armResourceUpdate or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceUpdate` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces/{workspaceName}/iotconnectors/{iotConnectorName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `PATCH`.
- The rule recommends `@armResourceUpdate` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-ECE0BE293AD4CC00

**Operation:** [`Microsoft.HealthcareApis.IotConnectorOperationGroup.delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/IotConnector.tsp#L142)  
**Location:** [`specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/IotConnector.tsp:142:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/healthcareapis/resource-manager/Microsoft.HealthcareApis/HealthcareApis/IotConnector.tsp#L142)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces/{workspaceName}/iotconnectors/{iotConnectorName}`  
**Diagnostic (warning, model-as-resource):** This DELETE operation looks like a resource operation. Use @armResourceDelete or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceDelete` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces/{workspaceName}/iotconnectors/{iotConnectorName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `DELETE`.
- The rule recommends `@armResourceDelete` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.
