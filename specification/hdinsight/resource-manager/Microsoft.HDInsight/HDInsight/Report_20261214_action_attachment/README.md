# arm-resource-action-attachment details

- Spec: `specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight`
- Source commit: `7efda05c149aa3e70039cc4550335f58c321e763`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/arm-resource-action-attachment`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261214_action_attachment/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### ARAA-A52DE7DCB9608D55

**Operation:** [`Microsoft.HDInsight.Clusters.resize`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L108)  
**Location:** [`specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp:108:3`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L108)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/roles/{roleName}/resize`  
**Diagnostic (warning, ancestor-resource-action):** The action should be attached to the appropriate resource. The operation path contains the resource segment 'roles/{roleName}' beyond the instance path of resource 'Cluster'. Correct the path, or attach the action operation to the appropriate resource, creating intermediate resources if necessary.  
**Correlation:** `matched`  
**Recommendation (reattach-resource-action):** The action should be attached to the appropriate resource, using the last child type/{name} segment `roles/{roleName}` in the operation path. If the route is correct, attach the action to that child resource and register intermediate resources if necessary; if the extra segments are accidental, correct the route instead. Preserve the intended wire contract. The suggested remediation has not been validated.

**Bicep parity:** Matches the Bicep [“Action attached to an ancestor resource (extra resource segments in the route)”](https://github.com/markcowl/azure-rest-api-specs/blob/ca201401d16ab59a0049b49d113d2b6930abe6e6/Report_20261208_arm-bicep-parity/poro-gaps.md#registered-ancestor) candidate.

- Candidate: BPC-57E18760A19ED295; Bicep issue [`Microsoft.HDInsight/clusters/roles`](https://github.com/markcowl/azure-rest-api-specs/blob/ca201401d16ab59a0049b49d113d2b6930abe6e6/Report_20261208_arm-bicep-parity/specs/hdinsight__resource-manager__Microsoft.HDInsight__HDInsight.md) — Bicep function `resize` on `Microsoft.HDInsight/clusters/roles`: the POST exists in TypeSpec but is an action on `Microsoft.HDInsight/clusters`.
- Bicep analysis: POST `Microsoft.HDInsight/clusters/{clusterName}/roles/{roleName}/resize` is an action on `Cluster` (`Microsoft.HDInsight/clusters/{clusterName}`), but the action path has extra segments `/roles/{roleName}` that are not modeled as a resource.
- Owner agreement (`agrees`): The rule reports this operation, and its terminal segment `roles/{roleName}` names the same owner type as the Bicep issue (`Microsoft.HDInsight/clusters/roles`).
- [Source at Bicep specs commit `7008c2cc8b`](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L98)

**Evidence:**

- The semantic operation resolves to `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/roles/{roleName}/resize`.
- The diagnostic names the referenced model `Cluster`.
- 1 resolved resource record(s) contain the exact semantic operation.
- Current registered owner(s): `Microsoft.HDInsight/clusters` at `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}`.

**Correlated resource records and operations:**

- [`Microsoft.HDInsight/clusters`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}`
  - Operations:
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L47) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L75) — `DELETE` (delete)
    - [`disableAzureMonitor`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L237) — `DELETE` (action)
    - [`disableAzureMonitorAgent`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L281) — `DELETE` (action)
    - [`disableMonitoring`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L193) — `DELETE` (action)
    - [`enableAzureMonitor`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L207) — `PUT` (action)
    - [`enableAzureMonitorAgent`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L251) — `PUT` (action)
    - [`enableMonitoring`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L163) — `PUT` (action)
    - [`executeScriptActions`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L215) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L41) — `GET` (read)
    - [`getAzureMonitorAgentStatus`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L268) — `GET` (action)
    - [`getAzureMonitorStatus`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L224) — `GET` (action)
    - [`getGatewaySettings`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L160) — `POST` (action)
    - [`getMonitoringStatus`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L180) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L98) — `GET` (list)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L105) — `POST` (action)
    - [`listByCluster`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L408) — `GET` (action)
    - [`listByCluster`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L466) — `GET` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L89) — `GET` (list)
    - [`listHosts`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L506) — `POST` (action)
    - [`promote`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L481) — `POST` (action)
    - [`resize`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L104) — `POST` (action)
    - [`restartHosts`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L517) — `POST` (action)
    - [`rotateDiskEncryptionKey`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L147) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L64) — `PATCH` (update)
    - [`updateAutoScaleConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L125) — `POST` (action)
    - [`updateGatewaySettings`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L171) — `POST` (action)
    - [`updateIdentityCertificate`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L202) — `POST` (action)

### ARAA-5846EB236477BB35

**Operation:** [`Microsoft.HDInsight.Clusters.updateAutoScaleConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L130)  
**Location:** [`specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp:130:3`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L130)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/roles/{roleName}/autoscale`  
**Diagnostic (warning, ancestor-resource-action):** The action should be attached to the appropriate resource. The operation path contains the resource segment 'roles/{roleName}' beyond the instance path of resource 'Cluster'. Correct the path, or attach the action operation to the appropriate resource, creating intermediate resources if necessary.  
**Correlation:** `matched`  
**Recommendation (reattach-resource-action):** The action should be attached to the appropriate resource, using the last child type/{name} segment `roles/{roleName}` in the operation path. If the route is correct, attach the action to that child resource and register intermediate resources if necessary; if the extra segments are accidental, correct the route instead. Preserve the intended wire contract. The suggested remediation has not been validated.

**Bicep parity:** Matches the Bicep [“Action attached to an ancestor resource (extra resource segments in the route)”](https://github.com/markcowl/azure-rest-api-specs/blob/ca201401d16ab59a0049b49d113d2b6930abe6e6/Report_20261208_arm-bicep-parity/poro-gaps.md#registered-ancestor) candidate.

- Candidate: BPC-828120B80A1ABE89; Bicep issue [`Microsoft.HDInsight/clusters/roles`](https://github.com/markcowl/azure-rest-api-specs/blob/ca201401d16ab59a0049b49d113d2b6930abe6e6/Report_20261208_arm-bicep-parity/specs/hdinsight__resource-manager__Microsoft.HDInsight__HDInsight.md) — Bicep function `autoscale` on `Microsoft.HDInsight/clusters/roles`: the POST exists in TypeSpec but is an action on `Microsoft.HDInsight/clusters`.
- Bicep analysis: POST `Microsoft.HDInsight/clusters/{clusterName}/roles/{roleName}/autoscale` is an action on `Cluster` (`Microsoft.HDInsight/clusters/{clusterName}`), but the action path has extra segments `/roles/{roleName}` that are not modeled as a resource.
- Owner agreement (`agrees`): The rule reports this operation, and its terminal segment `roles/{roleName}` names the same owner type as the Bicep issue (`Microsoft.HDInsight/clusters/roles`).
- [Source at Bicep specs commit `7008c2cc8b`](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L118)

**Evidence:**

- The semantic operation resolves to `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/roles/{roleName}/autoscale`.
- The diagnostic names the referenced model `Cluster`.
- 1 resolved resource record(s) contain the exact semantic operation.
- Current registered owner(s): `Microsoft.HDInsight/clusters` at `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}`.

**Correlated resource records and operations:**

- [`Microsoft.HDInsight/clusters`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}`
  - Operations:
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L47) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L75) — `DELETE` (delete)
    - [`disableAzureMonitor`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L237) — `DELETE` (action)
    - [`disableAzureMonitorAgent`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L281) — `DELETE` (action)
    - [`disableMonitoring`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L193) — `DELETE` (action)
    - [`enableAzureMonitor`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L207) — `PUT` (action)
    - [`enableAzureMonitorAgent`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L251) — `PUT` (action)
    - [`enableMonitoring`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L163) — `PUT` (action)
    - [`executeScriptActions`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L215) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L41) — `GET` (read)
    - [`getAzureMonitorAgentStatus`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L268) — `GET` (action)
    - [`getAzureMonitorStatus`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L224) — `GET` (action)
    - [`getGatewaySettings`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L160) — `POST` (action)
    - [`getMonitoringStatus`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L180) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L98) — `GET` (list)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L105) — `POST` (action)
    - [`listByCluster`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L408) — `GET` (action)
    - [`listByCluster`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L466) — `GET` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L89) — `GET` (list)
    - [`listHosts`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L506) — `POST` (action)
    - [`promote`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L481) — `POST` (action)
    - [`resize`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L104) — `POST` (action)
    - [`restartHosts`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L517) — `POST` (action)
    - [`rotateDiskEncryptionKey`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L147) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L64) — `PATCH` (update)
    - [`updateAutoScaleConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L125) — `POST` (action)
    - [`updateGatewaySettings`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L171) — `POST` (action)
    - [`updateIdentityCertificate`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L202) — `POST` (action)
