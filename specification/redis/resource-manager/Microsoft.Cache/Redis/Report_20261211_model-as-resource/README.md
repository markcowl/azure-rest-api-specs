# model-as-resource details

- Spec: `specification/redis/resource-manager/Microsoft.Cache/Redis`
- Source commit: `9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/model-as-resource`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261211_model-as-resource/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### MAR-CEE78485C68003F1

**Operation:** [`Microsoft.Cache.RedisResources.listByRedisCache`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/redis/resource-manager/Microsoft.Cache/Redis/RedisResource.tsp#L206)  
**Location:** [`specification/redis/resource-manager/Microsoft.Cache/Redis/RedisResource.tsp:206:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/redis/resource-manager/Microsoft.Cache/Redis/RedisResource.tsp#L206)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cache/redis/{cacheName}/privateLinkResources`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cache/redis/{cacheName}/privateLinkResources`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Cache/redis`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/redis/resource-manager/Microsoft.Cache/Redis/RedisResource.tsp#L12)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cache/redis/{name}`
  - Operations:
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/redis/resource-manager/Microsoft.Cache/Redis/RedisResource.tsp#L57) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/redis/resource-manager/Microsoft.Cache/Redis/RedisResource.tsp#L88) — `DELETE` (delete)
    - [`exportData`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/redis/resource-manager/Microsoft.Cache/Redis/RedisResource.tsp#L173) — `POST` (action)
    - [`flushCache`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/redis/resource-manager/Microsoft.Cache/Redis/RedisResource.tsp#L185) — `POST` (action)
    - [`forceReboot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/redis/resource-manager/Microsoft.Cache/Redis/RedisResource.tsp#L152) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/redis/resource-manager/Microsoft.Cache/Redis/RedisResource.tsp#L52) — `GET` (read)
    - [`importData`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/redis/resource-manager/Microsoft.Cache/Redis/RedisResource.tsp#L161) — `POST` (action)
    - [`listByRedisCache`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/redis/resource-manager/Microsoft.Cache/Redis/RedisResource.tsp#L200) — `GET` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/redis/resource-manager/Microsoft.Cache/Redis/RedisResource.tsp#L100) — `GET` (list)
    - [`listBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/redis/resource-manager/Microsoft.Cache/Redis/RedisResource.tsp#L108) — `GET` (list)
    - [`listKeys`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/redis/resource-manager/Microsoft.Cache/Redis/RedisResource.tsp#L134) — `POST` (action)
    - [`listUpgradeNotifications`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/redis/resource-manager/Microsoft.Cache/Redis/RedisResource.tsp#L116) — `GET` (action)
    - [`regenerateKey`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/redis/resource-manager/Microsoft.Cache/Redis/RedisResource.tsp#L143) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/redis/resource-manager/Microsoft.Cache/Redis/RedisResource.tsp#L72) — `PATCH` (update)
