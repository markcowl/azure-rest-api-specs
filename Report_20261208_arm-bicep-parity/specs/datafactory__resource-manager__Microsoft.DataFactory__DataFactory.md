# datafactory › Microsoft.DataFactory/DataFactory

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory)
- **Bicep folders:** `datafactory`
- **TypeSpec issues:** 5 (5 needing work) · **complexity:** 🟡 moderate · **via PORO:** 0 fixed, 0 related, 0 rule gap · **Bicep-specific:** 5
- **Other issues (library, emitter, missing resources; no spec change):** 1

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Action attached to an ancestor resource (path has an unmodeled resource)](#generator-function-owner) | 5 | 🟡 moderate |
| [Bicep api-versions not in TypeSpec](#version-not-in-typespec) | 1 | — |

<a id="generator-function-owner"></a>
## Action attached to an ancestor resource (path has an unmodeled resource) (5)

<a id="generator-function-owner-1"></a>
#### 1. `Microsoft.DataFactory/factories/integrationRuntimes/nodes`

- **Fix type:** [Action attached to an ancestor resource (path has an unmodeled resource)](../fix-guide.md#generator-function-owner) · size 🟡 moderate
- **TypeSpec:** [datafactory/resource-manager/Microsoft.DataFactory/DataFactory](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory) · [Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp:371](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L371) · **Bicep folder:** [datafactory](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/datafactory)
- **Verdict:** TypeSpec encoding (API-neutral) — The action is attached to an ancestor resource; Bicep attaches it to the type parsed from the action path, which TypeSpec does not model as a resource. · cause: Action path has resource segments between the decorated resource and the action (proposed: action-path-matches-resource)
  - POST `Microsoft.DataFactory/factories/{factoryName}/integrationRuntimes/{integrationRuntimeName}/nodes/{nodeName}/ipAddress` is an action on `IntegrationRuntimeResource` (`Microsoft.DataFactory/factories/{factoryName}/integrationRuntimes/{integrationRuntimeName}`), but the action path has extra segments `/nodes/{nodeName}` that are not modeled as a resource.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2018-06-01
- **Problem:** Bicep function `ipAddress` on `Microsoft.DataFactory/factories/integrationRuntimes/nodes`: the POST exists in TypeSpec but is an action on `Microsoft.DataFactory/factories/integrationRuntimes`.
- **Fix:** Generator mapping: attach Bicep functions to the type parsed from the action's path (`Microsoft.DataFactory/factories/integrationRuntimes/nodes`, not a Bicep resource), not to the resource whose interface declares the action (`Microsoft.DataFactory/factories/integrationRuntimes`).
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/integrationRuntimes/{integrationRuntimeName}/nodes/{nodeName}/ipAddress` — `getIpAddress` ([Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp:371](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L371)), resolved as `Microsoft.DataFactory/factories/integrationRuntimes`
- **Bicep:** [datafactory/microsoft.datafactory/2018-06-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/datafactory/microsoft.datafactory/2018-06-01/types.md)

<a id="generator-function-owner-2"></a>
#### 2. `Microsoft.DataFactory/factories/pipelineruns`

- **Fix type:** [Action attached to an ancestor resource (path has an unmodeled resource)](../fix-guide.md#generator-function-owner) · size 🟡 moderate
- **TypeSpec:** [datafactory/resource-manager/Microsoft.DataFactory/DataFactory](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory) · [Microsoft.DataFactory/DataFactory/Factory.tsp:226](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L226) · **Bicep folder:** [datafactory](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/datafactory)
- **Verdict:** TypeSpec encoding (API-neutral) — The action is attached to an ancestor resource; Bicep attaches it to the type parsed from the action path, which TypeSpec does not model as a resource. · cause: Action path has resource segments between the decorated resource and the action (proposed: action-path-matches-resource)
  - POST `Microsoft.DataFactory/factories/{factoryName}/pipelineruns/{runId}/cancel` is an action on `Factory` (`Microsoft.DataFactory/factories/{factoryName}`), but the action path has extra segments `/pipelineruns/{runId}` that are not modeled as a resource.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2018-06-01
- **Problem:** Bicep function `cancel` on `Microsoft.DataFactory/factories/pipelineruns`: the POST exists in TypeSpec but is an action on `Microsoft.DataFactory/factories`.
- **Fix:** Generator mapping: attach Bicep functions to the type parsed from the action's path (`Microsoft.DataFactory/factories/pipelineruns`, not a Bicep resource), not to the resource whose interface declares the action (`Microsoft.DataFactory/factories`).
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/pipelineruns/{runId}/cancel` — `cancel` ([Microsoft.DataFactory/DataFactory/Factory.tsp:226](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L226)), resolved as `Microsoft.DataFactory/factories`
- **Bicep:** [datafactory/microsoft.datafactory/2018-06-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/datafactory/microsoft.datafactory/2018-06-01/types.md)

<a id="generator-function-owner-3"></a>
#### 3. `Microsoft.DataFactory/factories/pipelineruns`

- **Fix type:** [Action attached to an ancestor resource (path has an unmodeled resource)](../fix-guide.md#generator-function-owner) · size 🟡 moderate
- **TypeSpec:** [datafactory/resource-manager/Microsoft.DataFactory/DataFactory](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory) · [Microsoft.DataFactory/DataFactory/Factory.tsp:252](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L252) · **Bicep folder:** [datafactory](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/datafactory)
- **Verdict:** TypeSpec encoding (API-neutral) — The action is attached to an ancestor resource; Bicep attaches it to the type parsed from the action path, which TypeSpec does not model as a resource. · cause: Action path has resource segments between the decorated resource and the action (proposed: action-path-matches-resource)
  - POST `Microsoft.DataFactory/factories/{factoryName}/pipelineruns/{runId}/queryActivityruns` is an action on `Factory` (`Microsoft.DataFactory/factories/{factoryName}`), but the action path has extra segments `/pipelineruns/{runId}` that are not modeled as a resource.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2018-06-01
- **Problem:** Bicep function `queryActivityruns` on `Microsoft.DataFactory/factories/pipelineruns`: the POST exists in TypeSpec but is an action on `Microsoft.DataFactory/factories`.
- **Fix:** Generator mapping: attach Bicep functions to the type parsed from the action's path (`Microsoft.DataFactory/factories/pipelineruns`, not a Bicep resource), not to the resource whose interface declares the action (`Microsoft.DataFactory/factories`).
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/pipelineruns/{runId}/queryActivityruns` — `queryByPipelineRun` ([Microsoft.DataFactory/DataFactory/Factory.tsp:252](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L252)), resolved as `Microsoft.DataFactory/factories`
- **Bicep:** [datafactory/microsoft.datafactory/2018-06-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/datafactory/microsoft.datafactory/2018-06-01/types.md)

<a id="generator-function-owner-4"></a>
#### 4. `Microsoft.DataFactory/factories/triggers/triggerRuns`

- **Fix type:** [Action attached to an ancestor resource (path has an unmodeled resource)](../fix-guide.md#generator-function-owner) · size 🟡 moderate
- **TypeSpec:** [datafactory/resource-manager/Microsoft.DataFactory/DataFactory](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory) · [Microsoft.DataFactory/DataFactory/TriggerResource.tsp:197](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/TriggerResource.tsp#L197) · **Bicep folder:** [datafactory](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/datafactory)
- **Verdict:** TypeSpec encoding (API-neutral) — The action is attached to an ancestor resource; Bicep attaches it to the type parsed from the action path, which TypeSpec does not model as a resource. · cause: Action path has resource segments between the decorated resource and the action (proposed: action-path-matches-resource)
  - POST `Microsoft.DataFactory/factories/{factoryName}/triggers/{triggerName}/triggerRuns/{runId}/cancel` is an action on `TriggerResource` (`Microsoft.DataFactory/factories/{factoryName}/triggers/{triggerName}`), but the action path has extra segments `/triggerRuns/{runId}` that are not modeled as a resource.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2018-06-01
- **Problem:** Bicep function `cancel` on `Microsoft.DataFactory/factories/triggers/triggerRuns`: the POST exists in TypeSpec but is an action on `Microsoft.DataFactory/factories/triggers`.
- **Fix:** Generator mapping: attach Bicep functions to the type parsed from the action's path (`Microsoft.DataFactory/factories/triggers/triggerRuns`, not a Bicep resource), not to the resource whose interface declares the action (`Microsoft.DataFactory/factories/triggers`).
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/triggers/{triggerName}/triggerRuns/{runId}/cancel` — `cancel` ([Microsoft.DataFactory/DataFactory/TriggerResource.tsp:197](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/TriggerResource.tsp#L197)), resolved as `Microsoft.DataFactory/factories/triggers`
- **Bicep:** [datafactory/microsoft.datafactory/2018-06-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/datafactory/microsoft.datafactory/2018-06-01/types.md)

<a id="generator-function-owner-5"></a>
#### 5. `Microsoft.DataFactory/factories/triggers/triggerRuns`

- **Fix type:** [Action attached to an ancestor resource (path has an unmodeled resource)](../fix-guide.md#generator-function-owner) · size 🟡 moderate
- **TypeSpec:** [datafactory/resource-manager/Microsoft.DataFactory/DataFactory](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory) · [Microsoft.DataFactory/DataFactory/TriggerResource.tsp:178](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/TriggerResource.tsp#L178) · **Bicep folder:** [datafactory](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/datafactory)
- **Verdict:** TypeSpec encoding (API-neutral) — The action is attached to an ancestor resource; Bicep attaches it to the type parsed from the action path, which TypeSpec does not model as a resource. · cause: Action path has resource segments between the decorated resource and the action (proposed: action-path-matches-resource)
  - POST `Microsoft.DataFactory/factories/{factoryName}/triggers/{triggerName}/triggerRuns/{runId}/rerun` is an action on `TriggerResource` (`Microsoft.DataFactory/factories/{factoryName}/triggers/{triggerName}`), but the action path has extra segments `/triggerRuns/{runId}` that are not modeled as a resource.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2018-06-01
- **Problem:** Bicep function `rerun` on `Microsoft.DataFactory/factories/triggers/triggerRuns`: the POST exists in TypeSpec but is an action on `Microsoft.DataFactory/factories/triggers`.
- **Fix:** Generator mapping: attach Bicep functions to the type parsed from the action's path (`Microsoft.DataFactory/factories/triggers/triggerRuns`, not a Bicep resource), not to the resource whose interface declares the action (`Microsoft.DataFactory/factories/triggers`).
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/triggers/{triggerName}/triggerRuns/{runId}/rerun` — `rerun` ([Microsoft.DataFactory/DataFactory/TriggerResource.tsp:178](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/TriggerResource.tsp#L178)), resolved as `Microsoft.DataFactory/factories/triggers`
- **Bicep:** [datafactory/microsoft.datafactory/2018-06-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/datafactory/microsoft.datafactory/2018-06-01/types.md)

<a id="version-not-in-typespec"></a>
## Bicep api-versions not in TypeSpec (1)

<a id="version-not-in-typespec-6"></a>
#### 6. Bicep api-versions not in TypeSpec

- **Fix type:** [Bicep api-versions not in TypeSpec](../fix-guide.md#version-not-in-typespec) · size —
- **TypeSpec:** [datafactory/resource-manager/Microsoft.DataFactory/DataFactory](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory) · **Bicep folder:** [datafactory](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/datafactory)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2017-09-01-preview
- **Problem:** 1/2 bicep api-versions have no TypeSpec version: 2017-09-01-preview
- **Fix:** None in TypeSpec: these versions remain swagger-generated (hybrid generation).
