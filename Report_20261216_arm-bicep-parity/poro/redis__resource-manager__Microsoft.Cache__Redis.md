# PORO violations: redis › Microsoft.Cache/Redis

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [redis › Microsoft.Cache/Redis](../specs/redis__resource-manager__Microsoft.Cache__Redis.md)

## Type/function not in Bicep (1)

- [PORO-A39B64B80AEC6D97](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/redis/resource-manager/Microsoft.Cache/Redis/routes.tsp#L40) `provider-operation` GET `/subscriptions/{subscriptionId}/providers/Microsoft.Cache/locations/{location}/asyncOperations/{operationId}` — `get`
  - Bicep has no resource type `Microsoft.Cache/locations/asyncOperations` in `redis`.
