# model-as-resource details

- Spec: `specification/mysql/resource-manager/Microsoft.DBforMySQL/FlexibleServers`
- Source commit: `9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/model-as-resource`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261211_model-as-resource/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### MAR-1098B82096F8E00E

**Operation:** [`Microsoft.DBforMySQL.Replicas.listByServer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/mysql/resource-manager/Microsoft.DBforMySQL/FlexibleServers/routes.tsp#L136)  
**Location:** [`specification/mysql/resource-manager/Microsoft.DBforMySQL/FlexibleServers/routes.tsp:136:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/mysql/resource-manager/Microsoft.DBforMySQL/FlexibleServers/routes.tsp#L136)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforMySQL/flexibleServers/{serverName}/replicas`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforMySQL/flexibleServers/{serverName}/replicas`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.DBforMySQL/flexibleServers`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/mysql/resource-manager/Microsoft.DBforMySQL/FlexibleServers/Server.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforMySQL/flexibleServers/{serverName}`
  - Operations:
    - [`batchUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/mysql/resource-manager/Microsoft.DBforMySQL/FlexibleServers/Configuration.tsp#L90) — `POST` (action)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/mysql/resource-manager/Microsoft.DBforMySQL/FlexibleServers/Server.tsp#L188) — `POST` (action)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/mysql/resource-manager/Microsoft.DBforMySQL/FlexibleServers/Server.tsp#L48) — `PUT` (createOrUpdate)
    - [`cutoverMigration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/mysql/resource-manager/Microsoft.DBforMySQL/FlexibleServers/Server.tsp#L228) — `POST` (action)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/mysql/resource-manager/Microsoft.DBforMySQL/FlexibleServers/Server.tsp#L72) — `DELETE` (delete)
    - [`detachVNet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/mysql/resource-manager/Microsoft.DBforMySQL/FlexibleServers/Server.tsp#L172) — `POST` (action)
    - [`failover`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/mysql/resource-manager/Microsoft.DBforMySQL/FlexibleServers/Server.tsp#L102) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/mysql/resource-manager/Microsoft.DBforMySQL/FlexibleServers/Server.tsp#L43) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/mysql/resource-manager/Microsoft.DBforMySQL/FlexibleServers/Server.tsp#L94) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/mysql/resource-manager/Microsoft.DBforMySQL/FlexibleServers/Server.tsp#L86) — `GET` (list)
    - [`listByServer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/mysql/resource-manager/Microsoft.DBforMySQL/FlexibleServers/routes.tsp#L129) — `GET` (action)
    - [`listByServer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/mysql/resource-manager/Microsoft.DBforMySQL/FlexibleServers/Server.tsp#L212) — `GET` (action)
    - [`resetGtid`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/mysql/resource-manager/Microsoft.DBforMySQL/FlexibleServers/Server.tsp#L159) — `POST` (action)
    - [`restart`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/mysql/resource-manager/Microsoft.DBforMySQL/FlexibleServers/Server.tsp#L123) — `POST` (action)
    - [`start`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/mysql/resource-manager/Microsoft.DBforMySQL/FlexibleServers/Server.tsp#L135) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/mysql/resource-manager/Microsoft.DBforMySQL/FlexibleServers/Server.tsp#L147) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/mysql/resource-manager/Microsoft.DBforMySQL/FlexibleServers/Server.tsp#L65) — `PATCH` (update)
    - [`validateBackup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/mysql/resource-manager/Microsoft.DBforMySQL/FlexibleServers/Server.tsp#L199) — `POST` (action)
    - [`validateEstimateHighAvailability`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/mysql/resource-manager/Microsoft.DBforMySQL/FlexibleServers/Server.tsp#L114) — `POST` (action)

### MAR-F50B033CF95C4140

**Operation:** [`Microsoft.DBforMySQL.LogFiles.listByServer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/mysql/resource-manager/Microsoft.DBforMySQL/FlexibleServers/Server.tsp#L219)  
**Location:** [`specification/mysql/resource-manager/Microsoft.DBforMySQL/FlexibleServers/Server.tsp:219:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/mysql/resource-manager/Microsoft.DBforMySQL/FlexibleServers/Server.tsp#L219)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforMySQL/flexibleServers/{serverName}/logFiles`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforMySQL/flexibleServers/{serverName}/logFiles`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.DBforMySQL/flexibleServers`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/mysql/resource-manager/Microsoft.DBforMySQL/FlexibleServers/Server.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforMySQL/flexibleServers/{serverName}`
  - Operations:
    - [`batchUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/mysql/resource-manager/Microsoft.DBforMySQL/FlexibleServers/Configuration.tsp#L90) — `POST` (action)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/mysql/resource-manager/Microsoft.DBforMySQL/FlexibleServers/Server.tsp#L188) — `POST` (action)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/mysql/resource-manager/Microsoft.DBforMySQL/FlexibleServers/Server.tsp#L48) — `PUT` (createOrUpdate)
    - [`cutoverMigration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/mysql/resource-manager/Microsoft.DBforMySQL/FlexibleServers/Server.tsp#L228) — `POST` (action)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/mysql/resource-manager/Microsoft.DBforMySQL/FlexibleServers/Server.tsp#L72) — `DELETE` (delete)
    - [`detachVNet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/mysql/resource-manager/Microsoft.DBforMySQL/FlexibleServers/Server.tsp#L172) — `POST` (action)
    - [`failover`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/mysql/resource-manager/Microsoft.DBforMySQL/FlexibleServers/Server.tsp#L102) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/mysql/resource-manager/Microsoft.DBforMySQL/FlexibleServers/Server.tsp#L43) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/mysql/resource-manager/Microsoft.DBforMySQL/FlexibleServers/Server.tsp#L94) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/mysql/resource-manager/Microsoft.DBforMySQL/FlexibleServers/Server.tsp#L86) — `GET` (list)
    - [`listByServer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/mysql/resource-manager/Microsoft.DBforMySQL/FlexibleServers/routes.tsp#L129) — `GET` (action)
    - [`listByServer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/mysql/resource-manager/Microsoft.DBforMySQL/FlexibleServers/Server.tsp#L212) — `GET` (action)
    - [`resetGtid`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/mysql/resource-manager/Microsoft.DBforMySQL/FlexibleServers/Server.tsp#L159) — `POST` (action)
    - [`restart`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/mysql/resource-manager/Microsoft.DBforMySQL/FlexibleServers/Server.tsp#L123) — `POST` (action)
    - [`start`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/mysql/resource-manager/Microsoft.DBforMySQL/FlexibleServers/Server.tsp#L135) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/mysql/resource-manager/Microsoft.DBforMySQL/FlexibleServers/Server.tsp#L147) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/mysql/resource-manager/Microsoft.DBforMySQL/FlexibleServers/Server.tsp#L65) — `PATCH` (update)
    - [`validateBackup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/mysql/resource-manager/Microsoft.DBforMySQL/FlexibleServers/Server.tsp#L199) — `POST` (action)
    - [`validateEstimateHighAvailability`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/mysql/resource-manager/Microsoft.DBforMySQL/FlexibleServers/Server.tsp#L114) — `POST` (action)
