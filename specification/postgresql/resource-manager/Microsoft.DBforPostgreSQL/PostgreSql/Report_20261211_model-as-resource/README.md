# model-as-resource details

- Spec: `specification/postgresql/resource-manager/Microsoft.DBforPostgreSQL/PostgreSql`
- Source commit: `9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/model-as-resource`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261211_model-as-resource/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### MAR-1DABF7F86DC55E47

**Operation:** [`Microsoft.DBforPostgreSQL.Servers.listByServer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/postgresql/resource-manager/Microsoft.DBforPostgreSQL/PostgreSql/Server.tsp#L1424)  
**Location:** [`specification/postgresql/resource-manager/Microsoft.DBforPostgreSQL/PostgreSql/Server.tsp:1424:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/postgresql/resource-manager/Microsoft.DBforPostgreSQL/PostgreSql/Server.tsp#L1424)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforPostgreSQL/flexibleServers/{serverName}/logFiles`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforPostgreSQL/flexibleServers/{serverName}/logFiles`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.DBforPostgreSQL/flexibleServers`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/postgresql/resource-manager/Microsoft.DBforPostgreSQL/PostgreSql/Server.tsp#L1323)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforPostgreSQL/flexibleServers/{serverName}`
  - Operations:
    - [`checkNameAvailability`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/postgresql/resource-manager/Microsoft.DBforPostgreSQL/PostgreSql/Server.tsp#L1457) — `POST` (action)
    - [`checkPrerequisites`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/postgresql/resource-manager/Microsoft.DBforPostgreSQL/PostgreSql/Server.tsp#L1430) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/postgresql/resource-manager/Microsoft.DBforPostgreSQL/PostgreSql/Server.tsp#L1360) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/postgresql/resource-manager/Microsoft.DBforPostgreSQL/PostgreSql/Server.tsp#L1383) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/postgresql/resource-manager/Microsoft.DBforPostgreSQL/PostgreSql/Server.tsp#L1355) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/postgresql/resource-manager/Microsoft.DBforPostgreSQL/PostgreSql/Server.tsp#L1410) — `GET` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/postgresql/resource-manager/Microsoft.DBforPostgreSQL/PostgreSql/Server.tsp#L1394) — `GET` (list)
    - [`listByServer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/postgresql/resource-manager/Microsoft.DBforPostgreSQL/PostgreSql/Server.tsp#L1418) — `GET` (action)
    - [`listBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/postgresql/resource-manager/Microsoft.DBforPostgreSQL/PostgreSql/Server.tsp#L1402) — `GET` (list)
    - [`migrateNetworkMode`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/postgresql/resource-manager/Microsoft.DBforPostgreSQL/PostgreSql/Server.tsp#L1515) — `POST` (action)
    - [`replicasListByServer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/postgresql/resource-manager/Microsoft.DBforPostgreSQL/PostgreSql/Server.tsp#L1468) — `GET` (action)
    - [`restart`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/postgresql/resource-manager/Microsoft.DBforPostgreSQL/PostgreSql/Server.tsp#L1480) — `POST` (action)
    - [`serversStart`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/postgresql/resource-manager/Microsoft.DBforPostgreSQL/PostgreSql/Server.tsp#L1492) — `POST` (action)
    - [`start`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/postgresql/resource-manager/Microsoft.DBforPostgreSQL/PostgreSql/Server.tsp#L1442) — `POST` (action)
    - [`startMajorVersionUpgradePrecheck`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/postgresql/resource-manager/Microsoft.DBforPostgreSQL/PostgreSql/Server.tsp#L1530) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/postgresql/resource-manager/Microsoft.DBforPostgreSQL/PostgreSql/Server.tsp#L1504) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/postgresql/resource-manager/Microsoft.DBforPostgreSQL/PostgreSql/Server.tsp#L1371) — `PATCH` (update)

### MAR-23BC49D3C57C5B23

**Operation:** [`Microsoft.DBforPostgreSQL.Servers.replicasListByServer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/postgresql/resource-manager/Microsoft.DBforPostgreSQL/PostgreSql/Server.tsp#L1474)  
**Location:** [`specification/postgresql/resource-manager/Microsoft.DBforPostgreSQL/PostgreSql/Server.tsp:1474:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/postgresql/resource-manager/Microsoft.DBforPostgreSQL/PostgreSql/Server.tsp#L1474)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforPostgreSQL/flexibleServers/{serverName}/replicas`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforPostgreSQL/flexibleServers/{serverName}/replicas`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.DBforPostgreSQL/flexibleServers`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/postgresql/resource-manager/Microsoft.DBforPostgreSQL/PostgreSql/Server.tsp#L1323)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforPostgreSQL/flexibleServers/{serverName}`
  - Operations:
    - [`checkNameAvailability`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/postgresql/resource-manager/Microsoft.DBforPostgreSQL/PostgreSql/Server.tsp#L1457) — `POST` (action)
    - [`checkPrerequisites`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/postgresql/resource-manager/Microsoft.DBforPostgreSQL/PostgreSql/Server.tsp#L1430) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/postgresql/resource-manager/Microsoft.DBforPostgreSQL/PostgreSql/Server.tsp#L1360) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/postgresql/resource-manager/Microsoft.DBforPostgreSQL/PostgreSql/Server.tsp#L1383) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/postgresql/resource-manager/Microsoft.DBforPostgreSQL/PostgreSql/Server.tsp#L1355) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/postgresql/resource-manager/Microsoft.DBforPostgreSQL/PostgreSql/Server.tsp#L1410) — `GET` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/postgresql/resource-manager/Microsoft.DBforPostgreSQL/PostgreSql/Server.tsp#L1394) — `GET` (list)
    - [`listByServer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/postgresql/resource-manager/Microsoft.DBforPostgreSQL/PostgreSql/Server.tsp#L1418) — `GET` (action)
    - [`listBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/postgresql/resource-manager/Microsoft.DBforPostgreSQL/PostgreSql/Server.tsp#L1402) — `GET` (list)
    - [`migrateNetworkMode`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/postgresql/resource-manager/Microsoft.DBforPostgreSQL/PostgreSql/Server.tsp#L1515) — `POST` (action)
    - [`replicasListByServer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/postgresql/resource-manager/Microsoft.DBforPostgreSQL/PostgreSql/Server.tsp#L1468) — `GET` (action)
    - [`restart`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/postgresql/resource-manager/Microsoft.DBforPostgreSQL/PostgreSql/Server.tsp#L1480) — `POST` (action)
    - [`serversStart`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/postgresql/resource-manager/Microsoft.DBforPostgreSQL/PostgreSql/Server.tsp#L1492) — `POST` (action)
    - [`start`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/postgresql/resource-manager/Microsoft.DBforPostgreSQL/PostgreSql/Server.tsp#L1442) — `POST` (action)
    - [`startMajorVersionUpgradePrecheck`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/postgresql/resource-manager/Microsoft.DBforPostgreSQL/PostgreSql/Server.tsp#L1530) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/postgresql/resource-manager/Microsoft.DBforPostgreSQL/PostgreSql/Server.tsp#L1504) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/postgresql/resource-manager/Microsoft.DBforPostgreSQL/PostgreSql/Server.tsp#L1371) — `PATCH` (update)

### MAR-82A5F7F62AB4060F

**Operation:** [`Microsoft.DBforPostgreSQL.TuningOptionsOperationGroup.listRecommendations`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/postgresql/resource-manager/Microsoft.DBforPostgreSQL/PostgreSql/TuningOptions.tsp#L331)  
**Location:** [`specification/postgresql/resource-manager/Microsoft.DBforPostgreSQL/PostgreSql/TuningOptions.tsp:331:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/postgresql/resource-manager/Microsoft.DBforPostgreSQL/PostgreSql/TuningOptions.tsp#L331)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforPostgreSQL/flexibleServers/{serverName}/tuningOptions/{tuningOption}/recommendations`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforPostgreSQL/flexibleServers/{serverName}/tuningOptions/{tuningOption}/recommendations`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.DBforPostgreSQL/flexibleServers/tuningOptions`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/postgresql/resource-manager/Microsoft.DBforPostgreSQL/PostgreSql/TuningOptions.tsp#L291)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforPostgreSQL/flexibleServers/{serverName}/tuningOptions/{tuningOption}`
  - Operations:
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/postgresql/resource-manager/Microsoft.DBforPostgreSQL/PostgreSql/TuningOptions.tsp#L312) — `GET` (read)
    - [`listByServer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/postgresql/resource-manager/Microsoft.DBforPostgreSQL/PostgreSql/TuningOptions.tsp#L317) — `GET` (list)
    - [`listRecommendations`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/postgresql/resource-manager/Microsoft.DBforPostgreSQL/PostgreSql/TuningOptions.tsp#L325) — `GET` (action)
