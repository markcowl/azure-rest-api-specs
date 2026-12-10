# datamigration › Microsoft.DataMigration/DataMigration

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/datamigration/resource-manager/Microsoft.DataMigration/DataMigration](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/datamigration/resource-manager/Microsoft.DataMigration/DataMigration)
- **Bicep folders:** `datamigration`
- **TypeSpec issues:** 0 (0 needing work) · **complexity:** — · **via PORO:** 0 fixed, 0 related, 0 rule gap · **Bicep-specific:** 0
- **Other issues (library, emitter, missing resources; no spec change):** 2

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Mapping: one resource type, different schemas per scope](#generator-multi-schema) | 1 | — |
| [Bicep api-versions not in TypeSpec](#version-not-in-typespec) | 1 | — |

<a id="generator-multi-schema"></a>
## Mapping: one resource type, different schemas per scope (1)

<a id="generator-multi-schema-1"></a>
#### 1. `Microsoft.DataMigration/databaseMigrations`

- **Fix type:** [Mapping: one resource type, different schemas per scope](../fix-guide.md#generator-multi-schema) · size —
- **TypeSpec:** [datamigration/resource-manager/Microsoft.DataMigration/DataMigration](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/datamigration/resource-manager/Microsoft.DataMigration/DataMigration) · [Microsoft.DataMigration/DataMigration/DatabaseMigrationSqlDb.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/datamigration/resource-manager/Microsoft.DataMigration/DataMigration/DatabaseMigrationSqlDb.tsp#L13) · **Bicep folder:** [datamigration](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/datamigration)
- **Verdict:** Bicep emitter mapping (metadata sufficient) — Bicep emitter mapping or filter rule; the metadata is sufficient.
- **Bicep api-versions:** 2025-09-01-preview
- **Problem:** extra in typespec: migrationstatusdetails, offlineconfiguration, sourcedatabasename, sourceservername, sourcesqlconnection, sqlserverinstanceid, tablelist, targetdatabasecollation, targetsqlconnection, backupconfiguration
- **Root cause:** other: Four distinct TypeSpec resources (DatabaseMigrationSqlDb, SqlMi, SqlVm, CosmosDbMongo) share the extension type Microsoft.DataMigration/databaseMigrations under different parents (Sql servers, managedInstances, sqlVirtualMachines, DocumentDB). Bicep keeps a single body for the type (DatabaseMigrationPropertiesCosmosDbMongo), dropping the SQL variants' properties, while the tool unions all four TS models, so SQL-only properties are reported as extra. Type collision, not a schema error.
- **Fix:** No spec change. Emitter: when scopes share a resource type with different schemas, emit a union/per-scope body (Bicep keeps one today).
- **Sources:** [Microsoft.DataMigration/DataMigration/DatabaseMigrationSqlDb.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/datamigration/resource-manager/Microsoft.DataMigration/DataMigration/DatabaseMigrationSqlDb.tsp#L13)
- **Bicep:** [datamigration/microsoft.datamigration/2025-09-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/datamigration/microsoft.datamigration/2025-09-01-preview/types.md)

<a id="version-not-in-typespec"></a>
## Bicep api-versions not in TypeSpec (1)

<a id="version-not-in-typespec-2"></a>
#### 2. Bicep api-versions not in TypeSpec

- **Fix type:** [Bicep api-versions not in TypeSpec](../fix-guide.md#version-not-in-typespec) · size —
- **TypeSpec:** [datamigration/resource-manager/Microsoft.DataMigration/DataMigration](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/datamigration/resource-manager/Microsoft.DataMigration/DataMigration) · **Bicep folder:** [datamigration](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/datamigration)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2017-11-15-preview, 2018-03-15-preview, 2018-03-31-preview, 2018-04-19, 2018-07-15-preview, 2021-06-30, 2021-10-30-preview, 2022-01-30-preview, 2022-03-30-preview, 2023-07-15-preview, 2025-03-15-preview, 2025-06-30
- **Problem:** 12/13 bicep api-versions have no TypeSpec version: 2017-11-15-preview, 2018-03-15-preview, 2018-03-31-preview, 2018-04-19, 2018-07-15-preview, 2021-06-30, 2021-10-30-preview, 2022-01-30-preview, 2022-03-30-preview, 2023-07-15-preview, 2025-03-15-preview, 2025-06-30
- **Fix:** None in TypeSpec: these versions remain swagger-generated (hybrid generation).
