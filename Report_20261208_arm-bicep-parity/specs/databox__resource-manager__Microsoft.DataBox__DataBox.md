# databox › Microsoft.DataBox/DataBox

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/databox/resource-manager/Microsoft.DataBox/DataBox](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/databox/resource-manager/Microsoft.DataBox/DataBox)
- **Bicep folders:** `databox`
- **Issues:** 1 · **estimated effort:** 1 h

| Fix type | Issues | Effort |
| --- | --- | --- |
| [list* function not a resource action](#list-function) | 1 | 1 h |

<a id="list-function"></a>
## list* function not a resource action (1)

<a id="list-function-1"></a>
#### 1. `Microsoft.DataBox/jobs`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · effort ≈ 1 h
- **Bicep api-versions:** 2025-07-01
- **Problem:** Bicep function `mitigate` on `Microsoft.DataBox/jobs`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** The POST is declared directly in the namespace, not in an interface, and resolveArmResources only considers operations in interfaces. Move it into `Microsoft.DataBox/jobs`'s `@armResourceOperations` interface as `ArmResourceActionSync<>`.
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBox/jobs/{jobName}/mitigate` — `mitigate` ([Microsoft.DataBox/DataBox/JobResource.tsp:181](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/databox/resource-manager/Microsoft.DataBox/DataBox/JobResource.tsp#L181)), resolved as **not in resolver output**
- **Bicep:** [databox/microsoft.databox/2025-07-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/databox/microsoft.databox/2025-07-01/types.md)
