# datamigration › Microsoft.DataMigration/DataMigration

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/datamigration/resource-manager/Microsoft.DataMigration/DataMigration](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/datamigration/resource-manager/Microsoft.DataMigration/DataMigration)
- **Bicep folders:** `datamigration`
- **Issues:** 1 · **estimated effort:** 2 h

| Fix type | Issues | Effort |
| --- | --- | --- |
| [Resource body properties differ](#properties) | 1 | 2 h |

<a id="properties"></a>
## Resource body properties differ (1)

<a id="properties-1"></a>
#### 1. `Microsoft.DataMigration/databaseMigrations`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · effort ≈ 2 h
- **Bicep api-versions:** 2025-09-01-preview
- **Problem:** extra in typespec: migrationstatusdetails, offlineconfiguration, sourcedatabasename, sourceservername, sourcesqlconnection, sqlserverinstanceid, tablelist, targetdatabasecollation, targetsqlconnection, backupconfiguration
- **Fix:** The `properties` bag differs for these versions. Check `@added`/`@removed`/`@renamedFrom` on the listed properties and flattened/inherited models so the version projection matches the swagger for that version.
- **Sources:** [Microsoft.DataMigration/DataMigration/DatabaseMigrationSqlDb.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/datamigration/resource-manager/Microsoft.DataMigration/DataMigration/DatabaseMigrationSqlDb.tsp#L13)
- **Bicep:** [datamigration/microsoft.datamigration/2025-09-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/datamigration/microsoft.datamigration/2025-09-01-preview/types.md)
