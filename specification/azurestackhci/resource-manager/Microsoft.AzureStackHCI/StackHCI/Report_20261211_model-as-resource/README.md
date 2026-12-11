# model-as-resource details

- Spec: `specification/azurestackhci/resource-manager/Microsoft.AzureStackHCI/StackHCI`
- Source commit: `9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/model-as-resource`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261211_model-as-resource/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### MAR-681223103B4CBC4A

**Operation:** [`Microsoft.AzureStackHCI.Clusters.listByCluster`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/azurestackhci/resource-manager/Microsoft.AzureStackHCI/StackHCI/Cluster.tsp#L161)  
**Location:** [`specification/azurestackhci/resource-manager/Microsoft.AzureStackHCI/StackHCI/Cluster.tsp:161:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/azurestackhci/resource-manager/Microsoft.AzureStackHCI/StackHCI/Cluster.tsp#L161)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/clusters/{clusterName}/offers`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/clusters/{clusterName}/offers`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.AzureStackHCI/clusters`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/azurestackhci/resource-manager/Microsoft.AzureStackHCI/StackHCI/Cluster.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/clusters/{clusterName}`
  - Operations:
    - [`changeRing`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/azurestackhci/resource-manager/Microsoft.AzureStackHCI/StackHCI/Cluster.tsp#L131) — `POST` (action)
    - [`configureRemoteSupport`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/azurestackhci/resource-manager/Microsoft.AzureStackHCI/StackHCI/Cluster.tsp#L146) — `POST` (action)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/azurestackhci/resource-manager/Microsoft.AzureStackHCI/StackHCI/Cluster.tsp#L45) — `PUT` (createOrUpdate)
    - [`createIdentity`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/azurestackhci/resource-manager/Microsoft.AzureStackHCI/StackHCI/Cluster.tsp#L109) — `POST` (action)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/azurestackhci/resource-manager/Microsoft.AzureStackHCI/StackHCI/Cluster.tsp#L60) — `DELETE` (delete)
    - [`extendSoftwareAssuranceBenefit`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/azurestackhci/resource-manager/Microsoft.AzureStackHCI/StackHCI/Cluster.tsp#L122) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/azurestackhci/resource-manager/Microsoft.AzureStackHCI/StackHCI/Cluster.tsp#L40) — `GET` (read)
    - [`listByCluster`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/azurestackhci/resource-manager/Microsoft.AzureStackHCI/StackHCI/Cluster.tsp#L155) — `GET` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/azurestackhci/resource-manager/Microsoft.AzureStackHCI/StackHCI/Cluster.tsp#L72) — `GET` (list)
    - [`listBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/azurestackhci/resource-manager/Microsoft.AzureStackHCI/StackHCI/Cluster.tsp#L80) — `GET` (list)
    - [`triggerLogCollection`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/azurestackhci/resource-manager/Microsoft.AzureStackHCI/StackHCI/Cluster.tsp#L137) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/azurestackhci/resource-manager/Microsoft.AzureStackHCI/StackHCI/Cluster.tsp#L54) — `PATCH` (update)
    - [`updateSecretsLocations`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/azurestackhci/resource-manager/Microsoft.AzureStackHCI/StackHCI/Cluster.tsp#L88) — `POST` (action)
    - [`uploadCertificate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/azurestackhci/resource-manager/Microsoft.AzureStackHCI/StackHCI/Cluster.tsp#L97) — `POST` (action)
