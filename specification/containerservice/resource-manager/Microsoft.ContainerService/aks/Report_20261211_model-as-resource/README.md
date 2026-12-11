# model-as-resource details

- Spec: `specification/containerservice/resource-manager/Microsoft.ContainerService/aks`
- Source commit: `9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/model-as-resource`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261211_model-as-resource/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### MAR-FCE36E5965EF05A4

**Operation:** [`Microsoft.ContainerService.ManagedClusters.privateLinkResourcesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/containerservice/resource-manager/Microsoft.ContainerService/aks/ManagedCluster.tsp#L626)  
**Location:** [`specification/containerservice/resource-manager/Microsoft.ContainerService/aks/ManagedCluster.tsp:626:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/containerservice/resource-manager/Microsoft.ContainerService/aks/ManagedCluster.tsp#L626)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/privateLinkResources`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/privateLinkResources`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.ContainerService/managedClusters`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/containerservice/resource-manager/Microsoft.ContainerService/aks/ManagedCluster.tsp#L237)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}`
  - Operations:
    - [`abortLatestOperation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/containerservice/resource-manager/Microsoft.ContainerService/aks/ManagedCluster.tsp#L491) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/containerservice/resource-manager/Microsoft.ContainerService/aks/ManagedCluster.tsp#L283) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/containerservice/resource-manager/Microsoft.ContainerService/aks/ManagedCluster.tsp#L323) — `DELETE` (delete)
    - [`generate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/containerservice/resource-manager/Microsoft.ContainerService/aks/UpgradeInsight.tsp#L613) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/containerservice/resource-manager/Microsoft.ContainerService/aks/ManagedCluster.tsp#L277) — `GET` (read)
    - [`getAccessProfile`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/containerservice/resource-manager/Microsoft.ContainerService/aks/ManagedCluster.tsp#L361) — `POST` (action)
    - [`getAvailableAgentPoolVersions`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/containerservice/resource-manager/Microsoft.ContainerService/aks/ManagedCluster.tsp#L605) — `GET` (action)
    - [`getCommandResult`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/containerservice/resource-manager/Microsoft.ContainerService/aks/ManagedCluster.tsp#L558) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/containerservice/resource-manager/Microsoft.ContainerService/aks/ManagedCluster.tsp#L355) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/containerservice/resource-manager/Microsoft.ContainerService/aks/ManagedCluster.tsp#L349) — `GET` (list)
    - [`listClusterAdminCredentials`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/containerservice/resource-manager/Microsoft.ContainerService/aks/ManagedCluster.tsp#L382) — `POST` (action)
    - [`listClusterMonitoringUserCredentials`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/containerservice/resource-manager/Microsoft.ContainerService/aks/ManagedCluster.tsp#L429) — `POST` (action)
    - [`listClusterUserCredentials`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/containerservice/resource-manager/Microsoft.ContainerService/aks/ManagedCluster.tsp#L402) — `POST` (action)
    - [`listOutboundNetworkDependenciesEndpoints`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/containerservice/resource-manager/Microsoft.ContainerService/aks/ManagedCluster.tsp#L577) — `GET` (action)
    - [`operationStatusResultGet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/containerservice/resource-manager/Microsoft.ContainerService/aks/ManagedCluster.tsp#L657) — `GET` (action)
    - [`operationStatusResultList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/containerservice/resource-manager/Microsoft.ContainerService/aks/ManagedCluster.tsp#L643) — `GET` (action)
    - [`post`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/containerservice/resource-manager/Microsoft.ContainerService/aks/ManagedCluster.tsp#L632) — `POST` (action)
    - [`privateLinkResourcesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/containerservice/resource-manager/Microsoft.ContainerService/aks/ManagedCluster.tsp#L618) — `GET` (action)
    - [`rebalanceLoadBalancers`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/containerservice/resource-manager/Microsoft.ContainerService/aks/ManagedCluster.tsp#L591) — `POST` (action)
    - [`resetAADProfile`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/containerservice/resource-manager/Microsoft.ContainerService/aks/ManagedCluster.tsp#L462) — `POST` (action)
    - [`resetServicePrincipalProfile`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/containerservice/resource-manager/Microsoft.ContainerService/aks/ManagedCluster.tsp#L449) — `POST` (action)
    - [`rotateClusterCertificates`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/containerservice/resource-manager/Microsoft.ContainerService/aks/ManagedCluster.tsp#L477) — `POST` (action)
    - [`rotateServiceAccountSigningKeys`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/containerservice/resource-manager/Microsoft.ContainerService/aks/ManagedCluster.tsp#L506) — `POST` (action)
    - [`runCommand`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/containerservice/resource-manager/Microsoft.ContainerService/aks/ManagedCluster.tsp#L547) — `POST` (action)
    - [`start`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/containerservice/resource-manager/Microsoft.ContainerService/aks/ManagedCluster.tsp#L533) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/containerservice/resource-manager/Microsoft.ContainerService/aks/ManagedCluster.tsp#L519) — `POST` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/containerservice/resource-manager/Microsoft.ContainerService/aks/ManagedCluster.tsp#L304) — `PATCH` (update)
