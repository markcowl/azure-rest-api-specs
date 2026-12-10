# dell › Dell.Storage/DellStorage

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/dell/resource-manager/Dell.Storage/DellStorage](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/dell/resource-manager/Dell.Storage/DellStorage)
- **Bicep folders:** `dell_0`, `dell_1`
- **TypeSpec issues:** 0 (0 needing work) · **complexity:** — · **via PORO:** 0 fixed, 0 related, 0 rule gap · **Bicep-specific:** 0
- **Other issues (library, emitter, missing resources; no spec change):** 1

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [TypeSpec registers no resources: Bicep generates from swagger](#swagger-fallback) | 1 | — |

<a id="swagger-fallback"></a>
## TypeSpec registers no resources: Bicep generates from swagger (1)

<a id="swagger-fallback-1"></a>
#### 1. TypeSpec registers no resources: Bicep generates from swagger

- **Fix type:** [TypeSpec registers no resources: Bicep generates from swagger](../fix-guide.md#swagger-fallback) · size —
- **TypeSpec:** [dell/resource-manager/Dell.Storage/DellStorage](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/dell/resource-manager/Dell.Storage/DellStorage) · [Dell.Storage/DellStorage/main.tsp:53](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/dell/resource-manager/Dell.Storage/DellStorage/main.tsp#L53) · **Bicep folder:** [dell_0](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/dell_0)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2025-03-21, 2025-03-21-preview
- **Problem:** TypeSpec registers no resources, so resolveArmResources returns nothing for the 2 Bicep resource types in this folder.
- **Fix:** None required for Bicep: when a TypeSpec project registers no resources, Bicep keeps generating from the swagger. To move it to metadata-based generation later, register each resource (fix the related provider-or-resource-operation violations).
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Dell.Storage/filesystems/{filesystemName}` — `get` ([Dell.Storage/DellStorage/main.tsp:53](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/dell/resource-manager/Dell.Storage/DellStorage/main.tsp#L53)), resolved as **not in resolver output**
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Dell.Storage/filesystems/{filesystemName}` — `createOrUpdate` ([Dell.Storage/DellStorage/main.tsp:58](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/dell/resource-manager/Dell.Storage/DellStorage/main.tsp#L58)), resolved as **not in resolver output**
  - PATCH `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Dell.Storage/filesystems/{filesystemName}` — `update` ([Dell.Storage/DellStorage/main.tsp:64](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/dell/resource-manager/Dell.Storage/DellStorage/main.tsp#L64)), resolved as **not in resolver output**
  - DELETE `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Dell.Storage/filesystems/{filesystemName}` — `delete` ([Dell.Storage/DellStorage/main.tsp:72](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/dell/resource-manager/Dell.Storage/DellStorage/main.tsp#L72)), resolved as **not in resolver output**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Dell.Storage/filesystems` — `listByResourceGroup` ([Dell.Storage/DellStorage/main.tsp:77](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/dell/resource-manager/Dell.Storage/DellStorage/main.tsp#L77)), resolved as **not in resolver output**
  - GET `/subscriptions/{subscriptionId}/providers/Dell.Storage/filesystems` — `listBySubscription` ([Dell.Storage/DellStorage/main.tsp:82](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/dell/resource-manager/Dell.Storage/DellStorage/main.tsp#L82)), resolved as **not in resolver output**
- **Bicep:** [dell_0/dell.storage/2025-03-21-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/dell_0/dell.storage/2025-03-21-preview/types.md) · [dell_0/dell.storage/2025-03-21](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/dell_0/dell.storage/2025-03-21/types.md)
