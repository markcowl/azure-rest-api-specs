# eventgrid › Microsoft.EventGrid/EventGrid

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/eventgrid/resource-manager/Microsoft.EventGrid/EventGrid](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/eventgrid/resource-manager/Microsoft.EventGrid/EventGrid)
- **Bicep folders:** `eventgrid`
- **TypeSpec issues:** 0 (0 needing work) · **complexity:** — · **via PORO:** 0 fixed, 0 related, 0 rule gap · **Bicep-specific:** 0
- **Library issues (no spec change):** 1

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Resource type segment is an enum-valued path parameter (needs library/emitter design)](#parameterized-type) | 1 | 🔴 complex |

<a id="parameterized-type"></a>
## Resource type segment is an enum-valued path parameter (needs library/emitter design) (1)

<a id="parameterized-type-1"></a>
#### 1. `Microsoft.EventGrid/{parentType}/privateEndpointConnections`

- **Fix type:** [Resource type segment is an enum-valued path parameter (needs library/emitter design)](../fix-guide.md#parameterized-type) · size 🔴 complex
- **Verdict:** Library / emitter design needed — Resource type segment is an enum-valued path parameter; Bicep expands one type per enum value. · **needs consultation:** Library fixes (typespec-azure-resource-manager) · tracked in [Azure/typespec-azure#6317](https://github.com/Azure/typespec-azure/issues/6317)
- **Bicep api-versions:** *
- **Problem:** TypeSpec declares GET `get`, PUT `update`, DELETE `delete` on `Microsoft.EventGrid/{parentType}/privateEndpointConnections`, where the resource type segment privateEndpointConnections is a path parameter. resolveArmResources does not return any resource for these operations, so the Bicep type(s) `Microsoft.EventGrid/domains/privateEndpointConnections`, `Microsoft.EventGrid/namespaces/privateEndpointConnections`, `Microsoft.EventGrid/partnerNamespaces/privateEndpointConnections`, `Microsoft.EventGrid/topics/privateEndpointConnections` have no resource in any version Bicep compares against this project (latent: Bicep has these types in other versions). The provider-or-resource-operation rule does not flag these operations.
- **Fix:** Either model each literal value as its own ARM resource (a model per value with `@segment("<value>")`, sharing a base model and interface template), or add ARM library support for a resource whose type segment is an enum-valued parameter and have resolveArmResources expand it. Decide the approach once for the provider before changing specs.
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/{parentType}/{parentName}/privateEndpointConnections/{privateEndpointConnectionName}` — `get` ([Microsoft.EventGrid/EventGrid/PrivateEndpointConnection.tsp:57](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/eventgrid/resource-manager/Microsoft.EventGrid/EventGrid/PrivateEndpointConnection.tsp#L57)), resolved as **not in resolver output**
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/{parentType}/{parentName}/privateEndpointConnections/{privateEndpointConnectionName}` — `update` ([Microsoft.EventGrid/EventGrid/PrivateEndpointConnection.tsp:76](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/eventgrid/resource-manager/Microsoft.EventGrid/EventGrid/PrivateEndpointConnection.tsp#L76)), resolved as **not in resolver output**
  - DELETE `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/{parentType}/{parentName}/privateEndpointConnections/{privateEndpointConnectionName}` — `delete` ([Microsoft.EventGrid/EventGrid/PrivateEndpointConnection.tsp:104](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/eventgrid/resource-manager/Microsoft.EventGrid/EventGrid/PrivateEndpointConnection.tsp#L104)), resolved as **not in resolver output**
