# provider-or-resource-operation details

- Spec: `specification/eventgrid/resource-manager/Microsoft.EventGrid/EventGrid`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/provider-or-resource-operation`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### PORO-BD6ACB57CF0A630B

**Operation:** [`Microsoft.EventGrid.EventSubscriptionOperationGroup.getDeliveryAttributes`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/eventgrid/resource-manager/Microsoft.EventGrid/EventGrid/EventSubscription.tsp#L624)  
**Location:** [`specification/eventgrid/resource-manager/Microsoft.EventGrid/EventGrid/EventSubscription.tsp:624:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/eventgrid/resource-manager/Microsoft.EventGrid/EventGrid/EventSubscription.tsp#L624)  
**HTTP:** `POST /{scope}/providers/Microsoft.EventGrid/eventSubscriptions/{eventSubscriptionName}/getDeliveryAttributes`  
**Diagnostic (warning, unregistered-resource):** The resource "ScopeParameter" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `ScopeParameter` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `POST /{scope}/providers/Microsoft.EventGrid/eventSubscriptions/{eventSubscriptionName}/getDeliveryAttributes`.
- The diagnostic names the referenced model `ScopeParameter`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-28E034C3BD87F5FD

**Operation:** [`Microsoft.EventGrid.EventSubscriptionOperationGroup.getFullUrl`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/eventgrid/resource-manager/Microsoft.EventGrid/EventGrid/EventSubscription.tsp#L635)  
**Location:** [`specification/eventgrid/resource-manager/Microsoft.EventGrid/EventGrid/EventSubscription.tsp:635:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/eventgrid/resource-manager/Microsoft.EventGrid/EventGrid/EventSubscription.tsp#L635)  
**HTTP:** `POST /{scope}/providers/Microsoft.EventGrid/eventSubscriptions/{eventSubscriptionName}/getFullUrl`  
**Diagnostic (warning, unregistered-resource):** The resource "ScopeParameter" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `ScopeParameter` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `POST /{scope}/providers/Microsoft.EventGrid/eventSubscriptions/{eventSubscriptionName}/getFullUrl`.
- The diagnostic names the referenced model `ScopeParameter`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-9BC7F436C1E8A3CB

**Operation:** [`Microsoft.EventGrid.PrivateLinkResources.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/eventgrid/resource-manager/Microsoft.EventGrid/EventGrid/PrivateLinkResource.tsp#L73)  
**Location:** [`specification/eventgrid/resource-manager/Microsoft.EventGrid/EventGrid/PrivateLinkResource.tsp:73:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/eventgrid/resource-manager/Microsoft.EventGrid/EventGrid/PrivateLinkResource.tsp#L73)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/{parentType}/{parentName}/privateLinkResources/{privateLinkResourceName}`  
**Diagnostic (warning, unregistered-resource):** The resource "PrivateLinkResource" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `PrivateLinkResource` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/{parentType}/{parentName}/privateLinkResources/{privateLinkResourceName}`.
- The diagnostic names the referenced model `PrivateLinkResource`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-E8E127CB560B89FC

**Operation:** [`Microsoft.EventGrid.PrivateLinkResources.listByResource`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/eventgrid/resource-manager/Microsoft.EventGrid/EventGrid/PrivateLinkResource.tsp#L93)  
**Location:** [`specification/eventgrid/resource-manager/Microsoft.EventGrid/EventGrid/PrivateLinkResource.tsp:93:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/eventgrid/resource-manager/Microsoft.EventGrid/EventGrid/PrivateLinkResource.tsp#L93)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/{parentType}/{parentName}/privateLinkResources`  
**Diagnostic (warning, unregistered-resource):** The resource "PrivateLinkResource" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `PrivateLinkResource` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/{parentType}/{parentName}/privateLinkResources`.
- The diagnostic names the referenced model `PrivateLinkResource`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-7A359298C7102583

**Operation:** [`Microsoft.EventGrid.TopicsOperationGroup.listEventTypes`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/eventgrid/resource-manager/Microsoft.EventGrid/EventGrid/routes.tsp#L236)  
**Location:** [`specification/eventgrid/resource-manager/Microsoft.EventGrid/EventGrid/routes.tsp:236:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/eventgrid/resource-manager/Microsoft.EventGrid/EventGrid/routes.tsp#L236)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{providerNamespace}/{resourceTypeName}/{resourceName}/providers/Microsoft.EventGrid/eventTypes`  
**Diagnostic (warning, unregistered-resource):** The resource "SimpleResource" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `SimpleResource` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{providerNamespace}/{resourceTypeName}/{resourceName}/providers/Microsoft.EventGrid/eventTypes`.
- The diagnostic names the referenced model `SimpleResource`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.
