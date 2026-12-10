# storagecache › Microsoft.StorageCache/StorageCache

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/storagecache/resource-manager/Microsoft.StorageCache/StorageCache](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/storagecache/resource-manager/Microsoft.StorageCache/StorageCache)
- **Bicep folders:** `storagecache`
- **TypeSpec issues:** 2 (2 needing work) · **complexity:** 🟢 simple · **via PORO:** 0 fixed, 0 related, 0 rule gap · **Bicep-specific:** 2
- **Other issues (library, emitter, missing resources; no spec change):** 1

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [list* function not a resource action](#list-function) | 2 | 🟢 simple |
| [Bicep api-versions not in TypeSpec](#version-not-in-typespec) | 1 | — |

<a id="list-function"></a>
## list* function not a resource action (2)

<a id="list-function-1"></a>
#### 1. `Microsoft.StorageCache`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · size 🟢 simple
- **TypeSpec:** [storagecache/resource-manager/Microsoft.StorageCache/StorageCache](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/storagecache/resource-manager/Microsoft.StorageCache/StorageCache) · [Microsoft.StorageCache/StorageCache/routes.tsp:25](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/storagecache/resource-manager/Microsoft.StorageCache/StorageCache/routes.tsp#L25) · **Bicep folder:** [storagecache](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/storagecache)
- **Verdict:** TypeSpec encoding (API-neutral) — ARM operation declared at namespace scope, outside any interface · cause: ARM operation declared at namespace scope, outside any interface (`use-interface` (exists; suppressed in these specs))
  - POST `Microsoft.StorageCache/checkAmlFSSubnets` is declared at namespace scope (no interface; `use-interface` suppressed), and resolveArmResources drops it. Interface-declared provider actions in the same spec are returned.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2026-01-01, 2026-08-01
- **Problem:** Bicep function `checkAmlFSSubnets` on `Microsoft.StorageCache`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** The POST is declared directly in the namespace, not in an interface, and resolveArmResources only considers operations in interfaces. Move it into an interface (e.g. the provider's operations interface) as `ArmProviderActionSync<>`.
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/providers/Microsoft.StorageCache/checkAmlFSSubnets` — `checkAmlFSSubnets` ([Microsoft.StorageCache/StorageCache/routes.tsp:25](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/storagecache/resource-manager/Microsoft.StorageCache/StorageCache/routes.tsp#L25)), resolved as **not in resolver output**
- **Bicep:** [storagecache/microsoft.storagecache/2026-01-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/storagecache/microsoft.storagecache/2026-01-01/types.md) · [storagecache/microsoft.storagecache/2026-08-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/storagecache/microsoft.storagecache/2026-08-01/types.md)

<a id="list-function-2"></a>
#### 2. `Microsoft.StorageCache`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · size 🟢 simple
- **TypeSpec:** [storagecache/resource-manager/Microsoft.StorageCache/StorageCache](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/storagecache/resource-manager/Microsoft.StorageCache/StorageCache) · [Microsoft.StorageCache/StorageCache/routes.tsp:41](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/storagecache/resource-manager/Microsoft.StorageCache/StorageCache/routes.tsp#L41) · **Bicep folder:** [storagecache](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/storagecache)
- **Verdict:** TypeSpec encoding (API-neutral) — ARM operation declared at namespace scope, outside any interface · cause: ARM operation declared at namespace scope, outside any interface (`use-interface` (exists; suppressed in these specs))
  - POST `Microsoft.StorageCache/getRequiredAmlFSSubnetsSize` is declared at namespace scope (no interface; `use-interface` suppressed), and resolveArmResources drops it. Interface-declared provider actions in the same spec are returned.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2026-01-01, 2026-08-01
- **Problem:** Bicep function `getRequiredAmlFSSubnetsSize` on `Microsoft.StorageCache`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** The POST is declared directly in the namespace, not in an interface, and resolveArmResources only considers operations in interfaces. Move it into an interface (e.g. the provider's operations interface) as `ArmProviderActionSync<>`.
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/providers/Microsoft.StorageCache/getRequiredAmlFSSubnetsSize` — `getRequiredAmlFSSubnetsSize` ([Microsoft.StorageCache/StorageCache/routes.tsp:41](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/storagecache/resource-manager/Microsoft.StorageCache/StorageCache/routes.tsp#L41)), resolved as **not in resolver output**
- **Bicep:** [storagecache/microsoft.storagecache/2026-01-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/storagecache/microsoft.storagecache/2026-01-01/types.md) · [storagecache/microsoft.storagecache/2026-08-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/storagecache/microsoft.storagecache/2026-08-01/types.md)

<a id="version-not-in-typespec"></a>
## Bicep api-versions not in TypeSpec (1)

<a id="version-not-in-typespec-3"></a>
#### 3. Bicep api-versions not in TypeSpec

- **Fix type:** [Bicep api-versions not in TypeSpec](../fix-guide.md#version-not-in-typespec) · size —
- **TypeSpec:** [storagecache/resource-manager/Microsoft.StorageCache/StorageCache](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/storagecache/resource-manager/Microsoft.StorageCache/StorageCache) · **Bicep folder:** [storagecache](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/storagecache)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2019-08-01-preview, 2019-11-01, 2020-03-01, 2020-10-01, 2021-03-01, 2021-05-01, 2021-09-01, 2022-01-01, 2022-05-01, 2023-01-01, 2023-03-01-preview, 2023-05-01, 2023-11-01-preview, 2024-03-01, 2024-07-01, 2025-07-01
- **Problem:** 16/18 bicep api-versions have no TypeSpec version: 2019-08-01-preview, 2019-11-01, 2020-03-01, 2020-10-01, 2021-03-01, 2021-05-01, 2021-09-01, 2022-01-01, 2022-05-01, 2023-01-01, 2023-03-01-preview, 2023-05-01, 2023-11-01-preview, 2024-03-01, 2024-07-01, 2025-07-01
- **Fix:** None in TypeSpec: these versions remain swagger-generated (hybrid generation).
