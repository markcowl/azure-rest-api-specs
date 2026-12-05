# provider-or-resource-operation details

- Spec: `specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/provider-or-resource-operation`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### PORO-D11B64D7878FBACF

**Operation:** [`Components.ApplicationInsightsComponents.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp#L53)  
**Location:** [`specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp:53:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp#L53)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}`  
**Diagnostic (warning, unregistered-resource):** The resource "ApplicationInsightsComponent" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `ApplicationInsightsComponent` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}`.
- The diagnostic names the referenced model `ApplicationInsightsComponent`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-98336AA1F05B835E

**Operation:** [`Components.ApplicationInsightsComponents.createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp#L62)  
**Location:** [`specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp:62:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp#L62)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}`  
**Diagnostic (warning, unregistered-resource):** The resource "ApplicationInsightsComponent" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `ApplicationInsightsComponent` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}`.
- The diagnostic names the referenced model `ApplicationInsightsComponent`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-70BB7991FB85EF9D

**Operation:** [`Components.ApplicationInsightsComponents.updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp#L72)  
**Location:** [`specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp:72:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp#L72)  
**HTTP:** `PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}`  
**Diagnostic (warning, unregistered-resource):** The resource "ApplicationInsightsComponent" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `ApplicationInsightsComponent` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}`.
- The diagnostic names the referenced model `ApplicationInsightsComponent`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-C454B9FD3902E6A8

**Operation:** [`Components.ApplicationInsightsComponents.delete`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp#L81)  
**Location:** [`specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp:81:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp#L81)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}`  
**Diagnostic (warning, unregistered-resource):** The resource "ApplicationInsightsComponent" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `ApplicationInsightsComponent` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}`.
- The diagnostic names the referenced model `ApplicationInsightsComponent`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-CFC9B60F3C7B2EB5

**Operation:** [`Components.ApplicationInsightsComponents.listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp#L89)  
**Location:** [`specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp:89:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp#L89)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components`  
**Diagnostic (warning, unregistered-resource):** The resource "ApplicationInsightsComponent" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `ApplicationInsightsComponent` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components`.
- The diagnostic names the referenced model `ApplicationInsightsComponent`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-F356E20702407C06

**Operation:** [`Components.ApplicationInsightsComponents.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp#L97)  
**Location:** [`specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp:97:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp#L97)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Insights/components`  
**Diagnostic (warning, unregistered-resource):** The resource "ApplicationInsightsComponent" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `ApplicationInsightsComponent` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.Insights/components`.
- The diagnostic names the referenced model `ApplicationInsightsComponent`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-6E3D56441FAE972E

**Operation:** [`Components.ApplicationInsightsComponents.purge`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp#L110)  
**Location:** [`specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp:110:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp#L110)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/purge`  
**Diagnostic (warning, unregistered-resource):** The resource "ApplicationInsightsComponent" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `ApplicationInsightsComponent` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/purge`.
- The diagnostic names the referenced model `ApplicationInsightsComponent`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-4ECCEF9740AE162F

**Operation:** [`Components.ComponentPurgeStatusOperationGroup.getPurgeStatus`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp#L128)  
**Location:** [`specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp:128:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp#L128)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/operations/{purgeId}`  
**Diagnostic (warning, missing-resource):** This read operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (associate-resource-operation):** Review the operation's intended role. If it is a resource operation, use `@armResourceRead` or a matching template with its exact registered resource model; register that model if necessary. Only if it is genuinely provider-scoped, use `@providerOperation` or a standard provider operation template. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/operations/{purgeId}`.
- The diagnostic describes a resource-shaped `read` operation; this is a route heuristic, not proof of the operation's intended role.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.
