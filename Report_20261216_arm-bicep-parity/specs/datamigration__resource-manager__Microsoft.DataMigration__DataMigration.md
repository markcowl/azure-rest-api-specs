# datamigration › Microsoft.DataMigration/DataMigration

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/datamigration/resource-manager/Microsoft.DataMigration/DataMigration](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/datamigration/resource-manager/Microsoft.DataMigration/DataMigration)
- **Bicep folders:** `datamigration`
- **TypeSpec issues:** 1 (1 needing work) · **complexity:** 🟡 moderate · **via PORO:** 0 fixed, 0 related, 0 rule gap · **Bicep-specific:** 1
- **Other issues (library, emitter, missing resources; no spec change):** 1

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Resource body properties differ](#properties) | 1 | 🟡 moderate |
| [Bicep api-versions not in TypeSpec](#version-not-in-typespec) | 1 | — |

<a id="properties"></a>
## Resource body properties differ (1)

<a id="properties-1"></a>
#### 1. `Microsoft.DataMigration/databaseMigrations`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · size 🟡 moderate
- **TypeSpec:** [datamigration/resource-manager/Microsoft.DataMigration/DataMigration](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/datamigration/resource-manager/Microsoft.DataMigration/DataMigration) · [Microsoft.DataMigration/DataMigration/DatabaseMigrationSqlDb.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/datamigration/resource-manager/Microsoft.DataMigration/DataMigration/DatabaseMigrationSqlDb.tsp#L13) · **Bicep folder:** [datamigration](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/datamigration)
- **Verdict:** Needs further research — Properties agree with the generated swagger; the difference is in how the body is assembled.
  - Generated swagger 2025-09-01-preview: TypeSpec-only properties `migrationstatusdetails` present, `offlineconfiguration` present, `sourcedatabasename` present, `sourceservername` present, `sourcesqlconnection` present, `sqlserverinstanceid` present, `tablelist` present, `targetdatabasecollation` present, `targetsqlconnection` present, `backupconfiguration` present; Bicep-only properties —.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2025-09-01-preview
- **Problem:** extra in typespec: migrationstatusdetails, offlineconfiguration, sourcedatabasename, sourceservername, sourcesqlconnection, sqlserverinstanceid, tablelist, targetdatabasecollation, targetsqlconnection, backupconfiguration
- **Fix:** The `properties` bag differs for these versions. Check `@added`/`@removed`/`@renamedFrom` on the listed properties and flattened/inherited models so the version projection matches the swagger for that version.
- **Sources:** [Microsoft.DataMigration/DataMigration/DatabaseMigrationSqlDb.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/datamigration/resource-manager/Microsoft.DataMigration/DataMigration/DatabaseMigrationSqlDb.tsp#L13)
- **Bicep:** [datamigration/microsoft.datamigration/2025-09-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/datamigration/microsoft.datamigration/2025-09-01-preview/types.md)

<a id="version-not-in-typespec"></a>
## Bicep api-versions not in TypeSpec (1)

<a id="version-not-in-typespec-2"></a>
#### 2. Bicep api-versions not in TypeSpec

- **Fix type:** [Bicep api-versions not in TypeSpec](../fix-guide.md#version-not-in-typespec) · size —
- **TypeSpec:** [datamigration/resource-manager/Microsoft.DataMigration/DataMigration](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/datamigration/resource-manager/Microsoft.DataMigration/DataMigration) · **Bicep folder:** [datamigration](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/datamigration)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2017-11-15-preview, 2018-03-15-preview, 2018-03-31-preview, 2018-04-19, 2018-07-15-preview, 2021-06-30, 2021-10-30-preview, 2022-01-30-preview, 2022-03-30-preview, 2023-07-15-preview, 2025-03-15-preview, 2025-06-30
- **Problem:** 12/13 bicep api-versions have no TypeSpec version: 2017-11-15-preview, 2018-03-15-preview, 2018-03-31-preview, 2018-04-19, 2018-07-15-preview, 2021-06-30, 2021-10-30-preview, 2022-01-30-preview, 2022-03-30-preview, 2023-07-15-preview, 2025-03-15-preview, 2025-06-30
- **Fix:** None in TypeSpec: these versions remain swagger-generated (hybrid generation).
