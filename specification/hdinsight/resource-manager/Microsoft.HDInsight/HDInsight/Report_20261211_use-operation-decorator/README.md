# use-operation-decorator details

- Spec: `specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight`
- Source commit: `4cc015901d05fa33f72a4c24f0fcd6b1ba441e64`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/use-operation-decorator`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261211_use-operation-decorator/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### UOD-4BF24C1915836F3E

**Operation:** [`Microsoft.HDInsight.LocationsOperationGroup.getAzureAsyncOperationStatus`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L60)  
**Location:** [`specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp:60:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L60)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.HDInsight/locations/{location}/azureasyncoperations/{operationId}`  
**Diagnostic (warning, missing-resource-decorator):** Resource GET operation must be decorated with @armResourceRead or @armResourceList or @armResourceAction or @extensionResourceOperation or @legacyResourceOperation or @builtInResourceOperation or @legacyExtensionResourceOperation. Generic ARM resource operation decorators must use operationType "read" or "list" or "action".  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Confirm this is a resource operation and preserve its intended wire contract. For the reported verb, use `@armResourceRead` or `@armResourceList` or `@armResourceAction` or `@extensionResourceOperation` or `@legacyResourceOperation` or `@builtInResourceOperation` or `@legacyExtensionResourceOperation` with the exact appropriate resource model(s), or use a matching standard template. For a generic decorator, select operationType `"read"` or `"list"` or `"action"`. Inspect inherited decorators and correct conflicting registrations rather than stacking decorators. If the operation is genuinely provider-scoped, review its parameter and decorator classification first. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.HDInsight/locations/{location}/azureasyncoperations/{operationId}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### UOD-60B248AF37EDFE2A

**Operation:** [`Microsoft.HDInsight.Configurations.update`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L117)  
**Location:** [`specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp:117:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L117)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/configurations/{configurationName}`  
**Diagnostic (warning, missing-resource-decorator):** Resource POST operation must be decorated with @armResourceAction or @extensionResourceOperation or @legacyResourceOperation or @builtInResourceOperation or @legacyExtensionResourceOperation. Generic ARM resource operation decorators must use operationType "action".  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Confirm this is a resource operation and preserve its intended wire contract. For the reported verb, use `@armResourceAction` or `@extensionResourceOperation` or `@legacyResourceOperation` or `@builtInResourceOperation` or `@legacyExtensionResourceOperation` with the exact appropriate resource model(s), or use a matching standard template. For a generic decorator, select operationType `"action"`. Inspect inherited decorators and correct conflicting registrations rather than stacking decorators. If the operation is genuinely provider-scoped, review its parameter and decorator classification first. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/configurations/{configurationName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `POST`.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.HDInsight/clusters/configurations`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/configurations/{configurationName}`
  - Operations:
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L133) — `GET` (read)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L110) — `POST` (createOrUpdate)

### UOD-10E1F20D8E66CB20

**Operation:** [`Microsoft.HDInsight.Extensions.enableMonitoring`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L161)  
**Location:** [`specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp:161:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L161)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/extensions/clustermonitoring`  
**Diagnostic (warning, missing-resource-decorator):** Resource PUT operation must be decorated with @armResourceCreateOrUpdate or @extensionResourceOperation or @legacyResourceOperation or @builtInResourceOperation or @legacyExtensionResourceOperation. Generic ARM resource operation decorators must use operationType "createOrUpdate".  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Confirm this is a resource operation and preserve its intended wire contract. For the reported verb, use `@armResourceCreateOrUpdate` or `@extensionResourceOperation` or `@legacyResourceOperation` or `@builtInResourceOperation` or `@legacyExtensionResourceOperation` with the exact appropriate resource model(s), or use a matching standard template. For a generic decorator, select operationType `"createOrUpdate"`. Inspect inherited decorators and correct conflicting registrations rather than stacking decorators. If the operation is genuinely provider-scoped, review its parameter and decorator classification first. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/extensions/clustermonitoring`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `PUT`.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.HDInsight/clusters`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}`
  - Operations:
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L46) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L72) — `DELETE` (delete)
    - [`disableAzureMonitor`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L221) — `DELETE` (action)
    - [`disableAzureMonitorAgent`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L261) — `DELETE` (action)
    - [`disableMonitoring`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L181) — `DELETE` (action)
    - [`enableAzureMonitor`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L194) — `PUT` (action)
    - [`enableAzureMonitorAgent`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L234) — `PUT` (action)
    - [`enableMonitoring`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L154) — `PUT` (action)
    - [`executeScriptActions`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L202) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L41) — `GET` (read)
    - [`getAzureMonitorAgentStatus`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L249) — `GET` (action)
    - [`getAzureMonitorStatus`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L209) — `GET` (action)
    - [`getGatewaySettings`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L151) — `POST` (action)
    - [`getMonitoringStatus`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L169) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L93) — `GET` (list)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L99) — `POST` (action)
    - [`listByCluster`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L382) — `GET` (action)
    - [`listByCluster`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L437) — `GET` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L85) — `GET` (list)
    - [`listHosts`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L475) — `POST` (action)
    - [`promote`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L451) — `POST` (action)
    - [`resize`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L98) — `POST` (action)
    - [`restartHosts`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L485) — `POST` (action)
    - [`rotateDiskEncryptionKey`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L139) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L62) — `PATCH` (update)
    - [`updateAutoScaleConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L118) — `POST` (action)
    - [`updateGatewaySettings`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L161) — `POST` (action)
    - [`updateIdentityCertificate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L190) — `POST` (action)

### UOD-436FA3BCA4CFCA92

**Operation:** [`Microsoft.HDInsight.Extensions.disableMonitoring`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L186)  
**Location:** [`specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp:186:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L186)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/extensions/clustermonitoring`  
**Diagnostic (warning, missing-resource-decorator):** Resource DELETE operation must be decorated with @armResourceDelete or @extensionResourceOperation or @legacyResourceOperation or @builtInResourceOperation or @legacyExtensionResourceOperation. Generic ARM resource operation decorators must use operationType "delete".  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Confirm this is a resource operation and preserve its intended wire contract. For the reported verb, use `@armResourceDelete` or `@extensionResourceOperation` or `@legacyResourceOperation` or `@builtInResourceOperation` or `@legacyExtensionResourceOperation` with the exact appropriate resource model(s), or use a matching standard template. For a generic decorator, select operationType `"delete"`. Inspect inherited decorators and correct conflicting registrations rather than stacking decorators. If the operation is genuinely provider-scoped, review its parameter and decorator classification first. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/extensions/clustermonitoring`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `DELETE`.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.HDInsight/clusters`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}`
  - Operations:
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L46) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L72) — `DELETE` (delete)
    - [`disableAzureMonitor`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L221) — `DELETE` (action)
    - [`disableAzureMonitorAgent`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L261) — `DELETE` (action)
    - [`disableMonitoring`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L181) — `DELETE` (action)
    - [`enableAzureMonitor`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L194) — `PUT` (action)
    - [`enableAzureMonitorAgent`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L234) — `PUT` (action)
    - [`enableMonitoring`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L154) — `PUT` (action)
    - [`executeScriptActions`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L202) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L41) — `GET` (read)
    - [`getAzureMonitorAgentStatus`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L249) — `GET` (action)
    - [`getAzureMonitorStatus`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L209) — `GET` (action)
    - [`getGatewaySettings`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L151) — `POST` (action)
    - [`getMonitoringStatus`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L169) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L93) — `GET` (list)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L99) — `POST` (action)
    - [`listByCluster`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L382) — `GET` (action)
    - [`listByCluster`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L437) — `GET` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L85) — `GET` (list)
    - [`listHosts`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L475) — `POST` (action)
    - [`promote`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L451) — `POST` (action)
    - [`resize`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L98) — `POST` (action)
    - [`restartHosts`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L485) — `POST` (action)
    - [`rotateDiskEncryptionKey`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L139) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L62) — `PATCH` (update)
    - [`updateAutoScaleConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L118) — `POST` (action)
    - [`updateGatewaySettings`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L161) — `POST` (action)
    - [`updateIdentityCertificate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L190) — `POST` (action)

### UOD-1D9F0B058CAE541B

**Operation:** [`Microsoft.HDInsight.Extensions.enableAzureMonitor`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L201)  
**Location:** [`specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp:201:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L201)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/extensions/azureMonitor`  
**Diagnostic (warning, missing-resource-decorator):** Resource PUT operation must be decorated with @armResourceCreateOrUpdate or @extensionResourceOperation or @legacyResourceOperation or @builtInResourceOperation or @legacyExtensionResourceOperation. Generic ARM resource operation decorators must use operationType "createOrUpdate".  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Confirm this is a resource operation and preserve its intended wire contract. For the reported verb, use `@armResourceCreateOrUpdate` or `@extensionResourceOperation` or `@legacyResourceOperation` or `@builtInResourceOperation` or `@legacyExtensionResourceOperation` with the exact appropriate resource model(s), or use a matching standard template. For a generic decorator, select operationType `"createOrUpdate"`. Inspect inherited decorators and correct conflicting registrations rather than stacking decorators. If the operation is genuinely provider-scoped, review its parameter and decorator classification first. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/extensions/azureMonitor`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `PUT`.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.HDInsight/clusters`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}`
  - Operations:
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L46) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L72) — `DELETE` (delete)
    - [`disableAzureMonitor`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L221) — `DELETE` (action)
    - [`disableAzureMonitorAgent`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L261) — `DELETE` (action)
    - [`disableMonitoring`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L181) — `DELETE` (action)
    - [`enableAzureMonitor`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L194) — `PUT` (action)
    - [`enableAzureMonitorAgent`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L234) — `PUT` (action)
    - [`enableMonitoring`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L154) — `PUT` (action)
    - [`executeScriptActions`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L202) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L41) — `GET` (read)
    - [`getAzureMonitorAgentStatus`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L249) — `GET` (action)
    - [`getAzureMonitorStatus`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L209) — `GET` (action)
    - [`getGatewaySettings`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L151) — `POST` (action)
    - [`getMonitoringStatus`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L169) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L93) — `GET` (list)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L99) — `POST` (action)
    - [`listByCluster`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L382) — `GET` (action)
    - [`listByCluster`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L437) — `GET` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L85) — `GET` (list)
    - [`listHosts`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L475) — `POST` (action)
    - [`promote`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L451) — `POST` (action)
    - [`resize`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L98) — `POST` (action)
    - [`restartHosts`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L485) — `POST` (action)
    - [`rotateDiskEncryptionKey`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L139) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L62) — `PATCH` (update)
    - [`updateAutoScaleConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L118) — `POST` (action)
    - [`updateGatewaySettings`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L161) — `POST` (action)
    - [`updateIdentityCertificate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L190) — `POST` (action)

### UOD-1A24B73D991F0B24

**Operation:** [`Microsoft.HDInsight.Extensions.disableAzureMonitor`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L226)  
**Location:** [`specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp:226:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L226)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/extensions/azureMonitor`  
**Diagnostic (warning, missing-resource-decorator):** Resource DELETE operation must be decorated with @armResourceDelete or @extensionResourceOperation or @legacyResourceOperation or @builtInResourceOperation or @legacyExtensionResourceOperation. Generic ARM resource operation decorators must use operationType "delete".  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Confirm this is a resource operation and preserve its intended wire contract. For the reported verb, use `@armResourceDelete` or `@extensionResourceOperation` or `@legacyResourceOperation` or `@builtInResourceOperation` or `@legacyExtensionResourceOperation` with the exact appropriate resource model(s), or use a matching standard template. For a generic decorator, select operationType `"delete"`. Inspect inherited decorators and correct conflicting registrations rather than stacking decorators. If the operation is genuinely provider-scoped, review its parameter and decorator classification first. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/extensions/azureMonitor`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `DELETE`.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.HDInsight/clusters`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}`
  - Operations:
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L46) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L72) — `DELETE` (delete)
    - [`disableAzureMonitor`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L221) — `DELETE` (action)
    - [`disableAzureMonitorAgent`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L261) — `DELETE` (action)
    - [`disableMonitoring`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L181) — `DELETE` (action)
    - [`enableAzureMonitor`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L194) — `PUT` (action)
    - [`enableAzureMonitorAgent`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L234) — `PUT` (action)
    - [`enableMonitoring`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L154) — `PUT` (action)
    - [`executeScriptActions`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L202) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L41) — `GET` (read)
    - [`getAzureMonitorAgentStatus`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L249) — `GET` (action)
    - [`getAzureMonitorStatus`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L209) — `GET` (action)
    - [`getGatewaySettings`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L151) — `POST` (action)
    - [`getMonitoringStatus`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L169) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L93) — `GET` (list)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L99) — `POST` (action)
    - [`listByCluster`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L382) — `GET` (action)
    - [`listByCluster`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L437) — `GET` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L85) — `GET` (list)
    - [`listHosts`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L475) — `POST` (action)
    - [`promote`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L451) — `POST` (action)
    - [`resize`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L98) — `POST` (action)
    - [`restartHosts`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L485) — `POST` (action)
    - [`rotateDiskEncryptionKey`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L139) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L62) — `PATCH` (update)
    - [`updateAutoScaleConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L118) — `POST` (action)
    - [`updateGatewaySettings`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L161) — `POST` (action)
    - [`updateIdentityCertificate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L190) — `POST` (action)

### UOD-5F1B4E2993A9C41F

**Operation:** [`Microsoft.HDInsight.Extensions.enableAzureMonitorAgent`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L241)  
**Location:** [`specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp:241:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L241)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/extensions/azureMonitorAgent`  
**Diagnostic (warning, missing-resource-decorator):** Resource PUT operation must be decorated with @armResourceCreateOrUpdate or @extensionResourceOperation or @legacyResourceOperation or @builtInResourceOperation or @legacyExtensionResourceOperation. Generic ARM resource operation decorators must use operationType "createOrUpdate".  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Confirm this is a resource operation and preserve its intended wire contract. For the reported verb, use `@armResourceCreateOrUpdate` or `@extensionResourceOperation` or `@legacyResourceOperation` or `@builtInResourceOperation` or `@legacyExtensionResourceOperation` with the exact appropriate resource model(s), or use a matching standard template. For a generic decorator, select operationType `"createOrUpdate"`. Inspect inherited decorators and correct conflicting registrations rather than stacking decorators. If the operation is genuinely provider-scoped, review its parameter and decorator classification first. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/extensions/azureMonitorAgent`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `PUT`.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.HDInsight/clusters`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}`
  - Operations:
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L46) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L72) — `DELETE` (delete)
    - [`disableAzureMonitor`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L221) — `DELETE` (action)
    - [`disableAzureMonitorAgent`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L261) — `DELETE` (action)
    - [`disableMonitoring`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L181) — `DELETE` (action)
    - [`enableAzureMonitor`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L194) — `PUT` (action)
    - [`enableAzureMonitorAgent`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L234) — `PUT` (action)
    - [`enableMonitoring`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L154) — `PUT` (action)
    - [`executeScriptActions`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L202) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L41) — `GET` (read)
    - [`getAzureMonitorAgentStatus`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L249) — `GET` (action)
    - [`getAzureMonitorStatus`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L209) — `GET` (action)
    - [`getGatewaySettings`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L151) — `POST` (action)
    - [`getMonitoringStatus`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L169) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L93) — `GET` (list)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L99) — `POST` (action)
    - [`listByCluster`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L382) — `GET` (action)
    - [`listByCluster`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L437) — `GET` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L85) — `GET` (list)
    - [`listHosts`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L475) — `POST` (action)
    - [`promote`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L451) — `POST` (action)
    - [`resize`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L98) — `POST` (action)
    - [`restartHosts`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L485) — `POST` (action)
    - [`rotateDiskEncryptionKey`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L139) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L62) — `PATCH` (update)
    - [`updateAutoScaleConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L118) — `POST` (action)
    - [`updateGatewaySettings`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L161) — `POST` (action)
    - [`updateIdentityCertificate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L190) — `POST` (action)

### UOD-B0C6135E80896D83

**Operation:** [`Microsoft.HDInsight.Extensions.disableAzureMonitorAgent`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L266)  
**Location:** [`specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp:266:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L266)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/extensions/azureMonitorAgent`  
**Diagnostic (warning, missing-resource-decorator):** Resource DELETE operation must be decorated with @armResourceDelete or @extensionResourceOperation or @legacyResourceOperation or @builtInResourceOperation or @legacyExtensionResourceOperation. Generic ARM resource operation decorators must use operationType "delete".  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Confirm this is a resource operation and preserve its intended wire contract. For the reported verb, use `@armResourceDelete` or `@extensionResourceOperation` or `@legacyResourceOperation` or `@builtInResourceOperation` or `@legacyExtensionResourceOperation` with the exact appropriate resource model(s), or use a matching standard template. For a generic decorator, select operationType `"delete"`. Inspect inherited decorators and correct conflicting registrations rather than stacking decorators. If the operation is genuinely provider-scoped, review its parameter and decorator classification first. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/extensions/azureMonitorAgent`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `DELETE`.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.HDInsight/clusters`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}`
  - Operations:
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L46) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L72) — `DELETE` (delete)
    - [`disableAzureMonitor`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L221) — `DELETE` (action)
    - [`disableAzureMonitorAgent`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L261) — `DELETE` (action)
    - [`disableMonitoring`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L181) — `DELETE` (action)
    - [`enableAzureMonitor`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L194) — `PUT` (action)
    - [`enableAzureMonitorAgent`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L234) — `PUT` (action)
    - [`enableMonitoring`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L154) — `PUT` (action)
    - [`executeScriptActions`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L202) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L41) — `GET` (read)
    - [`getAzureMonitorAgentStatus`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L249) — `GET` (action)
    - [`getAzureMonitorStatus`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L209) — `GET` (action)
    - [`getGatewaySettings`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L151) — `POST` (action)
    - [`getMonitoringStatus`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L169) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L93) — `GET` (list)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L99) — `POST` (action)
    - [`listByCluster`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L382) — `GET` (action)
    - [`listByCluster`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L437) — `GET` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L85) — `GET` (list)
    - [`listHosts`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L475) — `POST` (action)
    - [`promote`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L451) — `POST` (action)
    - [`resize`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L98) — `POST` (action)
    - [`restartHosts`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/routes.tsp#L485) — `POST` (action)
    - [`rotateDiskEncryptionKey`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L139) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L62) — `PATCH` (update)
    - [`updateAutoScaleConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L118) — `POST` (action)
    - [`updateGatewaySettings`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L161) — `POST` (action)
    - [`updateIdentityCertificate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/hdinsight/resource-manager/Microsoft.HDInsight/HDInsight/Cluster.tsp#L190) — `POST` (action)
