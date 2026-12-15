# model-as-resource details

- Spec: `specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments`
- Source commit: `27731940fbefb9f976cc56b92e67d51983c471d6`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/model-as-resource`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261214_model-as-resource/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### MAR-CF52A3820104890D

**Operation:** [`Microsoft.GuestConfiguration.GuestConfigurationAssignments.guestConfigurationAssignmentReportsList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L158)  
**Location:** [`specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp:158:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L158)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachines/{vmName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}/reports`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachines/{vmName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}/reports`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-4CD8162CB9F5AF13

**Operation:** [`Microsoft.GuestConfiguration.GuestConfigurationHCRPAssignments.guestConfigurationHCRPAssignmentReportsList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L317)  
**Location:** [`specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp:317:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L317)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/machines/{machineName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}/reports`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/machines/{machineName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}/reports`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-77D9CB2CBBA5BF01

**Operation:** [`Microsoft.GuestConfiguration.GuestConfigurationAssignmentsVMSS.guestConfigurationAssignmentReportsVMSSList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L473)  
**Location:** [`specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp:473:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L473)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmssName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{name}/reports`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmssName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{name}/reports`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-A81F6867E2AF4E2A

**Operation:** [`Microsoft.GuestConfiguration.GuestConfigurationConnectedVMwarevSphereAssignments.guestConfigurationConnectedVMwarevSphereAssignmentsReportsList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L621)  
**Location:** [`specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp:621:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L621)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedVMwarevSphere/virtualmachines/{vmName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}/reports`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedVMwarevSphere/virtualmachines/{vmName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}/reports`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-9411D39DFB73CF01

**Operation:** [`Microsoft.GuestConfiguration.GuestConfigurationAssignmentsOperationGroup.rGList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/routes.tsp#L27)  
**Location:** [`specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/routes.tsp:27:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/routes.tsp#L27)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.
