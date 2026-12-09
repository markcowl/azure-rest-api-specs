# recoveryservicesdatareplication › Microsoft.DataReplication/DataReplication

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/recoveryservicesdatareplication/resource-manager/Microsoft.DataReplication/DataReplication](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/recoveryservicesdatareplication/resource-manager/Microsoft.DataReplication/DataReplication)
- **Bicep folders:** `recoveryservicesdatareplication`
- **Issues:** 1 · **estimated effort:** 1 h

| Fix type | Issues | Effort |
| --- | --- | --- |
| [list* function not a resource action](#list-function) | 1 | 1 h |

<a id="list-function"></a>
## list* function not a resource action (1)

<a id="list-function-1"></a>
#### 1. `Microsoft.DataReplication/deployments`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · effort ≈ 1 h
- **Bicep api-versions:** 2024-09-01, 2026-05-01
- **Problem:** Bicep function `preflight` on `Microsoft.DataReplication/deployments`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Declare the POST on `Microsoft.DataReplication/deployments`'s `@armResourceOperations` interface with `ArmResourceActionSync<>` (or `@armResourceAction`) so it becomes a resource action.
- **provider-or-resource-operation:** **Unknown** — Unknown: `Microsoft.DataReplication/deployments` is not a Bicep resource in these versions, so even as a resource action on `Microsoft.DataReplication/deployments` the generator would need the generator-function-owner rule (attach functions by path type) to emit `preflight`.
  - [PORO-96C7F5664C470914](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/recoveryservicesdatareplication/resource-manager/Microsoft.DataReplication/DataReplication/routes.tsp#L47) `unregistered-resource` on POST `post`
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataReplication/deployments/{deploymentId}/preflight` — `post` ([Microsoft.DataReplication/DataReplication/routes.tsp:47](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/recoveryservicesdatareplication/resource-manager/Microsoft.DataReplication/DataReplication/routes.tsp#L47)), resolved as **not in resolver output**
- **Bicep:** [recoveryservicesdatareplication/microsoft.datareplication/2024-09-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservicesdatareplication/microsoft.datareplication/2024-09-01/types.md) · [recoveryservicesdatareplication/microsoft.datareplication/2026-05-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservicesdatareplication/microsoft.datareplication/2026-05-01/types.md)
