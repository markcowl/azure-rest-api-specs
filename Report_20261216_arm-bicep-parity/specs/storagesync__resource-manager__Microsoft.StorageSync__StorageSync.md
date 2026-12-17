# storagesync › Microsoft.StorageSync/StorageSync

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/storagesync/resource-manager/Microsoft.StorageSync/StorageSync](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/storagesync/resource-manager/Microsoft.StorageSync/StorageSync)
- **Bicep folders:** `storagesync`
- **TypeSpec issues:** 1 (1 needing work) · **complexity:** 🟡 moderate · **via PORO:** 0 fixed, 0 related, 0 rule gap · **Bicep-specific:** 1
- **Other issues (library, emitter, missing resources; no spec change):** 1

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Resource body properties differ](#properties) | 1 | 🟡 moderate |
| [Bicep api-versions not in TypeSpec](#version-not-in-typespec) | 1 | — |

<a id="properties"></a>
## Resource body properties differ (1)

<a id="properties-1"></a>
#### 1. `Microsoft.StorageSync/storageSyncServices/syncGroups`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · size 🟡 moderate
- **TypeSpec:** [storagesync/resource-manager/Microsoft.StorageSync/StorageSync](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/storagesync/resource-manager/Microsoft.StorageSync/StorageSync) · [Microsoft.StorageSync/StorageSync/SyncGroup.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/storagesync/resource-manager/Microsoft.StorageSync/StorageSync/SyncGroup.tsp#L14) · **Bicep folder:** [storagesync](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/storagesync)
- **Verdict:** Needs further research — Properties agree with the generated swagger; the difference is in how the body is assembled.
  - Generated swagger 2025-12-01: TypeSpec-only properties `syncgroupstatus` present, `uniqueid` present; Bicep-only properties —.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2022-09-01, 2025-12-01
- **Problem:** extra in typespec: syncgroupstatus, uniqueid
- **Fix:** The `properties` bag differs for these versions. Check `@added`/`@removed`/`@renamedFrom` on the listed properties and flattened/inherited models so the version projection matches the swagger for that version.
- **Sources:** [Microsoft.StorageSync/StorageSync/SyncGroup.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/storagesync/resource-manager/Microsoft.StorageSync/StorageSync/SyncGroup.tsp#L14)
- **Bicep:** [storagesync/microsoft.storagesync/2022-09-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/storagesync/microsoft.storagesync/2022-09-01/types.md) · [storagesync/microsoft.storagesync/2025-12-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/storagesync/microsoft.storagesync/2025-12-01/types.md)

<a id="version-not-in-typespec"></a>
## Bicep api-versions not in TypeSpec (1)

<a id="version-not-in-typespec-2"></a>
#### 2. Bicep api-versions not in TypeSpec

- **Fix type:** [Bicep api-versions not in TypeSpec](../fix-guide.md#version-not-in-typespec) · size —
- **TypeSpec:** [storagesync/resource-manager/Microsoft.StorageSync/StorageSync](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/storagesync/resource-manager/Microsoft.StorageSync/StorageSync) · **Bicep folder:** [storagesync](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/storagesync)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2017-06-05-preview, 2018-04-02, 2018-07-01, 2018-10-01, 2019-02-01, 2019-03-01, 2019-06-01, 2019-10-01, 2020-03-01, 2020-09-01, 2022-06-01
- **Problem:** 11/13 bicep api-versions have no TypeSpec version: 2017-06-05-preview, 2018-04-02, 2018-07-01, 2018-10-01, 2019-02-01, 2019-03-01, 2019-06-01, 2019-10-01, 2020-03-01, 2020-09-01, 2022-06-01
- **Fix:** None in TypeSpec: these versions remain swagger-generated (hybrid generation).
