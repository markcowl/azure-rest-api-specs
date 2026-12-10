# storagesync › Microsoft.StorageSync/StorageSync

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/storagesync/resource-manager/Microsoft.StorageSync/StorageSync](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/storagesync/resource-manager/Microsoft.StorageSync/StorageSync)
- **Bicep folders:** `storagesync`
- **TypeSpec issues:** 0 (0 needing work) · **complexity:** — · **via PORO:** 0 fixed, 0 related, 0 rule gap · **Bicep-specific:** 0
- **Other issues (library, emitter, missing resources; no spec change):** 2

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Mapping: body comes from PUT request + GET response, not the resource model](#generator-body-source) | 1 | — |
| [Bicep api-versions not in TypeSpec](#version-not-in-typespec) | 1 | — |

<a id="generator-body-source"></a>
## Mapping: body comes from PUT request + GET response, not the resource model (1)

<a id="generator-body-source-1"></a>
#### 1. `Microsoft.StorageSync/storageSyncServices/syncGroups`

- **Fix type:** [Mapping: body comes from PUT request + GET response, not the resource model](../fix-guide.md#generator-body-source) · size —
- **TypeSpec:** [storagesync/resource-manager/Microsoft.StorageSync/StorageSync](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/storagesync/resource-manager/Microsoft.StorageSync/StorageSync) · [Microsoft.StorageSync/StorageSync/SyncGroup.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/storagesync/resource-manager/Microsoft.StorageSync/StorageSync/SyncGroup.tsp#L14) · **Bicep folder:** [storagesync](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/storagesync)
- **Verdict:** Bicep emitter mapping (metadata sufficient) — Properties agree with the generated swagger; the difference is in how the body is assembled.
  - Generated swagger 2025-12-01: TypeSpec-only properties `syncgroupstatus` present, `uniqueid` present; Bicep-only properties —.
- **Bicep api-versions:** 2022-09-01, 2025-12-01
- **Problem:** extra in typespec: syncgroupstatus, uniqueid
- **Root cause:** comparison-bug: The PUT request SyncGroupCreateParameters declares `properties?: unknown`, so the TypeSpec-generated swagger request has an untyped properties object and Bicep's merged body types `properties` as AnyType (it does not merge in the GET's SyncGroupProperties). The tool compares the TS bag (syncGroupStatus, uniqueId) against AnyType's empty property list and reports them extra.
- **Fix:** No spec change. Emitter: build the body from the operations' request/response bodies (PUT request + GET response across all scopes), not the declared resource model.
- **Sources:** [Microsoft.StorageSync/StorageSync/SyncGroup.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/storagesync/resource-manager/Microsoft.StorageSync/StorageSync/SyncGroup.tsp#L14)
- **Bicep:** [storagesync/microsoft.storagesync/2022-09-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/storagesync/microsoft.storagesync/2022-09-01/types.md) · [storagesync/microsoft.storagesync/2025-12-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/storagesync/microsoft.storagesync/2025-12-01/types.md)

<a id="version-not-in-typespec"></a>
## Bicep api-versions not in TypeSpec (1)

<a id="version-not-in-typespec-2"></a>
#### 2. Bicep api-versions not in TypeSpec

- **Fix type:** [Bicep api-versions not in TypeSpec](../fix-guide.md#version-not-in-typespec) · size —
- **TypeSpec:** [storagesync/resource-manager/Microsoft.StorageSync/StorageSync](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/storagesync/resource-manager/Microsoft.StorageSync/StorageSync) · **Bicep folder:** [storagesync](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/storagesync)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2017-06-05-preview, 2018-04-02, 2018-07-01, 2018-10-01, 2019-02-01, 2019-03-01, 2019-06-01, 2019-10-01, 2020-03-01, 2020-09-01, 2022-06-01
- **Problem:** 11/13 bicep api-versions have no TypeSpec version: 2017-06-05-preview, 2018-04-02, 2018-07-01, 2018-10-01, 2019-02-01, 2019-03-01, 2019-06-01, 2019-10-01, 2020-03-01, 2020-09-01, 2022-06-01
- **Fix:** None in TypeSpec: these versions remain swagger-generated (hybrid generation).
