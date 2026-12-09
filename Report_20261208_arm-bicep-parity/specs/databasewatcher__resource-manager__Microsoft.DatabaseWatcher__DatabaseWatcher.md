# databasewatcher › Microsoft.DatabaseWatcher/DatabaseWatcher

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/databasewatcher/resource-manager/Microsoft.DatabaseWatcher/DatabaseWatcher](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/databasewatcher/resource-manager/Microsoft.DatabaseWatcher/DatabaseWatcher)
- **Bicep folders:** `databasewatcher_0`, `databasewatcher_1`
- **Issues:** 1 · **estimated effort:** 2 h

| Fix type | Issues | Effort |
| --- | --- | --- |
| [Resource body properties differ](#properties) | 1 | 2 h |

<a id="properties"></a>
## Resource body properties differ (1)

<a id="properties-1"></a>
#### 1. `Microsoft.DatabaseWatcher/watchers/targets`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · effort ≈ 2 h
- **Bicep api-versions:** 2023-09-01-preview, 2024-07-19-preview, 2024-10-01-preview, 2025-01-02
- **Problem:** missing in typespec: targettype
- **Fix:** The `properties` bag differs for these versions. Check `@added`/`@removed`/`@renamedFrom` on the listed properties and flattened/inherited models so the version projection matches the swagger for that version.
- **Sources:** [Microsoft.DatabaseWatcher/DatabaseWatcher/baseTarget.tsp:19](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/databasewatcher/resource-manager/Microsoft.DatabaseWatcher/DatabaseWatcher/baseTarget.tsp#L19)
- **Bicep:** [databasewatcher_0/microsoft.databasewatcher/2023-09-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/databasewatcher_0/microsoft.databasewatcher/2023-09-01-preview/types.md) · [databasewatcher_0/microsoft.databasewatcher/2024-07-19-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/databasewatcher_0/microsoft.databasewatcher/2024-07-19-preview/types.md) · [databasewatcher_0/microsoft.databasewatcher/2024-10-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/databasewatcher_0/microsoft.databasewatcher/2024-10-01-preview/types.md) · [databasewatcher_0/microsoft.databasewatcher/2025-01-02](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/databasewatcher_0/microsoft.databasewatcher/2025-01-02/types.md)
