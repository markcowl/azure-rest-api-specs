# no-resource-name-conflict details

- Spec: `specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight`
- Source commit: `8d01d9039a4cdac41a988fadce162e867e461248`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/no-resource-name-conflict`
- Operation correlation: `logical-name-and-path`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261230_no-resource-name-conflict-main/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Conflicts

### NRNC-B6889DC3902D

**Logical resource name:** `Application`  
**Diagnostic:** [`specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Application.tsp:86:3`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Application.tsp#L86)  
**Correlation:** `matched`  
**Recommendation (override-operation-resource-name):** Set the optional resource-name argument on the ARM resource decorator for `getAzureAsyncOperationStatus` to a distinct value such as `ApplicationResourceGroup`, and use the same value for every operation that belongs to this resolved resource. If the operations are currently declared independently, refactor them into one resource operation interface so the name is defined once.

**Evidence:**

- `getAzureAsyncOperationStatus` is a `GET` read operation at [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Application.tsp#L86).
- It is instantiated from `ArmResourceRead`.
- It is declared in interface `Applications` at [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Application.tsp#L42).
- The conflicting operation resolves to `Microsoft.HDInsight/clusters/applications/azureasyncoperations`.

**Conflicting resources and operations:**

- [`Microsoft.HDInsight/clusters/applications/azureasyncoperations`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Application.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/applications/{applicationName}/azureasyncoperations/{operationId}`
  - Operations:
    - [`getAzureAsyncOperationStatus`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Application.tsp#L86) — `GET` (read)
- [`Microsoft.HDInsight/clusters/applications`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Application.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/applications/{applicationName}`
  - Operations:
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Application.tsp#L50) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Application.tsp#L66) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Application.tsp#L44) — `GET` (read)
    - [`listByCluster`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Application.tsp#L80) — `GET` (list)

### NRNC-AC5F337D4404

**Logical resource name:** `Cluster`  
**Diagnostic:** [`specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp:186:3`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L186)  
**Correlation:** `matched`  
**Recommendation (override-operation-resource-name):** Set the optional resource-name argument on the ARM resource decorator for `getAzureAsyncOperationStatus` to a distinct value such as `ClusterResourceGroup`, and use the same value for every operation that belongs to this resolved resource. If the operations are currently declared independently, refactor them into one resource operation interface so the name is defined once. Separately remodel `enableMonitoring`, `disableMonitoring`, `enableAzureMonitor`, `disableAzureMonitor`, `enableAzureMonitorAgent`, `disableAzureMonitorAgent` as lifecycle operations because their verbs are not valid action verbs.

**Evidence:**

- `getAzureAsyncOperationStatus` is a `GET` read operation at [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L186).
- It is instantiated from `ArmResourceRead`.
- It is declared in interface `Clusters` at [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L40).
- The conflicting operation resolves to `Microsoft.HDInsight/clusters/azureasyncoperations`.
- Lifecycle-looking operations classified as actions use unsupported action verbs: `enableMonitoring` (`PUT`, [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L170)); `disableMonitoring` (`DELETE`, [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L200)); `enableAzureMonitor` (`PUT`, [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L214)); `disableAzureMonitor` (`DELETE`, [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L244)); `enableAzureMonitorAgent` (`PUT`, [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L258)); `disableAzureMonitorAgent` (`DELETE`, [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L288)).

**Conflicting resources and operations:**

- [`Microsoft.HDInsight/clusters/azureasyncoperations`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/azureasyncoperations/{operationId}`
  - Operations:
    - [`getAzureAsyncOperationStatus`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L186) — `GET` (read)
- [`Microsoft.HDInsight/clusters/configurations`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/configurations/{configurationName}`
  - Operations:
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L145) — `GET` (read)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L121) — `POST` (createOrUpdate)
- [`Microsoft.HDInsight/clusters/extensions/azureAsyncOperations`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/extensions/{extensionName}/azureAsyncOperations/{operationId}`
  - Operations:
    - [`getAzureAsyncOperationStatus`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L368) — `GET` (read)
- [`Microsoft.HDInsight/clusters/extensions`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/extensions/{extensionName}`
  - Operations:
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L302) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L345) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L325) — `GET` (read)
- [`Microsoft.HDInsight/clusters/scriptActions`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/scriptActions/{scriptName}`
  - Operations:
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L400) — `DELETE` (delete)
- [`Microsoft.HDInsight/clusters/scriptExecutionHistory`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/scriptExecutionHistory/{scriptExecutionId}`
  - Operations:
    - [`getExecutionDetail`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L454) — `GET` (read)
    - [`promote`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L493) — `POST` (action)
- [`Microsoft.HDInsight/clusters`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}`
  - Operations:
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L49) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L78) — `DELETE` (delete)
    - [`disableAzureMonitor`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L244) — `DELETE` (action)
    - [`disableAzureMonitorAgent`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L288) — `DELETE` (action)
    - [`disableMonitoring`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L200) — `DELETE` (action)
    - [`enableAzureMonitor`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L214) — `PUT` (action)
    - [`enableAzureMonitorAgent`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L258) — `PUT` (action)
    - [`enableMonitoring`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L170) — `PUT` (action)
    - [`executeScriptActions`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L219) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L43) — `GET` (read)
    - [`getAzureMonitorAgentStatus`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L275) — `GET` (action)
    - [`getAzureMonitorStatus`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L231) — `GET` (action)
    - [`getGatewaySettings`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L163) — `POST` (action)
    - [`getMonitoringStatus`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L187) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L101) — `GET` (list)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L109) — `POST` (action)
    - [`listByCluster`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L419) — `GET` (action)
    - [`listByCluster`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L478) — `GET` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L92) — `GET` (list)
    - [`listHosts`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L518) — `POST` (action)
    - [`promote`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L493) — `POST` (action)
    - [`resize`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L107) — `POST` (action)
    - [`restartHosts`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L529) — `POST` (action)
    - [`rotateDiskEncryptionKey`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L150) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L67) — `PATCH` (update)
    - [`updateAutoScaleConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L128) — `POST` (action)
    - [`updateGatewaySettings`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L174) — `POST` (action)
    - [`updateIdentityCertificate`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L206) — `POST` (action)

### NRNC-0BB96E485E8D

**Logical resource name:** `Cluster`  
**Diagnostic:** [`specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp:145:3`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L145)  
**Correlation:** `matched`  
**Recommendation (override-operation-resource-name):** Set the optional resource-name argument on the ARM resource decorator for `get` to a distinct value such as `ClusterResourceGroup`, and use the same value for every operation that belongs to this resolved resource. If the operations are currently declared independently, refactor them into one resource operation interface so the name is defined once. Separately remodel `enableMonitoring`, `disableMonitoring`, `enableAzureMonitor`, `disableAzureMonitor`, `enableAzureMonitorAgent`, `disableAzureMonitorAgent` as lifecycle operations because their verbs are not valid action verbs.

**Evidence:**

- `get` is a `GET` read operation at [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L145).
- It is instantiated from `ArmResourceRead`.
- It is declared in interface `Configurations` at [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L106).
- The conflicting operation resolves to `Microsoft.HDInsight/clusters/configurations`.
- Lifecycle-looking operations classified as actions use unsupported action verbs: `enableMonitoring` (`PUT`, [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L170)); `disableMonitoring` (`DELETE`, [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L200)); `enableAzureMonitor` (`PUT`, [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L214)); `disableAzureMonitor` (`DELETE`, [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L244)); `enableAzureMonitorAgent` (`PUT`, [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L258)); `disableAzureMonitorAgent` (`DELETE`, [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L288)).

**Conflicting resources and operations:**

- [`Microsoft.HDInsight/clusters/azureasyncoperations`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/azureasyncoperations/{operationId}`
  - Operations:
    - [`getAzureAsyncOperationStatus`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L186) — `GET` (read)
- [`Microsoft.HDInsight/clusters/configurations`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/configurations/{configurationName}`
  - Operations:
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L145) — `GET` (read)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L121) — `POST` (createOrUpdate)
- [`Microsoft.HDInsight/clusters/extensions/azureAsyncOperations`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/extensions/{extensionName}/azureAsyncOperations/{operationId}`
  - Operations:
    - [`getAzureAsyncOperationStatus`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L368) — `GET` (read)
- [`Microsoft.HDInsight/clusters/extensions`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/extensions/{extensionName}`
  - Operations:
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L302) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L345) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L325) — `GET` (read)
- [`Microsoft.HDInsight/clusters/scriptActions`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/scriptActions/{scriptName}`
  - Operations:
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L400) — `DELETE` (delete)
- [`Microsoft.HDInsight/clusters/scriptExecutionHistory`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/scriptExecutionHistory/{scriptExecutionId}`
  - Operations:
    - [`getExecutionDetail`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L454) — `GET` (read)
    - [`promote`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L493) — `POST` (action)
- [`Microsoft.HDInsight/clusters`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}`
  - Operations:
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L49) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L78) — `DELETE` (delete)
    - [`disableAzureMonitor`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L244) — `DELETE` (action)
    - [`disableAzureMonitorAgent`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L288) — `DELETE` (action)
    - [`disableMonitoring`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L200) — `DELETE` (action)
    - [`enableAzureMonitor`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L214) — `PUT` (action)
    - [`enableAzureMonitorAgent`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L258) — `PUT` (action)
    - [`enableMonitoring`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L170) — `PUT` (action)
    - [`executeScriptActions`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L219) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L43) — `GET` (read)
    - [`getAzureMonitorAgentStatus`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L275) — `GET` (action)
    - [`getAzureMonitorStatus`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L231) — `GET` (action)
    - [`getGatewaySettings`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L163) — `POST` (action)
    - [`getMonitoringStatus`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L187) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L101) — `GET` (list)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L109) — `POST` (action)
    - [`listByCluster`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L419) — `GET` (action)
    - [`listByCluster`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L478) — `GET` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L92) — `GET` (list)
    - [`listHosts`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L518) — `POST` (action)
    - [`promote`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L493) — `POST` (action)
    - [`resize`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L107) — `POST` (action)
    - [`restartHosts`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L529) — `POST` (action)
    - [`rotateDiskEncryptionKey`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L150) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L67) — `PATCH` (update)
    - [`updateAutoScaleConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L128) — `POST` (action)
    - [`updateGatewaySettings`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L174) — `POST` (action)
    - [`updateIdentityCertificate`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L206) — `POST` (action)

### NRNC-90D480201314

**Logical resource name:** `Cluster`  
**Diagnostic:** [`specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp:325:3`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L325)  
**Correlation:** `matched`  
**Recommendation (override-operation-resource-name):** Set the optional resource-name argument on the ARM resource decorator for `get` to a distinct value such as `ClusterResourceGroup`, and use the same value for every operation that belongs to this resolved resource. If the operations are currently declared independently, refactor them into one resource operation interface so the name is defined once. Separately remodel `enableMonitoring`, `disableMonitoring`, `enableAzureMonitor`, `disableAzureMonitor`, `enableAzureMonitorAgent`, `disableAzureMonitorAgent` as lifecycle operations because their verbs are not valid action verbs.

**Evidence:**

- `get` is a `GET` read operation at [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L325).
- It is instantiated from `ArmResourceRead`.
- It is declared in interface `Extensions` at [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L167).
- The conflicting operation resolves to `Microsoft.HDInsight/clusters/extensions`.
- Lifecycle-looking operations classified as actions use unsupported action verbs: `enableMonitoring` (`PUT`, [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L170)); `disableMonitoring` (`DELETE`, [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L200)); `enableAzureMonitor` (`PUT`, [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L214)); `disableAzureMonitor` (`DELETE`, [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L244)); `enableAzureMonitorAgent` (`PUT`, [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L258)); `disableAzureMonitorAgent` (`DELETE`, [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L288)).

**Conflicting resources and operations:**

- [`Microsoft.HDInsight/clusters/azureasyncoperations`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/azureasyncoperations/{operationId}`
  - Operations:
    - [`getAzureAsyncOperationStatus`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L186) — `GET` (read)
- [`Microsoft.HDInsight/clusters/configurations`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/configurations/{configurationName}`
  - Operations:
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L145) — `GET` (read)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L121) — `POST` (createOrUpdate)
- [`Microsoft.HDInsight/clusters/extensions/azureAsyncOperations`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/extensions/{extensionName}/azureAsyncOperations/{operationId}`
  - Operations:
    - [`getAzureAsyncOperationStatus`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L368) — `GET` (read)
- [`Microsoft.HDInsight/clusters/extensions`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/extensions/{extensionName}`
  - Operations:
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L302) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L345) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L325) — `GET` (read)
- [`Microsoft.HDInsight/clusters/scriptActions`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/scriptActions/{scriptName}`
  - Operations:
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L400) — `DELETE` (delete)
- [`Microsoft.HDInsight/clusters/scriptExecutionHistory`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/scriptExecutionHistory/{scriptExecutionId}`
  - Operations:
    - [`getExecutionDetail`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L454) — `GET` (read)
    - [`promote`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L493) — `POST` (action)
- [`Microsoft.HDInsight/clusters`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}`
  - Operations:
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L49) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L78) — `DELETE` (delete)
    - [`disableAzureMonitor`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L244) — `DELETE` (action)
    - [`disableAzureMonitorAgent`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L288) — `DELETE` (action)
    - [`disableMonitoring`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L200) — `DELETE` (action)
    - [`enableAzureMonitor`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L214) — `PUT` (action)
    - [`enableAzureMonitorAgent`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L258) — `PUT` (action)
    - [`enableMonitoring`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L170) — `PUT` (action)
    - [`executeScriptActions`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L219) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L43) — `GET` (read)
    - [`getAzureMonitorAgentStatus`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L275) — `GET` (action)
    - [`getAzureMonitorStatus`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L231) — `GET` (action)
    - [`getGatewaySettings`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L163) — `POST` (action)
    - [`getMonitoringStatus`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L187) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L101) — `GET` (list)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L109) — `POST` (action)
    - [`listByCluster`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L419) — `GET` (action)
    - [`listByCluster`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L478) — `GET` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L92) — `GET` (list)
    - [`listHosts`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L518) — `POST` (action)
    - [`promote`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L493) — `POST` (action)
    - [`resize`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L107) — `POST` (action)
    - [`restartHosts`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L529) — `POST` (action)
    - [`rotateDiskEncryptionKey`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L150) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L67) — `PATCH` (update)
    - [`updateAutoScaleConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L128) — `POST` (action)
    - [`updateGatewaySettings`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L174) — `POST` (action)
    - [`updateIdentityCertificate`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L206) — `POST` (action)

### NRNC-CFB0D67FDBF0

**Logical resource name:** `Cluster`  
**Diagnostic:** [`specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp:368:3`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L368)  
**Correlation:** `matched`  
**Recommendation (override-operation-resource-name):** Set the optional resource-name argument on the ARM resource decorator for `getAzureAsyncOperationStatus` to a distinct value such as `ClusterResourceGroup`, and use the same value for every operation that belongs to this resolved resource. If the operations are currently declared independently, refactor them into one resource operation interface so the name is defined once. Separately remodel `enableMonitoring`, `disableMonitoring`, `enableAzureMonitor`, `disableAzureMonitor`, `enableAzureMonitorAgent`, `disableAzureMonitorAgent` as lifecycle operations because their verbs are not valid action verbs.

**Evidence:**

- `getAzureAsyncOperationStatus` is a `GET` read operation at [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L368).
- It is instantiated from `ArmResourceRead`.
- It is declared in interface `Extensions` at [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L167).
- The conflicting operation resolves to `Microsoft.HDInsight/clusters/extensions/azureAsyncOperations`.
- Lifecycle-looking operations classified as actions use unsupported action verbs: `enableMonitoring` (`PUT`, [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L170)); `disableMonitoring` (`DELETE`, [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L200)); `enableAzureMonitor` (`PUT`, [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L214)); `disableAzureMonitor` (`DELETE`, [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L244)); `enableAzureMonitorAgent` (`PUT`, [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L258)); `disableAzureMonitorAgent` (`DELETE`, [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L288)).

**Conflicting resources and operations:**

- [`Microsoft.HDInsight/clusters/azureasyncoperations`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/azureasyncoperations/{operationId}`
  - Operations:
    - [`getAzureAsyncOperationStatus`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L186) — `GET` (read)
- [`Microsoft.HDInsight/clusters/configurations`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/configurations/{configurationName}`
  - Operations:
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L145) — `GET` (read)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L121) — `POST` (createOrUpdate)
- [`Microsoft.HDInsight/clusters/extensions/azureAsyncOperations`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/extensions/{extensionName}/azureAsyncOperations/{operationId}`
  - Operations:
    - [`getAzureAsyncOperationStatus`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L368) — `GET` (read)
- [`Microsoft.HDInsight/clusters/extensions`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/extensions/{extensionName}`
  - Operations:
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L302) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L345) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L325) — `GET` (read)
- [`Microsoft.HDInsight/clusters/scriptActions`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/scriptActions/{scriptName}`
  - Operations:
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L400) — `DELETE` (delete)
- [`Microsoft.HDInsight/clusters/scriptExecutionHistory`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/scriptExecutionHistory/{scriptExecutionId}`
  - Operations:
    - [`getExecutionDetail`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L454) — `GET` (read)
    - [`promote`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L493) — `POST` (action)
- [`Microsoft.HDInsight/clusters`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}`
  - Operations:
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L49) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L78) — `DELETE` (delete)
    - [`disableAzureMonitor`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L244) — `DELETE` (action)
    - [`disableAzureMonitorAgent`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L288) — `DELETE` (action)
    - [`disableMonitoring`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L200) — `DELETE` (action)
    - [`enableAzureMonitor`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L214) — `PUT` (action)
    - [`enableAzureMonitorAgent`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L258) — `PUT` (action)
    - [`enableMonitoring`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L170) — `PUT` (action)
    - [`executeScriptActions`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L219) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L43) — `GET` (read)
    - [`getAzureMonitorAgentStatus`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L275) — `GET` (action)
    - [`getAzureMonitorStatus`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L231) — `GET` (action)
    - [`getGatewaySettings`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L163) — `POST` (action)
    - [`getMonitoringStatus`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L187) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L101) — `GET` (list)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L109) — `POST` (action)
    - [`listByCluster`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L419) — `GET` (action)
    - [`listByCluster`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L478) — `GET` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L92) — `GET` (list)
    - [`listHosts`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L518) — `POST` (action)
    - [`promote`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L493) — `POST` (action)
    - [`resize`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L107) — `POST` (action)
    - [`restartHosts`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L529) — `POST` (action)
    - [`rotateDiskEncryptionKey`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L150) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L67) — `PATCH` (update)
    - [`updateAutoScaleConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L128) — `POST` (action)
    - [`updateGatewaySettings`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L174) — `POST` (action)
    - [`updateIdentityCertificate`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L206) — `POST` (action)

### NRNC-6B7E3A3EE1D4

**Logical resource name:** `Cluster`  
**Diagnostic:** [`specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp:454:3`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L454)  
**Correlation:** `matched`  
**Recommendation (override-operation-resource-name):** Set the optional resource-name argument on the ARM resource decorator for `getExecutionDetail` to a distinct value such as `ClusterResourceGroup`, and use the same value for every operation that belongs to this resolved resource. If the operations are currently declared independently, refactor them into one resource operation interface so the name is defined once. Separately remodel `enableMonitoring`, `disableMonitoring`, `enableAzureMonitor`, `disableAzureMonitor`, `enableAzureMonitorAgent`, `disableAzureMonitorAgent` as lifecycle operations because their verbs are not valid action verbs.

**Evidence:**

- `getExecutionDetail` is a `GET` read operation at [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L454).
- It is instantiated from `ArmResourceRead`.
- It is declared in interface `ScriptActions` at [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L397).
- The conflicting operation resolves to `Microsoft.HDInsight/clusters/scriptExecutionHistory`.
- Lifecycle-looking operations classified as actions use unsupported action verbs: `enableMonitoring` (`PUT`, [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L170)); `disableMonitoring` (`DELETE`, [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L200)); `enableAzureMonitor` (`PUT`, [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L214)); `disableAzureMonitor` (`DELETE`, [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L244)); `enableAzureMonitorAgent` (`PUT`, [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L258)); `disableAzureMonitorAgent` (`DELETE`, [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L288)).

**Conflicting resources and operations:**

- [`Microsoft.HDInsight/clusters/azureasyncoperations`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/azureasyncoperations/{operationId}`
  - Operations:
    - [`getAzureAsyncOperationStatus`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L186) — `GET` (read)
- [`Microsoft.HDInsight/clusters/configurations`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/configurations/{configurationName}`
  - Operations:
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L145) — `GET` (read)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L121) — `POST` (createOrUpdate)
- [`Microsoft.HDInsight/clusters/extensions/azureAsyncOperations`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/extensions/{extensionName}/azureAsyncOperations/{operationId}`
  - Operations:
    - [`getAzureAsyncOperationStatus`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L368) — `GET` (read)
- [`Microsoft.HDInsight/clusters/extensions`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/extensions/{extensionName}`
  - Operations:
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L302) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L345) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L325) — `GET` (read)
- [`Microsoft.HDInsight/clusters/scriptActions`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/scriptActions/{scriptName}`
  - Operations:
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L400) — `DELETE` (delete)
- [`Microsoft.HDInsight/clusters/scriptExecutionHistory`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/scriptExecutionHistory/{scriptExecutionId}`
  - Operations:
    - [`getExecutionDetail`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L454) — `GET` (read)
    - [`promote`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L493) — `POST` (action)
- [`Microsoft.HDInsight/clusters`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}`
  - Operations:
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L49) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L78) — `DELETE` (delete)
    - [`disableAzureMonitor`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L244) — `DELETE` (action)
    - [`disableAzureMonitorAgent`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L288) — `DELETE` (action)
    - [`disableMonitoring`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L200) — `DELETE` (action)
    - [`enableAzureMonitor`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L214) — `PUT` (action)
    - [`enableAzureMonitorAgent`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L258) — `PUT` (action)
    - [`enableMonitoring`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L170) — `PUT` (action)
    - [`executeScriptActions`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L219) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L43) — `GET` (read)
    - [`getAzureMonitorAgentStatus`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L275) — `GET` (action)
    - [`getAzureMonitorStatus`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L231) — `GET` (action)
    - [`getGatewaySettings`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L163) — `POST` (action)
    - [`getMonitoringStatus`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L187) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L101) — `GET` (list)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L109) — `POST` (action)
    - [`listByCluster`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L419) — `GET` (action)
    - [`listByCluster`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L478) — `GET` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L92) — `GET` (list)
    - [`listHosts`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L518) — `POST` (action)
    - [`promote`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L493) — `POST` (action)
    - [`resize`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L107) — `POST` (action)
    - [`restartHosts`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L529) — `POST` (action)
    - [`rotateDiskEncryptionKey`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L150) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L67) — `PATCH` (update)
    - [`updateAutoScaleConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L128) — `POST` (action)
    - [`updateGatewaySettings`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L174) — `POST` (action)
    - [`updateIdentityCertificate`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L206) — `POST` (action)
