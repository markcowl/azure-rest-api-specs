# databoxedge › Microsoft.DataBoxEdge/DataBoxEdge

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/databoxedge/resource-manager/Microsoft.DataBoxEdge/DataBoxEdge](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/databoxedge/resource-manager/Microsoft.DataBoxEdge/DataBoxEdge)
- **Bicep folders:** `databoxedge`
- **TypeSpec issues:** 1 (1 needing work) · **complexity:** 🟡 moderate · **via PORO:** 0 fixed, 0 related, 0 rule gap · **Bicep-specific:** 1
- **Other issues (library, emitter, missing resources; no spec change):** 1

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Action attached to an ancestor resource (path has an unmodeled resource)](#generator-function-owner) | 1 | 🟡 moderate |
| [Bicep api-versions not in TypeSpec](#version-not-in-typespec) | 1 | — |

<a id="generator-function-owner"></a>
## Action attached to an ancestor resource (path has an unmodeled resource) (1)

<a id="generator-function-owner-1"></a>
#### 1. `Microsoft.DataBoxEdge/dataBoxEdgeDevices/securitySettings`

- **Fix type:** [Action attached to an ancestor resource (path has an unmodeled resource)](../fix-guide.md#generator-function-owner) · size 🟡 moderate
- **TypeSpec:** [databoxedge/resource-manager/Microsoft.DataBoxEdge/DataBoxEdge](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/databoxedge/resource-manager/Microsoft.DataBoxEdge/DataBoxEdge) · [Microsoft.DataBoxEdge/DataBoxEdge/DataBoxEdgeDevice.tsp:186](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/databoxedge/resource-manager/Microsoft.DataBoxEdge/DataBoxEdge/DataBoxEdgeDevice.tsp#L186) · **Bicep folder:** [databoxedge](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/databoxedge)
- **Verdict:** TypeSpec encoding (API-neutral) — The action is attached to an ancestor resource; Bicep attaches it to the type parsed from the action path, which TypeSpec does not model as a resource. · cause: Action path has resource segments between the decorated resource and the action (proposed: action-path-matches-resource)
  - POST `Microsoft.DataBoxEdge/dataBoxEdgeDevices/{deviceName}/securitySettings/default/update` is an action on `DataBoxEdgeDevice` (`Microsoft.DataBoxEdge/dataBoxEdgeDevices/{deviceName}`), but the action path has extra segments `/securitySettings/default` that are not modeled as a resource.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2023-12-01
- **Problem:** Bicep function `update` on `Microsoft.DataBoxEdge/dataBoxEdgeDevices/securitySettings`: the POST exists in TypeSpec but is an action on `Microsoft.DataBoxEdge/dataBoxEdgeDevices`.
- **Fix:** Generator mapping: attach Bicep functions to the type parsed from the action's path (`Microsoft.DataBoxEdge/dataBoxEdgeDevices/securitySettings`, not a Bicep resource), not to the resource whose interface declares the action (`Microsoft.DataBoxEdge/dataBoxEdgeDevices`).
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBoxEdge/dataBoxEdgeDevices/{deviceName}/securitySettings/default/update` — `createOrUpdateSecuritySettings` ([Microsoft.DataBoxEdge/DataBoxEdge/DataBoxEdgeDevice.tsp:186](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/databoxedge/resource-manager/Microsoft.DataBoxEdge/DataBoxEdge/DataBoxEdgeDevice.tsp#L186)), resolved as `Microsoft.DataBoxEdge/dataBoxEdgeDevices`
- **Bicep:** [databoxedge/microsoft.databoxedge/2023-12-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/databoxedge/microsoft.databoxedge/2023-12-01/types.md)

<a id="version-not-in-typespec"></a>
## Bicep api-versions not in TypeSpec (1)

<a id="version-not-in-typespec-2"></a>
#### 2. Bicep api-versions not in TypeSpec

- **Fix type:** [Bicep api-versions not in TypeSpec](../fix-guide.md#version-not-in-typespec) · size —
- **TypeSpec:** [databoxedge/resource-manager/Microsoft.DataBoxEdge/DataBoxEdge](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/databoxedge/resource-manager/Microsoft.DataBoxEdge/DataBoxEdge) · **Bicep folder:** [databoxedge](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/databoxedge)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2019-03-01, 2019-07-01, 2019-08-01, 2020-05-01-preview, 2020-09-01, 2020-09-01-preview, 2020-12-01, 2021-02-01, 2021-02-01-preview, 2021-06-01, 2021-06-01-preview, 2022-03-01, 2022-04-01-preview, 2022-12-01-preview, 2023-01-01-preview, 2023-07-01
- **Problem:** 16/17 bicep api-versions have no TypeSpec version: 2019-03-01, 2019-07-01, 2019-08-01, 2020-05-01-preview, 2020-09-01, 2020-09-01-preview, 2020-12-01, 2021-02-01, 2021-02-01-preview, 2021-06-01, 2021-06-01-preview, 2022-03-01, 2022-04-01-preview, 2022-12-01-preview, 2023-01-01-preview, 2023-07-01
- **Fix:** None in TypeSpec: these versions remain swagger-generated (hybrid generation).
