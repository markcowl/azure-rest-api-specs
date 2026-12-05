# provider-or-resource-operation details

- Spec: `specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/provider-or-resource-operation`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### PORO-CD994C2221813B85

**Operation:** [`NetworkSecurityPerimeterApi.NetworkSecurityPerimeterConfigurations.getNSP`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp#L56)  
**Location:** [`specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp:56:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp#L56)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/actionGroups/{actionGroupName}/networkSecurityPerimeterConfigurations/{networkSecurityPerimeterConfigurationName}`  
**Diagnostic (warning, unregistered-resource):** The resource "NetworkSecurityPerimeterConfiguration" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `NetworkSecurityPerimeterConfiguration` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/actionGroups/{actionGroupName}/networkSecurityPerimeterConfigurations/{networkSecurityPerimeterConfigurationName}`.
- The diagnostic names the referenced model `NetworkSecurityPerimeterConfiguration`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-57C8699245F0214D

**Operation:** [`NetworkSecurityPerimeterApi.NetworkSecurityPerimeterConfigurations.listNSP`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp#L62)  
**Location:** [`specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp:62:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp#L62)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/actionGroups/{actionGroupName}/networkSecurityPerimeterConfigurations`  
**Diagnostic (warning, unregistered-resource):** The resource "NetworkSecurityPerimeterConfiguration" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `NetworkSecurityPerimeterConfiguration` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/actionGroups/{actionGroupName}/networkSecurityPerimeterConfigurations`.
- The diagnostic names the referenced model `NetworkSecurityPerimeterConfiguration`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-42439F3B26F663F3

**Operation:** [`NetworkSecurityPerimeterApi.NetworkSecurityPerimeterConfigurations.reconcileNSP`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp#L72)  
**Location:** [`specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp:72:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp#L72)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/actionGroups/{actionGroupName}/networkSecurityPerimeterConfigurations/{networkSecurityPerimeterConfigurationName}/reconcile`  
**Diagnostic (warning, unregistered-resource):** The resource "NetworkSecurityPerimeterConfiguration" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `NetworkSecurityPerimeterConfiguration` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/actionGroups/{actionGroupName}/networkSecurityPerimeterConfigurations/{networkSecurityPerimeterConfigurationName}/reconcile`.
- The diagnostic names the referenced model `NetworkSecurityPerimeterConfiguration`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-6672818B95A193E6

**Operation:** [`NetworkSecurityPerimeterApi.DataCollectionEndpoints.getNSP`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp#L113)  
**Location:** [`specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp:113:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp#L113)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/dataCollectionEndpoints/{dataCollectionEndpointName}/networkSecurityPerimeterConfigurations/{networkSecurityPerimeterConfigurationName}`  
**Diagnostic (warning, unregistered-resource):** The resource "NetworkSecurityPerimeterConfiguration" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `NetworkSecurityPerimeterConfiguration` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/dataCollectionEndpoints/{dataCollectionEndpointName}/networkSecurityPerimeterConfigurations/{networkSecurityPerimeterConfigurationName}`.
- The diagnostic names the referenced model `NetworkSecurityPerimeterConfiguration`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-1724E8A4D1B613A2

**Operation:** [`NetworkSecurityPerimeterApi.DataCollectionEndpoints.listNSP`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp#L121)  
**Location:** [`specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp:121:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp#L121)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/dataCollectionEndpoints/{dataCollectionEndpointName}/networkSecurityPerimeterConfigurations`  
**Diagnostic (warning, unregistered-resource):** The resource "NetworkSecurityPerimeterConfiguration" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `NetworkSecurityPerimeterConfiguration` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/dataCollectionEndpoints/{dataCollectionEndpointName}/networkSecurityPerimeterConfigurations`.
- The diagnostic names the referenced model `NetworkSecurityPerimeterConfiguration`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-07F5DC6291801E06

**Operation:** [`NetworkSecurityPerimeterApi.DataCollectionEndpoints.reconcileNSP`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp#L133)  
**Location:** [`specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp:133:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp#L133)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/dataCollectionEndpoints/{dataCollectionEndpointName}/networkSecurityPerimeterConfigurations/{networkSecurityPerimeterConfigurationName}/reconcile`  
**Diagnostic (warning, unregistered-resource):** The resource "NetworkSecurityPerimeterConfiguration" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `NetworkSecurityPerimeterConfiguration` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/dataCollectionEndpoints/{dataCollectionEndpointName}/networkSecurityPerimeterConfigurations/{networkSecurityPerimeterConfigurationName}/reconcile`.
- The diagnostic names the referenced model `NetworkSecurityPerimeterConfiguration`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-F73978F8CA8BD029

**Operation:** [`NetworkSecurityPerimeterApi.ScheduledQueryRule.getNSP`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp#L173)  
**Location:** [`specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp:173:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp#L173)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/scheduledQueryRules/{ruleName}/networkSecurityPerimeterConfigurations/{networkSecurityPerimeterConfigurationName}`  
**Diagnostic (warning, unregistered-resource):** The resource "NetworkSecurityPerimeterConfiguration" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `NetworkSecurityPerimeterConfiguration` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/scheduledQueryRules/{ruleName}/networkSecurityPerimeterConfigurations/{networkSecurityPerimeterConfigurationName}`.
- The diagnostic names the referenced model `NetworkSecurityPerimeterConfiguration`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-6A3DBFE50223F269

**Operation:** [`NetworkSecurityPerimeterApi.ScheduledQueryRule.listNSP`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp#L180)  
**Location:** [`specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp:180:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp#L180)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/scheduledQueryRules/{ruleName}/networkSecurityPerimeterConfigurations`  
**Diagnostic (warning, unregistered-resource):** The resource "NetworkSecurityPerimeterConfiguration" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `NetworkSecurityPerimeterConfiguration` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/scheduledQueryRules/{ruleName}/networkSecurityPerimeterConfigurations`.
- The diagnostic names the referenced model `NetworkSecurityPerimeterConfiguration`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-98C9390FDF867F84

**Operation:** [`NetworkSecurityPerimeterApi.ScheduledQueryRule.reconcileNSP`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp#L191)  
**Location:** [`specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp:191:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi/NetworkSecurityPerimeterConfiguration.tsp#L191)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/scheduledQueryRules/{ruleName}/networkSecurityPerimeterConfigurations/{networkSecurityPerimeterConfigurationName}/reconcile`  
**Diagnostic (warning, unregistered-resource):** The resource "NetworkSecurityPerimeterConfiguration" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `NetworkSecurityPerimeterConfiguration` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/scheduledQueryRules/{ruleName}/networkSecurityPerimeterConfigurations/{networkSecurityPerimeterConfigurationName}/reconcile`.
- The diagnostic names the referenced model `NetworkSecurityPerimeterConfiguration`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.
