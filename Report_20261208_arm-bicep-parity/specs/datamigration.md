# datamigration

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟡 Older versions only in swagger  
**Spec service:** `datamigration`  
**Bicep sources (log.out):** `specification/datamigration/resource-manager/Microsoft.DataMigration/DataMigration/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/datamigration/resource-manager/Microsoft.DataMigration/DataMigration` | same-dir | 2025-09-01-preview | ok |

## Versions

- Bicep api-versions (13): 2017-11-15-preview, 2018-03-15-preview, 2018-03-31-preview, 2018-04-19, 2018-07-15-preview, 2021-06-30, 2021-10-30-preview, 2022-01-30-preview, 2022-03-30-preview, 2023-07-15-preview, 2025-03-15-preview, 2025-06-30, 2025-09-01-preview
- TypeSpec versions (1): 2025-09-01-preview
- Compared: 2025-09-01-preview

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 8 | 8 | 7 | 0 | 5 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| minor | [`properties` bag differs](../issues.md#modelproperties-bag) | Microsoft.DataMigration/databaseMigrations | 2025-09-01-preview | missing: collectionlist, sourcemongoconnection, targetmongoconnection; extra: migrationstatusdetails, offlineconfiguration, sourcedatabasename, sourceservername, sourcesqlconnection, sqlserverinstanceid, tablelist, targetdatabasecollation, targetsqlconnection |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 12/13 bicep api-versions have no TypeSpec version (2022-03-30-preview, 2023-07-15-preview, 2025-03-15-preview, 2025-06-30, …) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.DocumentDB/databaseAccounts | 2025-09-01-preview | typespec-only resource (Proxy; ops: none) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.DocumentDB/mongoClusters | 2025-09-01-preview | typespec-only resource (Proxy; ops: none) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.Sql/managedInstances | 2025-09-01-preview | typespec-only resource (Proxy; ops: none) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.Sql/servers | 2025-09-01-preview | typespec-only resource (Proxy; ops: none) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.SqlVirtualMachine/sqlVirtualMachines | 2025-09-01-preview | typespec-only resource (Proxy; ops: none) |

## Recommendations

- **`properties` bag differs** — Check @added/@removed versioning, `@visibility` and polymorphic bags.
