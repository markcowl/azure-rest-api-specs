# horizondb › Microsoft.HorizonDb/HorizonDb

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/horizondb/resource-manager/Microsoft.HorizonDb/HorizonDb](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/horizondb/resource-manager/Microsoft.HorizonDb/HorizonDb)
- **Bicep folders:** `horizondb_0`, `horizondb_1`
- **TypeSpec issues:** 1 (1 needing work) · **complexity:** 🟢 simple · **via PORO:** 1 fixed, 0 related, 0 rule gap · **Bicep-specific:** 0
- **Other issues (library, emitter, missing resources; no spec change):** 1

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Register an unregistered resource](#register-resource) | 1 | 🟢 simple |
| [Bicep api-versions not in TypeSpec](#version-not-in-typespec) | 1 | — |

<a id="register-resource"></a>
## Register an unregistered resource (1)

<a id="register-resource-1"></a>
#### 1. `Microsoft.HorizonDb/clusters/privateEndpointConnections`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · size 🟢 simple
- **TypeSpec:** [horizondb/resource-manager/Microsoft.HorizonDb/HorizonDb](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/horizondb/resource-manager/Microsoft.HorizonDb/HorizonDb) · [Microsoft.HorizonDb/HorizonDb/private-endpoint-connections.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/horizondb/resource-manager/Microsoft.HorizonDb/HorizonDb/private-endpoint-connections.tsp#L14) · **Bicep folder:** [horizondb_0](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/horizondb_0)
- **Verdict:** TypeSpec encoding (API-neutral) — API-neutral resource registration / model association (see the fix). · cause: Resource registration (see the fix type) (PORO `unregistered-resource` (#5842))
- **PORO:** ✅ fixed by resolving a PORO violation
- **Bicep api-versions:** 2026-10-01-preview
- **Problem:** TypeSpec declares GET `get`, PUT `approveOrReject` for `Microsoft.HorizonDb/clusters/privateEndpointConnections`, but as not attached to any resource; resolveArmResources returns no resource of this type.
- **Fix:** Register the response model as an ARM resource and declare these operations with ARM resource operation templates on its interface; set the segment to `privateEndpointConnections` (the default from the model name would be `privateEndpointConnectionResources`); add `@parentResource(Cluster)` (see registration details).
- **Registration details:**
  - Resource model: `Azure.ResourceManager.PrivateEndpointConnectionResource<"A private endpoint connection resource">`
  - Base: ProxyResource; resource-group scoped
  - Type segment: Bicep needs `privateEndpointConnections`; the default from the model name is `privateEndpointConnectionResources` → set `SegmentName = "privateEndpointConnections"`
  - Key: set `KeyName = "privateEndpointConnectionName"` to keep the path parameter (default would be `privateEndpointConnectionResourceName`)
  - Parent: add `@parentResource(Cluster)` (`Microsoft.HorizonDb/clusters`, already registered)
  - Bicep scopes: readable ResourceGroup; writable ResourceGroup
- **provider-or-resource-operation:** **Yes** — Yes, if resolved by registering the resource; set the segment to `privateEndpointConnections` (the default from the model name would be `privateEndpointConnectionResources`); add `@parentResource(Cluster)`.
  - [PORO-0F09BF608426EE6B](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/horizondb/resource-manager/Microsoft.HorizonDb/HorizonDb/private-endpoint-connections.tsp#L27) `unregistered-resource` on PUT `approveOrReject`
  - [PORO-0F78A0BFC6F1673B](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/horizondb/resource-manager/Microsoft.HorizonDb/HorizonDb/private-endpoint-connections.tsp#L20) `unregistered-resource` on GET `list`
  - [PORO-B570CB6623D1A06E](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/horizondb/resource-manager/Microsoft.HorizonDb/HorizonDb/private-endpoint-connections.tsp#L35) `unregistered-resource` on DELETE `delete`
  - [PORO-DA074789C53FAE82](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/horizondb/resource-manager/Microsoft.HorizonDb/HorizonDb/private-endpoint-connections.tsp#L14) `unregistered-resource` on GET `get`
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HorizonDb/clusters/{clusterName}/privateEndpointConnections/{privateEndpointConnectionName}` — `get` ([Microsoft.HorizonDb/HorizonDb/private-endpoint-connections.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/horizondb/resource-manager/Microsoft.HorizonDb/HorizonDb/private-endpoint-connections.tsp#L14)), resolved as **not in resolver output**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HorizonDb/clusters/{clusterName}/privateEndpointConnections` — `list` ([Microsoft.HorizonDb/HorizonDb/private-endpoint-connections.tsp:20](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/horizondb/resource-manager/Microsoft.HorizonDb/HorizonDb/private-endpoint-connections.tsp#L20)), resolved as **not in resolver output**
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HorizonDb/clusters/{clusterName}/privateEndpointConnections/{privateEndpointConnectionName}` — `approveOrReject` ([Microsoft.HorizonDb/HorizonDb/private-endpoint-connections.tsp:27](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/horizondb/resource-manager/Microsoft.HorizonDb/HorizonDb/private-endpoint-connections.tsp#L27)), resolved as **not in resolver output**
  - DELETE `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HorizonDb/clusters/{clusterName}/privateEndpointConnections/{privateEndpointConnectionName}` — `delete` ([Microsoft.HorizonDb/HorizonDb/private-endpoint-connections.tsp:35](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/horizondb/resource-manager/Microsoft.HorizonDb/HorizonDb/private-endpoint-connections.tsp#L35)), resolved as **not in resolver output**
- **Bicep:** [horizondb_0/microsoft.horizondb/2026-10-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/horizondb_0/microsoft.horizondb/2026-10-01-preview/types.md)

<a id="version-not-in-typespec"></a>
## Bicep api-versions not in TypeSpec (1)

<a id="version-not-in-typespec-2"></a>
#### 2. Bicep api-versions not in TypeSpec

- **Fix type:** [Bicep api-versions not in TypeSpec](../fix-guide.md#version-not-in-typespec) · size —
- **TypeSpec:** [horizondb/resource-manager/Microsoft.HorizonDb/HorizonDb](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/horizondb/resource-manager/Microsoft.HorizonDb/HorizonDb) · **Bicep folder:** [horizondb_0](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/horizondb_0)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2026-01-20-preview, 2026-05-01-preview
- **Problem:** 2/3 bicep api-versions have no TypeSpec version: 2026-01-20-preview, 2026-05-01-preview
- **Fix:** None in TypeSpec: these versions remain swagger-generated (hybrid generation).
