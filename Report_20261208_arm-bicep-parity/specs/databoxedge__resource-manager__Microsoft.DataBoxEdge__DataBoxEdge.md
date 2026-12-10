# databoxedge › Microsoft.DataBoxEdge/DataBoxEdge

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/databoxedge/resource-manager/Microsoft.DataBoxEdge/DataBoxEdge](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/databoxedge/resource-manager/Microsoft.DataBoxEdge/DataBoxEdge)
- **Bicep folders:** `databoxedge`
- **TypeSpec issues:** 1 (1 needing work) · **complexity:** 🟡 moderate · **via PORO:** 0 fixed, 0 related, 0 rule gap · **Bicep-specific:** 1

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Action attached to an ancestor resource (path has an unmodeled resource)](#generator-function-owner) | 1 | 🟡 moderate |

<a id="generator-function-owner"></a>
## Action attached to an ancestor resource (path has an unmodeled resource) (1)

<a id="generator-function-owner-1"></a>
#### 1. `Microsoft.DataBoxEdge/dataBoxEdgeDevices/securitySettings`

- **Fix type:** [Action attached to an ancestor resource (path has an unmodeled resource)](../fix-guide.md#generator-function-owner) · size 🟡 moderate
- **Verdict:** TypeSpec encoding (API-neutral) — The action is attached to an ancestor resource; Bicep attaches it to the type parsed from the action path, which TypeSpec does not model as a resource. · cause: Action path has resource segments between the decorated resource and the action (proposed: action-path-matches-resource)
  - POST `Microsoft.DataBoxEdge/dataBoxEdgeDevices/{deviceName}/securitySettings/default/update` is an action on `DataBoxEdgeDevice` (`Microsoft.DataBoxEdge/dataBoxEdgeDevices/{deviceName}`), but the action path has extra segments `/securitySettings/default` that are not modeled as a resource.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2023-12-01
- **Problem:** Bicep function `update` on `Microsoft.DataBoxEdge/dataBoxEdgeDevices/securitySettings`: the POST exists in TypeSpec but is an action on `Microsoft.DataBoxEdge/dataBoxEdgeDevices`.
- **Fix:** Generator mapping: attach Bicep functions to the type parsed from the action's path (`Microsoft.DataBoxEdge/dataBoxEdgeDevices/securitySettings`, not a Bicep resource), not to the resource whose interface declares the action (`Microsoft.DataBoxEdge/dataBoxEdgeDevices`).
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBoxEdge/dataBoxEdgeDevices/{deviceName}/securitySettings/default/update` — `createOrUpdateSecuritySettings` ([Microsoft.DataBoxEdge/DataBoxEdge/DataBoxEdgeDevice.tsp:186](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/databoxedge/resource-manager/Microsoft.DataBoxEdge/DataBoxEdge/DataBoxEdgeDevice.tsp#L186)), resolved as `Microsoft.DataBoxEdge/dataBoxEdgeDevices`
- **Bicep:** [databoxedge/microsoft.databoxedge/2023-12-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/databoxedge/microsoft.databoxedge/2023-12-01/types.md)
