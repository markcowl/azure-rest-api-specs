# provider-or-resource-operation details

- Spec: `specification/horizondb/resource-manager/Microsoft.HorizonDb/HorizonDb`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/provider-or-resource-operation`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### PORO-DA074789C53FAE82

**Operation:** [`Microsoft.HorizonDb.PrivateEndpointConnections.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/horizondb/resource-manager/Microsoft.HorizonDb/HorizonDb/private-endpoint-connections.tsp#L14)  
**Location:** [`specification/horizondb/resource-manager/Microsoft.HorizonDb/HorizonDb/private-endpoint-connections.tsp:14:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/horizondb/resource-manager/Microsoft.HorizonDb/HorizonDb/private-endpoint-connections.tsp#L14)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HorizonDb/clusters/{clusterName}/privateEndpointConnections/{privateEndpointConnectionName}`  
**Diagnostic (warning, unregistered-resource):** The resource "PrivateEndpointConnectionResource" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `PrivateEndpointConnectionResource` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HorizonDb/clusters/{clusterName}/privateEndpointConnections/{privateEndpointConnectionName}`.
- The diagnostic names the referenced model `PrivateEndpointConnectionResource`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-0F78A0BFC6F1673B

**Operation:** [`Microsoft.HorizonDb.PrivateEndpointConnections.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/horizondb/resource-manager/Microsoft.HorizonDb/HorizonDb/private-endpoint-connections.tsp#L20)  
**Location:** [`specification/horizondb/resource-manager/Microsoft.HorizonDb/HorizonDb/private-endpoint-connections.tsp:20:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/horizondb/resource-manager/Microsoft.HorizonDb/HorizonDb/private-endpoint-connections.tsp#L20)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HorizonDb/clusters/{clusterName}/privateEndpointConnections`  
**Diagnostic (warning, unregistered-resource):** The resource "PrivateEndpointConnectionResource" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `PrivateEndpointConnectionResource` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HorizonDb/clusters/{clusterName}/privateEndpointConnections`.
- The diagnostic names the referenced model `PrivateEndpointConnectionResource`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-0F09BF608426EE6B

**Operation:** [`Microsoft.HorizonDb.PrivateEndpointConnections.approveOrReject`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/horizondb/resource-manager/Microsoft.HorizonDb/HorizonDb/private-endpoint-connections.tsp#L27)  
**Location:** [`specification/horizondb/resource-manager/Microsoft.HorizonDb/HorizonDb/private-endpoint-connections.tsp:27:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/horizondb/resource-manager/Microsoft.HorizonDb/HorizonDb/private-endpoint-connections.tsp#L27)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HorizonDb/clusters/{clusterName}/privateEndpointConnections/{privateEndpointConnectionName}`  
**Diagnostic (warning, unregistered-resource):** The resource "PrivateEndpointConnectionResource" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `PrivateEndpointConnectionResource` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HorizonDb/clusters/{clusterName}/privateEndpointConnections/{privateEndpointConnectionName}`.
- The diagnostic names the referenced model `PrivateEndpointConnectionResource`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-B570CB6623D1A06E

**Operation:** [`Microsoft.HorizonDb.PrivateEndpointConnections.delete`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/horizondb/resource-manager/Microsoft.HorizonDb/HorizonDb/private-endpoint-connections.tsp#L35)  
**Location:** [`specification/horizondb/resource-manager/Microsoft.HorizonDb/HorizonDb/private-endpoint-connections.tsp:35:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/horizondb/resource-manager/Microsoft.HorizonDb/HorizonDb/private-endpoint-connections.tsp#L35)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HorizonDb/clusters/{clusterName}/privateEndpointConnections/{privateEndpointConnectionName}`  
**Diagnostic (warning, unregistered-resource):** The resource "PrivateEndpointConnectionResource" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (register-resource-model):** Review and register the exact referenced model `PrivateEndpointConnectionResource` using an appropriate standard ARM resource model template, such as `ProxyResource`, `TrackedResource`, or `Legacy.GenericResource`, or a resource registration decorator. Retain the appropriate operation association and validate the resulting resource schema. `@Legacy.customAzureResource` alone does not register a model; adding `@providerOperation` does not fix an unregistered resource association. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HorizonDb/clusters/{clusterName}/privateEndpointConnections/{privateEndpointConnectionName}`.
- The diagnostic names the referenced model `PrivateEndpointConnectionResource`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.
