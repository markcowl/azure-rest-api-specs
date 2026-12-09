# storagesync › Microsoft.StorageSync/StorageSync

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/storagesync/resource-manager/Microsoft.StorageSync/StorageSync](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/storagesync/resource-manager/Microsoft.StorageSync/StorageSync)
- **Bicep folders:** `storagesync`
- **Issues:** 1 · **estimated effort:** 2 h

| Fix type | Issues | Effort |
| --- | --- | --- |
| [Resource body properties differ](#properties) | 1 | 2 h |

<a id="properties"></a>
## Resource body properties differ (1)

<a id="properties-1"></a>
#### 1. `Microsoft.StorageSync/storageSyncServices/syncGroups`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · effort ≈ 2 h
- **Bicep api-versions:** 2022-09-01, 2025-12-01
- **Problem:** extra in typespec: syncgroupstatus, uniqueid
- **Fix:** The `properties` bag differs for these versions. Check `@added`/`@removed`/`@renamedFrom` on the listed properties and flattened/inherited models so the version projection matches the swagger for that version.
- **Sources:** [Microsoft.StorageSync/StorageSync/SyncGroup.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/storagesync/resource-manager/Microsoft.StorageSync/StorageSync/SyncGroup.tsp#L14)
- **Bicep:** [storagesync/microsoft.storagesync/2022-09-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/storagesync/microsoft.storagesync/2022-09-01/types.md) · [storagesync/microsoft.storagesync/2025-12-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/storagesync/microsoft.storagesync/2025-12-01/types.md)
