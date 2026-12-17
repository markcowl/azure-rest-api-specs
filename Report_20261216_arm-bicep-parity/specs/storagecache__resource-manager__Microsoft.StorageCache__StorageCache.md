# storagecache › Microsoft.StorageCache/StorageCache

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/storagecache/resource-manager/Microsoft.StorageCache/StorageCache](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/storagecache/resource-manager/Microsoft.StorageCache/StorageCache)
- **Bicep folders:** `storagecache`
- **TypeSpec issues:** 0 (0 needing work) · **complexity:** — · **via PORO:** 0 fixed, 0 related, 0 rule gap · **Bicep-specific:** 0
- **Other issues (library, emitter, missing resources; no spec change):** 1

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Bicep api-versions not in TypeSpec](#version-not-in-typespec) | 1 | — |

<a id="version-not-in-typespec"></a>
## Bicep api-versions not in TypeSpec (1)

<a id="version-not-in-typespec-1"></a>
#### 1. Bicep api-versions not in TypeSpec

- **Fix type:** [Bicep api-versions not in TypeSpec](../fix-guide.md#version-not-in-typespec) · size —
- **TypeSpec:** [storagecache/resource-manager/Microsoft.StorageCache/StorageCache](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/storagecache/resource-manager/Microsoft.StorageCache/StorageCache) · **Bicep folder:** [storagecache](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/storagecache)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2019-08-01-preview, 2019-11-01, 2020-03-01, 2020-10-01, 2021-03-01, 2021-05-01, 2021-09-01, 2022-01-01, 2022-05-01, 2023-01-01, 2023-03-01-preview, 2023-05-01, 2023-11-01-preview, 2024-03-01, 2024-07-01, 2025-07-01
- **Problem:** 16/18 bicep api-versions have no TypeSpec version: 2019-08-01-preview, 2019-11-01, 2020-03-01, 2020-10-01, 2021-03-01, 2021-05-01, 2021-09-01, 2022-01-01, 2022-05-01, 2023-01-01, 2023-03-01-preview, 2023-05-01, 2023-11-01-preview, 2024-03-01, 2024-07-01, 2025-07-01
- **Fix:** None in TypeSpec: these versions remain swagger-generated (hybrid generation).
