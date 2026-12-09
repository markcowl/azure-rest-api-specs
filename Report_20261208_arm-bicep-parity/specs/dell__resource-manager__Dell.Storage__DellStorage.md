# dell › Dell.Storage/DellStorage

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/dell/resource-manager/Dell.Storage/DellStorage](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/dell/resource-manager/Dell.Storage/DellStorage)
- **Bicep folders:** `dell_0`, `dell_1`
- **Issues:** 1 · **estimated effort:** 3 h

| Fix type | Issues | Effort |
| --- | --- | --- |
| [Register an unregistered resource](#register-resource) | 1 | 3 h |

<a id="register-resource"></a>
## Register an unregistered resource (1)

<a id="register-resource-1"></a>
#### 1. `Dell.Storage/filesystems`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · effort ≈ 3 h
- **Bicep api-versions:** 2025-03-21, 2025-03-21-preview
- **Problem:** TypeSpec declares GET `get`, PUT `createOrUpdate` for `Dell.Storage/filesystems`, but as not attached to any resource; resolveArmResources returns no resource of this type.
- **Fix:** Register the response model as an ARM resource and declare these operations with ARM resource operation templates on its interface; the model already declares `@segment("filesystems")` ✓ (see registration details).
- **Registration details:**
  - Resource model: `LiftrBase.Storage.FileSystemResource` ([Dell.Storage/DellStorage/LiftrBase.Storage/main.tsp:204](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/dell/resource-manager/Dell.Storage/DellStorage/LiftrBase.Storage/main.tsp#L204))
  - Base: TrackedResource; resource-group scoped
  - Type segment: the model already declares `filesystems`, which matches Bicep ✓
  - Key: the model already declares `filesystemName`, matching the path parameter ✓
  - Bicep scopes: readable ResourceGroup; writable ResourceGroup
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Dell.Storage/filesystems/{filesystemName}` — `get` ([Dell.Storage/DellStorage/main.tsp:53](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/dell/resource-manager/Dell.Storage/DellStorage/main.tsp#L53)), resolved as **not in resolver output**
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Dell.Storage/filesystems/{filesystemName}` — `createOrUpdate` ([Dell.Storage/DellStorage/main.tsp:58](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/dell/resource-manager/Dell.Storage/DellStorage/main.tsp#L58)), resolved as **not in resolver output**
  - PATCH `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Dell.Storage/filesystems/{filesystemName}` — `update` ([Dell.Storage/DellStorage/main.tsp:64](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/dell/resource-manager/Dell.Storage/DellStorage/main.tsp#L64)), resolved as **not in resolver output**
  - DELETE `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Dell.Storage/filesystems/{filesystemName}` — `delete` ([Dell.Storage/DellStorage/main.tsp:72](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/dell/resource-manager/Dell.Storage/DellStorage/main.tsp#L72)), resolved as **not in resolver output**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Dell.Storage/filesystems` — `listByResourceGroup` ([Dell.Storage/DellStorage/main.tsp:77](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/dell/resource-manager/Dell.Storage/DellStorage/main.tsp#L77)), resolved as **not in resolver output**
  - GET `/subscriptions/{subscriptionId}/providers/Dell.Storage/filesystems` — `listBySubscription` ([Dell.Storage/DellStorage/main.tsp:82](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/dell/resource-manager/Dell.Storage/DellStorage/main.tsp#L82)), resolved as **not in resolver output**
- **Bicep:** [dell_0/dell.storage/2025-03-21-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/dell_0/dell.storage/2025-03-21-preview/types.md) · [dell_0/dell.storage/2025-03-21](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/dell_0/dell.storage/2025-03-21/types.md)
