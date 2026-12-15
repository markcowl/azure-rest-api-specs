# arm-resource-action-attachment details

- Spec: `specification/containerservice/resource-manager/Microsoft.ContainerService/aks`
- Source commit: `7efda05c149aa3e70039cc4550335f58c321e763`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/arm-resource-action-attachment`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261214_action_attachment/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### ARAA-2D190E5FB95DF278

**Operation:** [`Microsoft.ContainerService.ManagedClusters.getAccessProfile`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/containerservice/resource-manager/Microsoft.ContainerService/aks/ManagedCluster.tsp#L368)  
**Location:** [`specification/containerservice/resource-manager/Microsoft.ContainerService/aks/ManagedCluster.tsp:368:3`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/containerservice/resource-manager/Microsoft.ContainerService/aks/ManagedCluster.tsp#L368)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/accessProfiles/{roleName}/listCredential`  
**Diagnostic (warning, ancestor-resource-action):** The action should be attached to the appropriate resource. The operation path contains the resource segment 'accessProfiles/{roleName}' beyond the instance path of resource 'ManagedCluster'. Correct the path, or attach the action operation to the appropriate resource, creating intermediate resources if necessary.  
**Correlation:** `matched`  
**Recommendation (reattach-resource-action):** The action should be attached to the appropriate resource, using the last child type/{name} segment `accessProfiles/{roleName}` in the operation path. If the route is correct, attach the action to that child resource and register intermediate resources if necessary; if the extra segments are accidental, correct the route instead. Preserve the intended wire contract. The suggested remediation has not been validated.

**Bicep parity:** Matches the Bicep [“Action attached to an ancestor resource (extra resource segments in the route)”](https://github.com/markcowl/azure-rest-api-specs/blob/ca201401d16ab59a0049b49d113d2b6930abe6e6/Report_20261208_arm-bicep-parity/poro-gaps.md#registered-ancestor) candidate.

- Candidate: BPC-A1E26907F5D7AE9D; Bicep issue [`Microsoft.ContainerService/managedClusters/accessProfiles`](https://github.com/markcowl/azure-rest-api-specs/blob/ca201401d16ab59a0049b49d113d2b6930abe6e6/Report_20261208_arm-bicep-parity/specs/containerservice__resource-manager__Microsoft.ContainerService__aks.md) — Bicep function `listCredential` on `Microsoft.ContainerService/managedClusters/accessProfiles`: the POST exists in TypeSpec but is an action on `Microsoft.ContainerService/managedClusters`.
- Bicep analysis: POST `Microsoft.ContainerService/managedClusters/{resourceName}/accessProfiles/{roleName}/listCredential` is an action on `ManagedCluster` (`Microsoft.ContainerService/managedClusters/{resourceName}`), but the action path has extra segments `/accessProfiles/{roleName}` that are not modeled as a resource.
- Owner agreement (`agrees`): The rule reports this operation, and its terminal segment `accessProfiles/{roleName}` names the same owner type as the Bicep issue (`Microsoft.ContainerService/managedClusters/accessProfiles`).
- [Source at Bicep specs commit `7008c2cc8b`](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/containerservice/resource-manager/Microsoft.ContainerService/aks/ManagedCluster.tsp#L360)

**Evidence:**

- The semantic operation resolves to `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/accessProfiles/{roleName}/listCredential`.
- The diagnostic names the referenced model `ManagedCluster`.
- 1 resolved resource record(s) contain the exact semantic operation.
- Current registered owner(s): `Microsoft.ContainerService/managedClusters` at `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}`.

**Correlated resource records and operations:**

- [`Microsoft.ContainerService/managedClusters`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/containerservice/resource-manager/Microsoft.ContainerService/aks/ManagedCluster.tsp#L237)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}`
  - Operations:
    - [`abortLatestOperation`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/containerservice/resource-manager/Microsoft.ContainerService/aks/ManagedCluster.tsp#L491) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/containerservice/resource-manager/Microsoft.ContainerService/aks/ManagedCluster.tsp#L283) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/containerservice/resource-manager/Microsoft.ContainerService/aks/ManagedCluster.tsp#L323) — `DELETE` (delete)
    - [`generate`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/containerservice/resource-manager/Microsoft.ContainerService/aks/UpgradeInsight.tsp#L613) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/containerservice/resource-manager/Microsoft.ContainerService/aks/ManagedCluster.tsp#L277) — `GET` (read)
    - [`getAccessProfile`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/containerservice/resource-manager/Microsoft.ContainerService/aks/ManagedCluster.tsp#L361) — `POST` (action)
    - [`getAvailableAgentPoolVersions`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/containerservice/resource-manager/Microsoft.ContainerService/aks/ManagedCluster.tsp#L605) — `GET` (action)
    - [`getCommandResult`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/containerservice/resource-manager/Microsoft.ContainerService/aks/ManagedCluster.tsp#L558) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/containerservice/resource-manager/Microsoft.ContainerService/aks/ManagedCluster.tsp#L355) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/containerservice/resource-manager/Microsoft.ContainerService/aks/ManagedCluster.tsp#L349) — `GET` (list)
    - [`listClusterAdminCredentials`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/containerservice/resource-manager/Microsoft.ContainerService/aks/ManagedCluster.tsp#L382) — `POST` (action)
    - [`listClusterMonitoringUserCredentials`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/containerservice/resource-manager/Microsoft.ContainerService/aks/ManagedCluster.tsp#L429) — `POST` (action)
    - [`listClusterUserCredentials`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/containerservice/resource-manager/Microsoft.ContainerService/aks/ManagedCluster.tsp#L402) — `POST` (action)
    - [`listOutboundNetworkDependenciesEndpoints`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/containerservice/resource-manager/Microsoft.ContainerService/aks/ManagedCluster.tsp#L577) — `GET` (action)
    - [`operationStatusResultGet`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/containerservice/resource-manager/Microsoft.ContainerService/aks/ManagedCluster.tsp#L658) — `GET` (action)
    - [`operationStatusResultList`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/containerservice/resource-manager/Microsoft.ContainerService/aks/ManagedCluster.tsp#L644) — `GET` (action)
    - [`post`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/containerservice/resource-manager/Microsoft.ContainerService/aks/ManagedCluster.tsp#L633) — `POST` (action)
    - [`privateLinkResourcesList`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/containerservice/resource-manager/Microsoft.ContainerService/aks/ManagedCluster.tsp#L619) — `GET` (action)
    - [`rebalanceLoadBalancers`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/containerservice/resource-manager/Microsoft.ContainerService/aks/ManagedCluster.tsp#L591) — `POST` (action)
    - [`resetAADProfile`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/containerservice/resource-manager/Microsoft.ContainerService/aks/ManagedCluster.tsp#L462) — `POST` (action)
    - [`resetServicePrincipalProfile`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/containerservice/resource-manager/Microsoft.ContainerService/aks/ManagedCluster.tsp#L449) — `POST` (action)
    - [`rotateClusterCertificates`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/containerservice/resource-manager/Microsoft.ContainerService/aks/ManagedCluster.tsp#L477) — `POST` (action)
    - [`rotateServiceAccountSigningKeys`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/containerservice/resource-manager/Microsoft.ContainerService/aks/ManagedCluster.tsp#L506) — `POST` (action)
    - [`runCommand`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/containerservice/resource-manager/Microsoft.ContainerService/aks/ManagedCluster.tsp#L547) — `POST` (action)
    - [`start`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/containerservice/resource-manager/Microsoft.ContainerService/aks/ManagedCluster.tsp#L533) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/containerservice/resource-manager/Microsoft.ContainerService/aks/ManagedCluster.tsp#L519) — `POST` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/containerservice/resource-manager/Microsoft.ContainerService/aks/ManagedCluster.tsp#L304) — `PATCH` (update)
