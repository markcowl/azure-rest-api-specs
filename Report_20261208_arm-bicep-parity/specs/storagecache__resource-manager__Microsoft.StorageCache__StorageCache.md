# storagecache › Microsoft.StorageCache/StorageCache

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/storagecache/resource-manager/Microsoft.StorageCache/StorageCache](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/storagecache/resource-manager/Microsoft.StorageCache/StorageCache)
- **Bicep folders:** `storagecache`
- **Issues:** 2 · **estimated effort:** 2 h

| Fix type | Issues | Effort |
| --- | --- | --- |
| [list* function not a resource action](#list-function) | 2 | 2 h |

<a id="list-function"></a>
## list* function not a resource action (2)

<a id="list-function-1"></a>
#### 1. `Microsoft.StorageCache`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · effort ≈ 1 h
- **Bicep api-versions:** 2026-01-01, 2026-08-01
- **Problem:** Bicep function `checkAmlFSSubnets` on `Microsoft.StorageCache`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** The POST is declared directly in the namespace, not in an interface, and resolveArmResources only considers operations in interfaces. Move it into an interface (e.g. the provider's operations interface) as `ArmProviderActionSync<>`.
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/providers/Microsoft.StorageCache/checkAmlFSSubnets` — `checkAmlFSSubnets` ([Microsoft.StorageCache/StorageCache/routes.tsp:25](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/storagecache/resource-manager/Microsoft.StorageCache/StorageCache/routes.tsp#L25)), resolved as **not in resolver output**
- **Bicep:** [storagecache/microsoft.storagecache/2026-01-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/storagecache/microsoft.storagecache/2026-01-01/types.md) · [storagecache/microsoft.storagecache/2026-08-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/storagecache/microsoft.storagecache/2026-08-01/types.md)

<a id="list-function-2"></a>
#### 2. `Microsoft.StorageCache`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · effort ≈ 1 h
- **Bicep api-versions:** 2026-01-01, 2026-08-01
- **Problem:** Bicep function `getRequiredAmlFSSubnetsSize` on `Microsoft.StorageCache`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** The POST is declared directly in the namespace, not in an interface, and resolveArmResources only considers operations in interfaces. Move it into an interface (e.g. the provider's operations interface) as `ArmProviderActionSync<>`.
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/providers/Microsoft.StorageCache/getRequiredAmlFSSubnetsSize` — `getRequiredAmlFSSubnetsSize` ([Microsoft.StorageCache/StorageCache/routes.tsp:41](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/storagecache/resource-manager/Microsoft.StorageCache/StorageCache/routes.tsp#L41)), resolved as **not in resolver output**
- **Bicep:** [storagecache/microsoft.storagecache/2026-01-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/storagecache/microsoft.storagecache/2026-01-01/types.md) · [storagecache/microsoft.storagecache/2026-08-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/storagecache/microsoft.storagecache/2026-08-01/types.md)
