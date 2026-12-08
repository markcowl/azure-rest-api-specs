# mysql_0

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟡 Older versions only in swagger  
**Spec service:** `mysql`  
**Bicep sources (log.out):** `specification/mysql/resource-manager/Microsoft.DBforMySQL/FlexibleServers/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/mysql/resource-manager/Microsoft.DBforMySQL/FlexibleServers` | same-dir | 2024-12-01-preview, 2024-12-30, 2025-06-01-preview, 2025-12-01-preview | ok |

## Versions

- Bicep api-versions (18): 2020-07-01-preview, 2021-05-01, 2021-05-01-preview, 2021-12-01-preview, 2022-01-01, 2022-09-30-preview, 2023-06-01-preview, 2023-06-30, 2023-10-01-preview, 2023-12-01-preview, 2023-12-30, 2024-02-01-preview, 2024-06-01-preview, 2024-10-01-preview, 2024-12-01-preview, 2024-12-30, 2025-06-01-preview, 2025-12-01-preview
- TypeSpec versions (4): 2024-12-01-preview, 2024-12-30, 2025-06-01-preview, 2025-12-01-preview
- Compared: 2024-12-01-preview, 2024-12-30, 2025-06-01-preview, 2025-12-01-preview

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 49 | 49 | 49 | 0 | 4 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 14/18 bicep api-versions have no TypeSpec version (2023-12-30, 2024-02-01-preview, 2024-06-01-preview, 2024-10-01-preview, …) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.DBforMySQL/locations | 4 versions (2025-12-01-preview…) | typespec-only resource (Proxy; ops: none) |
