# no-resource-name-conflict details

- Spec: `specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight`
- Source commit: `965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261124_no-resource-name-conflict/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Conflicts

### NRNC-94326274402D

**Logical resource name:** `Application`  
**Diagnostic:** [`specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Application.tsp:81:3`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Application.tsp#L81)  
**Correlation:** `matched`  
**Recommendation (override-operation-resource-name):** Set the optional resource-name argument on the ARM resource decorator for `getAzureAsyncOperationStatus` to a distinct value such as `ApplicationResourceGroup`, and use the same value for every operation that belongs to this resolved resource. If the operations are currently declared independently, refactor them into one resource operation interface so the name is defined once.

**Evidence:**

- `getAzureAsyncOperationStatus` is a `GET` read operation at [source](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Application.tsp#L81).
- It is instantiated from `ArmResourceRead`.
- It is declared in interface `Applications` at [source](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Application.tsp#L41).
- The conflicting operation resolves to `Microsoft.HDInsight/clusters/applications/azureasyncoperations`.

**Conflicting resources and operations:**

- [`Microsoft.HDInsight/clusters/applications/azureasyncoperations`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Application.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/applications/{applicationName}/azureasyncoperations/{operationId}`
  - Operations:
    - [`getAzureAsyncOperationStatus`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Application.tsp#L81) — `GET` (read)
- [`Microsoft.HDInsight/clusters/applications`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Application.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/applications/{applicationName}`
  - Operations:
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Application.tsp#L48) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Application.tsp#L63) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Application.tsp#L43) — `GET` (read)
    - [`listByCluster`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Application.tsp#L76) — `GET` (list)

### NRNC-35B285B4A6E1

**Logical resource name:** `Cluster`  
**Diagnostic:** [`specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp:172:3`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L172)  
**Correlation:** `matched`  
**Recommendation (override-operation-resource-name):** Set the optional resource-name argument on the ARM resource decorator for `getAzureAsyncOperationStatus` to a distinct value such as `ClusterResourceGroup`, and use the same value for every operation that belongs to this resolved resource. If the operations are currently declared independently, refactor them into one resource operation interface so the name is defined once. Separately remodel `enableMonitoring`, `disableMonitoring`, `enableAzureMonitor`, `disableAzureMonitor`, `enableAzureMonitorAgent`, `disableAzureMonitorAgent` as lifecycle operations because their verbs are not valid action verbs.

**Evidence:**

- `getAzureAsyncOperationStatus` is a `GET` read operation at [source](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L172).
- It is instantiated from `ArmResourceRead`.
- It is declared in interface `Clusters` at [source](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L39).
- The conflicting operation resolves to `Microsoft.HDInsight/clusters/azureasyncoperations`.
- Lifecycle-looking operations classified as actions use unsupported action verbs: `enableMonitoring` (`PUT`, [source](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L154)); `disableMonitoring` (`DELETE`, [source](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L181)); `enableAzureMonitor` (`PUT`, [source](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L194)); `disableAzureMonitor` (`DELETE`, [source](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L221)); `enableAzureMonitorAgent` (`PUT`, [source](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L234)); `disableAzureMonitorAgent` (`DELETE`, [source](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L261)).

**Conflicting resources and operations:**

- [`Microsoft.HDInsight/clusters/azureasyncoperations`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/azureasyncoperations/{operationId}`
  - Operations:
    - [`getAzureAsyncOperationStatus`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L172) — `GET` (read)
- [`Microsoft.HDInsight/clusters/configurations`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/configurations/{configurationName}`
  - Operations:
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L133) — `GET` (read)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L110) — `POST` (createOrUpdate)
- [`Microsoft.HDInsight/clusters/extensions/azureAsyncOperations`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/extensions/{extensionName}/azureAsyncOperations/{operationId}`
  - Operations:
    - [`getAzureAsyncOperationStatus`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L335) — `GET` (read)
- [`Microsoft.HDInsight/clusters/extensions`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/extensions/{extensionName}`
  - Operations:
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L274) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L313) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L295) — `GET` (read)
- [`Microsoft.HDInsight/clusters/scriptExecutionHistory`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/scriptExecutionHistory/{scriptExecutionId}`
  - Operations:
    - [`getExecutionDetail`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L415) — `GET` (read)
    - [`promote`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L451) — `POST` (action)
- [`Microsoft.HDInsight/clusters`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}`
  - Operations:
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L46) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L72) — `DELETE` (delete)
    - [`disableAzureMonitor`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L221) — `DELETE` (action)
    - [`disableAzureMonitorAgent`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L261) — `DELETE` (action)
    - [`disableMonitoring`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L181) — `DELETE` (action)
    - [`enableAzureMonitor`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L194) — `PUT` (action)
    - [`enableAzureMonitorAgent`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L234) — `PUT` (action)
    - [`enableMonitoring`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L154) — `PUT` (action)
    - [`executeScriptActions`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L202) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L41) — `GET` (read)
    - [`getAzureMonitorAgentStatus`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L249) — `GET` (action)
    - [`getAzureMonitorStatus`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L209) — `GET` (action)
    - [`getGatewaySettings`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L151) — `POST` (action)
    - [`getMonitoringStatus`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L169) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L93) — `GET` (list)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L99) — `POST` (action)
    - [`listByCluster`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L382) — `GET` (action)
    - [`listByCluster`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L437) — `GET` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L85) — `GET` (list)
    - [`listHosts`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L474) — `POST` (action)
    - [`promote`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L451) — `POST` (action)
    - [`resize`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L98) — `POST` (action)
    - [`restartHosts`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L484) — `POST` (action)
    - [`rotateDiskEncryptionKey`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L139) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L62) — `PATCH` (update)
    - [`updateAutoScaleConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L118) — `POST` (action)
    - [`updateGatewaySettings`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L161) — `POST` (action)
    - [`updateIdentityCertificate`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L190) — `POST` (action)

### NRNC-C160C51116EA

**Logical resource name:** `Cluster`  
**Diagnostic:** [`specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp:133:3`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L133)  
**Correlation:** `matched`  
**Recommendation (override-operation-resource-name):** Set the optional resource-name argument on the ARM resource decorator for `get` to a distinct value such as `ClusterResourceGroup`, and use the same value for every operation that belongs to this resolved resource. If the operations are currently declared independently, refactor them into one resource operation interface so the name is defined once. Separately remodel `enableMonitoring`, `disableMonitoring`, `enableAzureMonitor`, `disableAzureMonitor`, `enableAzureMonitorAgent`, `disableAzureMonitorAgent` as lifecycle operations because their verbs are not valid action verbs.

**Evidence:**

- `get` is a `GET` read operation at [source](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L133).
- It is instantiated from `ArmResourceRead`.
- It is declared in interface `Configurations` at [source](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L97).
- The conflicting operation resolves to `Microsoft.HDInsight/clusters/configurations`.
- Lifecycle-looking operations classified as actions use unsupported action verbs: `enableMonitoring` (`PUT`, [source](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L154)); `disableMonitoring` (`DELETE`, [source](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L181)); `enableAzureMonitor` (`PUT`, [source](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L194)); `disableAzureMonitor` (`DELETE`, [source](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L221)); `enableAzureMonitorAgent` (`PUT`, [source](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L234)); `disableAzureMonitorAgent` (`DELETE`, [source](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L261)).

**Conflicting resources and operations:**

- [`Microsoft.HDInsight/clusters/azureasyncoperations`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/azureasyncoperations/{operationId}`
  - Operations:
    - [`getAzureAsyncOperationStatus`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L172) — `GET` (read)
- [`Microsoft.HDInsight/clusters/configurations`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/configurations/{configurationName}`
  - Operations:
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L133) — `GET` (read)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L110) — `POST` (createOrUpdate)
- [`Microsoft.HDInsight/clusters/extensions/azureAsyncOperations`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/extensions/{extensionName}/azureAsyncOperations/{operationId}`
  - Operations:
    - [`getAzureAsyncOperationStatus`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L335) — `GET` (read)
- [`Microsoft.HDInsight/clusters/extensions`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/extensions/{extensionName}`
  - Operations:
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L274) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L313) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L295) — `GET` (read)
- [`Microsoft.HDInsight/clusters/scriptExecutionHistory`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/scriptExecutionHistory/{scriptExecutionId}`
  - Operations:
    - [`getExecutionDetail`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L415) — `GET` (read)
    - [`promote`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L451) — `POST` (action)
- [`Microsoft.HDInsight/clusters`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}`
  - Operations:
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L46) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L72) — `DELETE` (delete)
    - [`disableAzureMonitor`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L221) — `DELETE` (action)
    - [`disableAzureMonitorAgent`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L261) — `DELETE` (action)
    - [`disableMonitoring`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L181) — `DELETE` (action)
    - [`enableAzureMonitor`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L194) — `PUT` (action)
    - [`enableAzureMonitorAgent`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L234) — `PUT` (action)
    - [`enableMonitoring`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L154) — `PUT` (action)
    - [`executeScriptActions`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L202) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L41) — `GET` (read)
    - [`getAzureMonitorAgentStatus`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L249) — `GET` (action)
    - [`getAzureMonitorStatus`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L209) — `GET` (action)
    - [`getGatewaySettings`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L151) — `POST` (action)
    - [`getMonitoringStatus`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L169) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L93) — `GET` (list)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L99) — `POST` (action)
    - [`listByCluster`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L382) — `GET` (action)
    - [`listByCluster`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L437) — `GET` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L85) — `GET` (list)
    - [`listHosts`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L474) — `POST` (action)
    - [`promote`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L451) — `POST` (action)
    - [`resize`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L98) — `POST` (action)
    - [`restartHosts`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L484) — `POST` (action)
    - [`rotateDiskEncryptionKey`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L139) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L62) — `PATCH` (update)
    - [`updateAutoScaleConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L118) — `POST` (action)
    - [`updateGatewaySettings`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L161) — `POST` (action)
    - [`updateIdentityCertificate`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L190) — `POST` (action)

### NRNC-FD986A51A151

**Logical resource name:** `Cluster`  
**Diagnostic:** [`specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp:295:3`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L295)  
**Correlation:** `matched`  
**Recommendation (override-operation-resource-name):** Set the optional resource-name argument on the ARM resource decorator for `get` to a distinct value such as `ClusterResourceGroup`, and use the same value for every operation that belongs to this resolved resource. If the operations are currently declared independently, refactor them into one resource operation interface so the name is defined once. Separately remodel `enableMonitoring`, `disableMonitoring`, `enableAzureMonitor`, `disableAzureMonitor`, `enableAzureMonitorAgent`, `disableAzureMonitorAgent` as lifecycle operations because their verbs are not valid action verbs.

**Evidence:**

- `get` is a `GET` read operation at [source](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L295).
- It is instantiated from `ArmResourceRead`.
- It is declared in interface `Extensions` at [source](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L152).
- The conflicting operation resolves to `Microsoft.HDInsight/clusters/extensions`.
- Lifecycle-looking operations classified as actions use unsupported action verbs: `enableMonitoring` (`PUT`, [source](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L154)); `disableMonitoring` (`DELETE`, [source](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L181)); `enableAzureMonitor` (`PUT`, [source](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L194)); `disableAzureMonitor` (`DELETE`, [source](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L221)); `enableAzureMonitorAgent` (`PUT`, [source](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L234)); `disableAzureMonitorAgent` (`DELETE`, [source](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L261)).

**Conflicting resources and operations:**

- [`Microsoft.HDInsight/clusters/azureasyncoperations`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/azureasyncoperations/{operationId}`
  - Operations:
    - [`getAzureAsyncOperationStatus`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L172) — `GET` (read)
- [`Microsoft.HDInsight/clusters/configurations`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/configurations/{configurationName}`
  - Operations:
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L133) — `GET` (read)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L110) — `POST` (createOrUpdate)
- [`Microsoft.HDInsight/clusters/extensions/azureAsyncOperations`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/extensions/{extensionName}/azureAsyncOperations/{operationId}`
  - Operations:
    - [`getAzureAsyncOperationStatus`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L335) — `GET` (read)
- [`Microsoft.HDInsight/clusters/extensions`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/extensions/{extensionName}`
  - Operations:
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L274) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L313) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L295) — `GET` (read)
- [`Microsoft.HDInsight/clusters/scriptExecutionHistory`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/scriptExecutionHistory/{scriptExecutionId}`
  - Operations:
    - [`getExecutionDetail`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L415) — `GET` (read)
    - [`promote`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L451) — `POST` (action)
- [`Microsoft.HDInsight/clusters`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}`
  - Operations:
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L46) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L72) — `DELETE` (delete)
    - [`disableAzureMonitor`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L221) — `DELETE` (action)
    - [`disableAzureMonitorAgent`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L261) — `DELETE` (action)
    - [`disableMonitoring`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L181) — `DELETE` (action)
    - [`enableAzureMonitor`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L194) — `PUT` (action)
    - [`enableAzureMonitorAgent`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L234) — `PUT` (action)
    - [`enableMonitoring`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L154) — `PUT` (action)
    - [`executeScriptActions`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L202) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L41) — `GET` (read)
    - [`getAzureMonitorAgentStatus`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L249) — `GET` (action)
    - [`getAzureMonitorStatus`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L209) — `GET` (action)
    - [`getGatewaySettings`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L151) — `POST` (action)
    - [`getMonitoringStatus`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L169) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L93) — `GET` (list)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L99) — `POST` (action)
    - [`listByCluster`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L382) — `GET` (action)
    - [`listByCluster`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L437) — `GET` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L85) — `GET` (list)
    - [`listHosts`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L474) — `POST` (action)
    - [`promote`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L451) — `POST` (action)
    - [`resize`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L98) — `POST` (action)
    - [`restartHosts`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L484) — `POST` (action)
    - [`rotateDiskEncryptionKey`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L139) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L62) — `PATCH` (update)
    - [`updateAutoScaleConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L118) — `POST` (action)
    - [`updateGatewaySettings`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L161) — `POST` (action)
    - [`updateIdentityCertificate`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L190) — `POST` (action)

### NRNC-0A00CBBECCA1

**Logical resource name:** `Cluster`  
**Diagnostic:** [`specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp:335:3`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L335)  
**Correlation:** `matched`  
**Recommendation (override-operation-resource-name):** Set the optional resource-name argument on the ARM resource decorator for `getAzureAsyncOperationStatus` to a distinct value such as `ClusterResourceGroup`, and use the same value for every operation that belongs to this resolved resource. If the operations are currently declared independently, refactor them into one resource operation interface so the name is defined once. Separately remodel `enableMonitoring`, `disableMonitoring`, `enableAzureMonitor`, `disableAzureMonitor`, `enableAzureMonitorAgent`, `disableAzureMonitorAgent` as lifecycle operations because their verbs are not valid action verbs.

**Evidence:**

- `getAzureAsyncOperationStatus` is a `GET` read operation at [source](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L335).
- It is instantiated from `ArmResourceRead`.
- It is declared in interface `Extensions` at [source](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L152).
- The conflicting operation resolves to `Microsoft.HDInsight/clusters/extensions/azureAsyncOperations`.
- Lifecycle-looking operations classified as actions use unsupported action verbs: `enableMonitoring` (`PUT`, [source](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L154)); `disableMonitoring` (`DELETE`, [source](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L181)); `enableAzureMonitor` (`PUT`, [source](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L194)); `disableAzureMonitor` (`DELETE`, [source](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L221)); `enableAzureMonitorAgent` (`PUT`, [source](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L234)); `disableAzureMonitorAgent` (`DELETE`, [source](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L261)).

**Conflicting resources and operations:**

- [`Microsoft.HDInsight/clusters/azureasyncoperations`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/azureasyncoperations/{operationId}`
  - Operations:
    - [`getAzureAsyncOperationStatus`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L172) — `GET` (read)
- [`Microsoft.HDInsight/clusters/configurations`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/configurations/{configurationName}`
  - Operations:
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L133) — `GET` (read)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L110) — `POST` (createOrUpdate)
- [`Microsoft.HDInsight/clusters/extensions/azureAsyncOperations`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/extensions/{extensionName}/azureAsyncOperations/{operationId}`
  - Operations:
    - [`getAzureAsyncOperationStatus`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L335) — `GET` (read)
- [`Microsoft.HDInsight/clusters/extensions`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/extensions/{extensionName}`
  - Operations:
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L274) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L313) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L295) — `GET` (read)
- [`Microsoft.HDInsight/clusters/scriptExecutionHistory`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/scriptExecutionHistory/{scriptExecutionId}`
  - Operations:
    - [`getExecutionDetail`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L415) — `GET` (read)
    - [`promote`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L451) — `POST` (action)
- [`Microsoft.HDInsight/clusters`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}`
  - Operations:
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L46) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L72) — `DELETE` (delete)
    - [`disableAzureMonitor`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L221) — `DELETE` (action)
    - [`disableAzureMonitorAgent`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L261) — `DELETE` (action)
    - [`disableMonitoring`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L181) — `DELETE` (action)
    - [`enableAzureMonitor`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L194) — `PUT` (action)
    - [`enableAzureMonitorAgent`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L234) — `PUT` (action)
    - [`enableMonitoring`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L154) — `PUT` (action)
    - [`executeScriptActions`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L202) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L41) — `GET` (read)
    - [`getAzureMonitorAgentStatus`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L249) — `GET` (action)
    - [`getAzureMonitorStatus`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L209) — `GET` (action)
    - [`getGatewaySettings`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L151) — `POST` (action)
    - [`getMonitoringStatus`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L169) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L93) — `GET` (list)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L99) — `POST` (action)
    - [`listByCluster`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L382) — `GET` (action)
    - [`listByCluster`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L437) — `GET` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L85) — `GET` (list)
    - [`listHosts`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L474) — `POST` (action)
    - [`promote`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L451) — `POST` (action)
    - [`resize`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L98) — `POST` (action)
    - [`restartHosts`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L484) — `POST` (action)
    - [`rotateDiskEncryptionKey`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L139) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L62) — `PATCH` (update)
    - [`updateAutoScaleConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L118) — `POST` (action)
    - [`updateGatewaySettings`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L161) — `POST` (action)
    - [`updateIdentityCertificate`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L190) — `POST` (action)

### NRNC-C16B02268D6A

**Logical resource name:** `Cluster`  
**Diagnostic:** [`specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp:415:3`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L415)  
**Correlation:** `matched`  
**Recommendation (override-operation-resource-name):** Set the optional resource-name argument on the ARM resource decorator for `getExecutionDetail` to a distinct value such as `ClusterResourceGroup`, and use the same value for every operation that belongs to this resolved resource. If the operations are currently declared independently, refactor them into one resource operation interface so the name is defined once. Separately remodel `enableMonitoring`, `disableMonitoring`, `enableAzureMonitor`, `disableAzureMonitor`, `enableAzureMonitorAgent`, `disableAzureMonitorAgent` as lifecycle operations because their verbs are not valid action verbs.

**Evidence:**

- `getExecutionDetail` is a `GET` read operation at [source](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L415).
- It is instantiated from `ArmResourceRead`.
- It is declared in interface `ScriptActions` at [source](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L362).
- The conflicting operation resolves to `Microsoft.HDInsight/clusters/scriptExecutionHistory`.
- Lifecycle-looking operations classified as actions use unsupported action verbs: `enableMonitoring` (`PUT`, [source](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L154)); `disableMonitoring` (`DELETE`, [source](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L181)); `enableAzureMonitor` (`PUT`, [source](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L194)); `disableAzureMonitor` (`DELETE`, [source](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L221)); `enableAzureMonitorAgent` (`PUT`, [source](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L234)); `disableAzureMonitorAgent` (`DELETE`, [source](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L261)).

**Conflicting resources and operations:**

- [`Microsoft.HDInsight/clusters/azureasyncoperations`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/azureasyncoperations/{operationId}`
  - Operations:
    - [`getAzureAsyncOperationStatus`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L172) — `GET` (read)
- [`Microsoft.HDInsight/clusters/configurations`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/configurations/{configurationName}`
  - Operations:
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L133) — `GET` (read)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L110) — `POST` (createOrUpdate)
- [`Microsoft.HDInsight/clusters/extensions/azureAsyncOperations`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/extensions/{extensionName}/azureAsyncOperations/{operationId}`
  - Operations:
    - [`getAzureAsyncOperationStatus`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L335) — `GET` (read)
- [`Microsoft.HDInsight/clusters/extensions`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/extensions/{extensionName}`
  - Operations:
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L274) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L313) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L295) — `GET` (read)
- [`Microsoft.HDInsight/clusters/scriptExecutionHistory`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/scriptExecutionHistory/{scriptExecutionId}`
  - Operations:
    - [`getExecutionDetail`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L415) — `GET` (read)
    - [`promote`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L451) — `POST` (action)
- [`Microsoft.HDInsight/clusters`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}`
  - Operations:
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L46) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L72) — `DELETE` (delete)
    - [`disableAzureMonitor`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L221) — `DELETE` (action)
    - [`disableAzureMonitorAgent`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L261) — `DELETE` (action)
    - [`disableMonitoring`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L181) — `DELETE` (action)
    - [`enableAzureMonitor`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L194) — `PUT` (action)
    - [`enableAzureMonitorAgent`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L234) — `PUT` (action)
    - [`enableMonitoring`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L154) — `PUT` (action)
    - [`executeScriptActions`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L202) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L41) — `GET` (read)
    - [`getAzureMonitorAgentStatus`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L249) — `GET` (action)
    - [`getAzureMonitorStatus`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L209) — `GET` (action)
    - [`getGatewaySettings`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L151) — `POST` (action)
    - [`getMonitoringStatus`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L169) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L93) — `GET` (list)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L99) — `POST` (action)
    - [`listByCluster`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L382) — `GET` (action)
    - [`listByCluster`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L437) — `GET` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L85) — `GET` (list)
    - [`listHosts`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L474) — `POST` (action)
    - [`promote`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L451) — `POST` (action)
    - [`resize`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L98) — `POST` (action)
    - [`restartHosts`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L484) — `POST` (action)
    - [`rotateDiskEncryptionKey`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L139) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L62) — `PATCH` (update)
    - [`updateAutoScaleConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L118) — `POST` (action)
    - [`updateGatewaySettings`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L161) — `POST` (action)
    - [`updateIdentityCertificate`](https://github.com/Azure/azure-rest-api-specs/blob/965a33b4c632fb1aaf5f2ea02e6d603e1c81baa6/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L190) — `POST` (action)
