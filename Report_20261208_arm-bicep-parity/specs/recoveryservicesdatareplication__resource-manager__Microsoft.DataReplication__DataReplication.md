# recoveryservicesdatareplication › Microsoft.DataReplication/DataReplication

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/recoveryservicesdatareplication/resource-manager/Microsoft.DataReplication/DataReplication](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/recoveryservicesdatareplication/resource-manager/Microsoft.DataReplication/DataReplication)
- **Bicep folders:** `recoveryservicesdatareplication`
- **TypeSpec issues:** 1 (1 needing work) · **complexity:** 🟢 simple · **via PORO:** 0 fixed, 1 related, 0 rule gap · **Bicep-specific:** 0
- **Other issues (library, emitter, missing resources; no spec change):** 1

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [list* function not a resource action](#list-function) | 1 | 🟢 simple |
| [Bicep api-versions not in TypeSpec](#version-not-in-typespec) | 1 | — |

<a id="list-function"></a>
## list* function not a resource action (1)

<a id="list-function-1"></a>
#### 1. `Microsoft.DataReplication/deployments`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · size 🟢 simple
- **TypeSpec:** [recoveryservicesdatareplication/resource-manager/Microsoft.DataReplication/DataReplication](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/recoveryservicesdatareplication/resource-manager/Microsoft.DataReplication/DataReplication) · [Microsoft.DataReplication/DataReplication/routes.tsp:47](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/recoveryservicesdatareplication/resource-manager/Microsoft.DataReplication/DataReplication/routes.tsp#L47) · **Bicep folder:** [recoveryservicesdatareplication](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservicesdatareplication)
- **Verdict:** TypeSpec encoding (API-neutral) — Operation's resource model is not a registered ARM resource · cause: Operation's resource model is not a registered ARM resource (PORO `unregistered-resource` (#5842))
  - POST `Microsoft.DataReplication/deployments/{deploymentId}/preflight` names `DeploymentPreflightModel` as its resource, which is not a registered ARM resource in this project.
- **PORO:** ❔ related PORO violation, effect unknown
- **Bicep api-versions:** 2024-09-01, 2026-05-01
- **Problem:** Bicep function `preflight` on `Microsoft.DataReplication/deployments`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Declare the POST on `Microsoft.DataReplication/deployments`'s `@armResourceOperations` interface with `ArmResourceActionSync<>` (or `@armResourceAction`) so it becomes a resource action.
- **provider-or-resource-operation:** **Unknown** — Unknown: `Microsoft.DataReplication/deployments` is not a Bicep resource in these versions, so even as a resource action on `Microsoft.DataReplication/deployments` the generator would need the generator-function-owner rule (attach functions by path type) to emit `preflight`.
  - [PORO-96C7F5664C470914](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/recoveryservicesdatareplication/resource-manager/Microsoft.DataReplication/DataReplication/routes.tsp#L47) `unregistered-resource` on POST `post`
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataReplication/deployments/{deploymentId}/preflight` — `post` ([Microsoft.DataReplication/DataReplication/routes.tsp:47](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/recoveryservicesdatareplication/resource-manager/Microsoft.DataReplication/DataReplication/routes.tsp#L47)), resolved as **not in resolver output**
- **Bicep:** [recoveryservicesdatareplication/microsoft.datareplication/2024-09-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservicesdatareplication/microsoft.datareplication/2024-09-01/types.md) · [recoveryservicesdatareplication/microsoft.datareplication/2026-05-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservicesdatareplication/microsoft.datareplication/2026-05-01/types.md)

<a id="version-not-in-typespec"></a>
## Bicep api-versions not in TypeSpec (1)

<a id="version-not-in-typespec-2"></a>
#### 2. Bicep api-versions not in TypeSpec

- **Fix type:** [Bicep api-versions not in TypeSpec](../fix-guide.md#version-not-in-typespec) · size —
- **TypeSpec:** [recoveryservicesdatareplication/resource-manager/Microsoft.DataReplication/DataReplication](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/recoveryservicesdatareplication/resource-manager/Microsoft.DataReplication/DataReplication) · **Bicep folder:** [recoveryservicesdatareplication](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/recoveryservicesdatareplication)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2021-02-16-preview
- **Problem:** 1/3 bicep api-versions have no TypeSpec version: 2021-02-16-preview
- **Fix:** None in TypeSpec: these versions remain swagger-generated (hybrid generation).
