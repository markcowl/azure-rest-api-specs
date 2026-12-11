# model-as-resource details

- Spec: `specification/redisenterprise/resource-manager/Microsoft.Cache/RedisEnterprise`
- Source commit: `9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/model-as-resource`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261211_model-as-resource/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### MAR-8E149466C08F6611

**Operation:** [`Microsoft.Cache.Clusters.listByCluster`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/redisenterprise/resource-manager/Microsoft.Cache/RedisEnterprise/Cluster.tsp#L129)  
**Location:** [`specification/redisenterprise/resource-manager/Microsoft.Cache/RedisEnterprise/Cluster.tsp:129:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/redisenterprise/resource-manager/Microsoft.Cache/RedisEnterprise/Cluster.tsp#L129)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cache/redisEnterprise/{clusterName}/privateLinkResources`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cache/redisEnterprise/{clusterName}/privateLinkResources`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Cache/redisEnterprise`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/redisenterprise/resource-manager/Microsoft.Cache/RedisEnterprise/Cluster.tsp#L15)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cache/redisEnterprise/{clusterName}`
  - Operations:
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/redisenterprise/resource-manager/Microsoft.Cache/RedisEnterprise/Cluster.tsp#L56) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/redisenterprise/resource-manager/Microsoft.Cache/RedisEnterprise/Cluster.tsp#L74) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/redisenterprise/resource-manager/Microsoft.Cache/RedisEnterprise/Cluster.tsp#L51) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/redisenterprise/resource-manager/Microsoft.Cache/RedisEnterprise/Cluster.tsp#L97) — `GET` (list)
    - [`listByCluster`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/redisenterprise/resource-manager/Microsoft.Cache/RedisEnterprise/Cluster.tsp#L123) — `GET` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/redisenterprise/resource-manager/Microsoft.Cache/RedisEnterprise/Cluster.tsp#L89) — `GET` (list)
    - [`listSkusForScaling`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/redisenterprise/resource-manager/Microsoft.Cache/RedisEnterprise/Cluster.tsp#L102) — `POST` (action)
    - [`unlinkMigratedEndpoint`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/redisenterprise/resource-manager/Microsoft.Cache/RedisEnterprise/Cluster.tsp#L111) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/redisenterprise/resource-manager/Microsoft.Cache/RedisEnterprise/Cluster.tsp#L62) — `PATCH` (update)
