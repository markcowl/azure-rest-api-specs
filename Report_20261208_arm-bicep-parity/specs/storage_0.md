# storage_0

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟡 Older versions only in swagger  
**Spec service:** `storage`  
**Bicep sources (log.out):** `specification/storage/resource-manager/Microsoft.Storage/Storage/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/storage/resource-manager/Microsoft.Storage/Storage` | same-dir | 2025-06-01, 2025-08-01, 2026-04-01, 2026-06-01, 2026-09-01 | ok |

## Versions

- Bicep api-versions (32): 2015-05-01-preview, 2015-06-15, 2016-01-01, 2016-05-01, 2016-12-01, 2017-06-01, 2017-10-01, 2018-02-01, 2018-03-01-preview, 2018-07-01, 2018-11-01, 2019-04-01, 2019-06-01, 2020-08-01-preview, 2021-01-01, 2021-02-01, 2021-04-01, 2021-06-01, 2021-08-01, 2021-09-01, 2022-05-01, 2022-09-01, 2023-01-01, 2023-04-01, 2023-05-01, 2024-01-01, 2025-01-01, 2025-06-01, 2025-08-01, 2026-04-01, 2026-06-01, 2026-09-01
- TypeSpec versions (5): 2025-06-01, 2025-08-01, 2026-04-01, 2026-06-01, 2026-09-01
- Compared: 2025-06-01, 2025-08-01, 2026-04-01, 2026-06-01, 2026-09-01

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 121 | 121 | 121 | 0 | 5 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 27/32 bicep api-versions have no TypeSpec version (2023-04-01, 2023-05-01, 2024-01-01, 2025-01-01, …) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.Storage/locations | 5 versions (2026-09-01…) | typespec-only resource (Proxy; ops: none) |
