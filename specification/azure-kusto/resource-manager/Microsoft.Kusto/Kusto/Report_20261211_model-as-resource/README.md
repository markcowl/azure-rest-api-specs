# model-as-resource details

- Spec: `specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto`
- Source commit: `9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/model-as-resource`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261211_model-as-resource/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### MAR-06F503A7A3A69CE2

**Operation:** [`Microsoft.Kusto.Clusters.listOutboundNetworkDependenciesEndpoints`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Cluster.tsp#L273)  
**Location:** [`specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Cluster.tsp:273:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Cluster.tsp#L273)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/outboundNetworkDependenciesEndpoints`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/outboundNetworkDependenciesEndpoints`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Kusto/clusters`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}`
  - Operations:
    - [`addCalloutPolicies`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Cluster.tsp#L279) — `POST` (action)
    - [`addLanguageExtensions`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Cluster.tsp#L335) — `POST` (action)
    - [`attachedDatabaseConfigurationsCheckNameAvailability`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Cluster.tsp#L391) — `POST` (action)
    - [`checkNameAvailability`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Cluster.tsp#L369) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Cluster.tsp#L50) — `PUT` (createOrUpdate)
    - [`databasesCheckNameAvailability`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Cluster.tsp#L380) — `POST` (action)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Cluster.tsp#L111) — `DELETE` (delete)
    - [`detachFollowerDatabases`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Cluster.tsp#L219) — `POST` (action)
    - [`diagnoseVirtualNetwork`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Cluster.tsp#L236) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Cluster.tsp#L44) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Cluster.tsp#L135) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Cluster.tsp#L126) — `GET` (list)
    - [`listCalloutPolicies`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Cluster.tsp#L313) — `POST` (action)
    - [`listFollowerDatabases`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Cluster.tsp#L208) — `POST` (action)
    - [`listFollowerDatabasesGet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Cluster.tsp#L195) — `GET` (action)
    - [`listLanguageExtensions`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Cluster.tsp#L324) — `POST` (action)
    - [`listOutboundNetworkDependenciesEndpoints`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Cluster.tsp#L266) — `GET` (action)
    - [`listSkusByResource`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Cluster.tsp#L253) — `GET` (action)
    - [`managedPrivateEndpointsCheckNameAvailability`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Cluster.tsp#L402) — `POST` (action)
    - [`migrate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Cluster.tsp#L178) — `POST` (action)
    - [`removeCalloutPolicy`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Cluster.tsp#L296) — `POST` (action)
    - [`removeLanguageExtensions`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Cluster.tsp#L352) — `POST` (action)
    - [`sandboxCustomImagesCheckNameAvailability`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Cluster.tsp#L412) — `POST` (action)
    - [`start`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Cluster.tsp#L161) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Cluster.tsp#L144) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Cluster.tsp#L75) — `PATCH` (update)
