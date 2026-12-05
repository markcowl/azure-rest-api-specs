# provider-or-resource-operation details

- Spec: `specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/provider-or-resource-operation`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### PORO-E2E602EA1F440225

**Operation:** [`Microsoft.GuestConfiguration.GuestConfigurationAssignments.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L101)  
**Location:** [`specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp:101:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L101)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachines/{vmName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}`  
**Diagnostic (warning, unregistered-resource):** The resource "GuestConfigurationAssignment" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `GuestConfigurationAssignment` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachines/{vmName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}`.
- The diagnostic names the referenced model `GuestConfigurationAssignment`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-00AAEB8404BF0579

**Operation:** [`Microsoft.GuestConfiguration.GuestConfigurationAssignments.createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L110)  
**Location:** [`specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp:110:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L110)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachines/{vmName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}`  
**Diagnostic (warning, unregistered-resource):** The resource "GuestConfigurationAssignment" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `GuestConfigurationAssignment` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachines/{vmName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}`.
- The diagnostic names the referenced model `GuestConfigurationAssignment`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-DF36FE790A6077BC

**Operation:** [`Microsoft.GuestConfiguration.GuestConfigurationAssignments.delete`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L118)  
**Location:** [`specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp:118:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L118)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachines/{vmName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}`  
**Diagnostic (warning, unregistered-resource):** The resource "GuestConfigurationAssignment" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `GuestConfigurationAssignment` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachines/{vmName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}`.
- The diagnostic names the referenced model `GuestConfigurationAssignment`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-1065D2F41B26AF54

**Operation:** [`Microsoft.GuestConfiguration.GuestConfigurationAssignments.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L127)  
**Location:** [`specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp:127:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L127)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachines/{vmName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments`  
**Diagnostic (warning, unregistered-resource):** The resource "GuestConfigurationAssignment" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `GuestConfigurationAssignment` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachines/{vmName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments`.
- The diagnostic names the referenced model `GuestConfigurationAssignment`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-A3B7C7C0113ABC45

**Operation:** [`Microsoft.GuestConfiguration.GuestConfigurationAssignments.SubscriptionList`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L137)  
**Location:** [`specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp:137:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L137)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments`  
**Diagnostic (warning, unregistered-resource):** The resource "GuestConfigurationAssignment" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `GuestConfigurationAssignment` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments`.
- The diagnostic names the referenced model `GuestConfigurationAssignment`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-7EBDDAE85BEE7C53

**Operation:** [`Microsoft.GuestConfiguration.GuestConfigurationAssignments.guestConfigurationAssignmentReportsList`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L152)  
**Location:** [`specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp:152:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L152)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachines/{vmName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}/reports`  
**Diagnostic (warning, unregistered-resource):** The resource "GuestConfigurationAssignment" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `GuestConfigurationAssignment` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachines/{vmName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}/reports`.
- The diagnostic names the referenced model `GuestConfigurationAssignment`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-8BC1A58EC675084E

**Operation:** [`Microsoft.GuestConfiguration.GuestConfigurationAssignments.guestConfigurationAssignmentReportsGet`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L164)  
**Location:** [`specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp:164:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L164)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachines/{vmName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}/reports/{reportId}`  
**Diagnostic (warning, unregistered-resource):** The resource "GuestConfigurationAssignment" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `GuestConfigurationAssignment` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachines/{vmName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}/reports/{reportId}`.
- The diagnostic names the referenced model `GuestConfigurationAssignment`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-F38E4B0C193BDCBE

**Operation:** [`Microsoft.GuestConfiguration.GuestConfigurationHCRPAssignments.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L257)  
**Location:** [`specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp:257:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L257)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/machines/{machineName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}`  
**Diagnostic (warning, unregistered-resource):** The resource "GuestConfigurationAssignment" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `GuestConfigurationAssignment` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/machines/{machineName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}`.
- The diagnostic names the referenced model `GuestConfigurationAssignment`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-18DC2D41DDE941B0

**Operation:** [`Microsoft.GuestConfiguration.GuestConfigurationHCRPAssignments.createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L267)  
**Location:** [`specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp:267:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L267)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/machines/{machineName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}`  
**Diagnostic (warning, unregistered-resource):** The resource "GuestConfigurationAssignment" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `GuestConfigurationAssignment` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/machines/{machineName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}`.
- The diagnostic names the referenced model `GuestConfigurationAssignment`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-E2A744F3C2B715D3

**Operation:** [`Microsoft.GuestConfiguration.GuestConfigurationHCRPAssignments.delete`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L278)  
**Location:** [`specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp:278:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L278)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/machines/{machineName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}`  
**Diagnostic (warning, unregistered-resource):** The resource "GuestConfigurationAssignment" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `GuestConfigurationAssignment` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/machines/{machineName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}`.
- The diagnostic names the referenced model `GuestConfigurationAssignment`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-1F0AD9B403EB54E2

**Operation:** [`Microsoft.GuestConfiguration.GuestConfigurationHCRPAssignments.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L289)  
**Location:** [`specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp:289:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L289)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/machines/{machineName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments`  
**Diagnostic (warning, unregistered-resource):** The resource "GuestConfigurationAssignment" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `GuestConfigurationAssignment` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/machines/{machineName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments`.
- The diagnostic names the referenced model `GuestConfigurationAssignment`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-2C1AC780B8DC6A42

**Operation:** [`Microsoft.GuestConfiguration.GuestConfigurationHCRPAssignments.guestConfigurationHCRPAssignmentReportsList`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L305)  
**Location:** [`specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp:305:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L305)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/machines/{machineName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}/reports`  
**Diagnostic (warning, unregistered-resource):** The resource "GuestConfigurationAssignment" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `GuestConfigurationAssignment` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/machines/{machineName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}/reports`.
- The diagnostic names the referenced model `GuestConfigurationAssignment`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-9259621071281795

**Operation:** [`Microsoft.GuestConfiguration.GuestConfigurationHCRPAssignments.guestConfigurationHCRPAssignmentReportsGet`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L320)  
**Location:** [`specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp:320:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L320)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/machines/{machineName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}/reports/{reportId}`  
**Diagnostic (warning, unregistered-resource):** The resource "GuestConfigurationAssignment" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `GuestConfigurationAssignment` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/machines/{machineName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}/reports/{reportId}`.
- The diagnostic names the referenced model `GuestConfigurationAssignment`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-876BE09C00142F57

**Operation:** [`Microsoft.GuestConfiguration.GuestConfigurationAssignmentsVMSS.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L381)  
**Location:** [`specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp:381:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L381)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmssName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{name}`  
**Diagnostic (warning, unregistered-resource):** The resource "GuestConfigurationAssignment" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `GuestConfigurationAssignment` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmssName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{name}`.
- The diagnostic names the referenced model `GuestConfigurationAssignment`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-5D066B5290144C80

**Operation:** [`Microsoft.GuestConfiguration.GuestConfigurationAssignmentsVMSS.createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L398)  
**Location:** [`specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp:398:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L398)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmssName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{name}`  
**Diagnostic (warning, unregistered-resource):** The resource "GuestConfigurationAssignment" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `GuestConfigurationAssignment` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmssName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{name}`.
- The diagnostic names the referenced model `GuestConfigurationAssignment`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-B51688447F2FF580

**Operation:** [`Microsoft.GuestConfiguration.GuestConfigurationAssignmentsVMSS.delete`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L417)  
**Location:** [`specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp:417:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L417)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmssName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{name}`  
**Diagnostic (warning, unregistered-resource):** The resource "GuestConfigurationAssignment" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `GuestConfigurationAssignment` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmssName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{name}`.
- The diagnostic names the referenced model `GuestConfigurationAssignment`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-A469F0118C6CC854

**Operation:** [`Microsoft.GuestConfiguration.GuestConfigurationAssignmentsVMSS.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L433)  
**Location:** [`specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp:433:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L433)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmssName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments`  
**Diagnostic (warning, unregistered-resource):** The resource "GuestConfigurationAssignment" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `GuestConfigurationAssignment` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmssName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments`.
- The diagnostic names the referenced model `GuestConfigurationAssignment`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-99428B0CCD73CCAE

**Operation:** [`Microsoft.GuestConfiguration.GuestConfigurationAssignmentsVMSS.guestConfigurationAssignmentReportsVMSSList`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L455)  
**Location:** [`specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp:455:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L455)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmssName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{name}/reports`  
**Diagnostic (warning, unregistered-resource):** The resource "GuestConfigurationAssignment" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `GuestConfigurationAssignment` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmssName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{name}/reports`.
- The diagnostic names the referenced model `GuestConfigurationAssignment`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-C655CC4C2B7E39BE

**Operation:** [`Microsoft.GuestConfiguration.GuestConfigurationAssignmentsVMSS.guestConfigurationAssignmentReportsVMSSGet`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L472)  
**Location:** [`specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp:472:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L472)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmssName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{name}/reports/{id}`  
**Diagnostic (warning, unregistered-resource):** The resource "GuestConfigurationAssignment" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `GuestConfigurationAssignment` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmssName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{name}/reports/{id}`.
- The diagnostic names the referenced model `GuestConfigurationAssignment`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-3EACC83C607FC20C

**Operation:** [`Microsoft.GuestConfiguration.GuestConfigurationConnectedVMwarevSphereAssignments.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L561)  
**Location:** [`specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp:561:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L561)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedVMwarevSphere/virtualmachines/{vmName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}`  
**Diagnostic (warning, unregistered-resource):** The resource "GuestConfigurationAssignment" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `GuestConfigurationAssignment` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedVMwarevSphere/virtualmachines/{vmName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}`.
- The diagnostic names the referenced model `GuestConfigurationAssignment`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-AA057FE98C80A970

**Operation:** [`Microsoft.GuestConfiguration.GuestConfigurationConnectedVMwarevSphereAssignments.createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L569)  
**Location:** [`specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp:569:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L569)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedVMwarevSphere/virtualmachines/{vmName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}`  
**Diagnostic (warning, unregistered-resource):** The resource "GuestConfigurationAssignment" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `GuestConfigurationAssignment` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedVMwarevSphere/virtualmachines/{vmName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}`.
- The diagnostic names the referenced model `GuestConfigurationAssignment`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-3F75229A2BBC4467

**Operation:** [`Microsoft.GuestConfiguration.GuestConfigurationConnectedVMwarevSphereAssignments.delete`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L577)  
**Location:** [`specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp:577:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L577)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedVMwarevSphere/virtualmachines/{vmName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}`  
**Diagnostic (warning, unregistered-resource):** The resource "GuestConfigurationAssignment" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `GuestConfigurationAssignment` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedVMwarevSphere/virtualmachines/{vmName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}`.
- The diagnostic names the referenced model `GuestConfigurationAssignment`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-1D4E2D8E16EB605B

**Operation:** [`Microsoft.GuestConfiguration.GuestConfigurationConnectedVMwarevSphereAssignments.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L585)  
**Location:** [`specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp:585:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L585)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedVMwarevSphere/virtualmachines/{vmName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments`  
**Diagnostic (warning, unregistered-resource):** The resource "GuestConfigurationAssignment" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `GuestConfigurationAssignment` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedVMwarevSphere/virtualmachines/{vmName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments`.
- The diagnostic names the referenced model `GuestConfigurationAssignment`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-7F271BAF145E27CB

**Operation:** [`Microsoft.GuestConfiguration.GuestConfigurationConnectedVMwarevSphereAssignments.guestConfigurationConnectedVMwarevSphereAssignmentsReportsList`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L597)  
**Location:** [`specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp:597:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L597)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedVMwarevSphere/virtualmachines/{vmName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}/reports`  
**Diagnostic (warning, unregistered-resource):** The resource "GuestConfigurationAssignment" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `GuestConfigurationAssignment` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedVMwarevSphere/virtualmachines/{vmName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}/reports`.
- The diagnostic names the referenced model `GuestConfigurationAssignment`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-B044A514DCB1CE8A

**Operation:** [`Microsoft.GuestConfiguration.GuestConfigurationConnectedVMwarevSphereAssignments.guestConfigurationConnectedVMwarevSphereAssignmentsReportsGet`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L610)  
**Location:** [`specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp:610:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/GuestConfigurationAssignment.tsp#L610)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedVMwarevSphere/virtualmachines/{vmName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}/reports/{reportId}`  
**Diagnostic (warning, unregistered-resource):** The resource "GuestConfigurationAssignment" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `GuestConfigurationAssignment` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedVMwarevSphere/virtualmachines/{vmName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}/reports/{reportId}`.
- The diagnostic names the referenced model `GuestConfigurationAssignment`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-4DB09861FFA251AE

**Operation:** [`Microsoft.GuestConfiguration.GuestConfigurationAssignmentsOperationGroup.rGList`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/routes.tsp#L26)  
**Location:** [`specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/routes.tsp:26:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/guestconfiguration/resource-manager/Microsoft.GuestConfiguration/Assignments/routes.tsp#L26)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments`  
**Diagnostic (warning, unclassified):** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (review-operation-classification):** Review the operation's intended role. Use `@providerOperation` or a standard provider template only for a genuine provider operation. If it belongs to a resource, use `@armResourceRead` or `@armResourceList` or a matching template with its registered model. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.
