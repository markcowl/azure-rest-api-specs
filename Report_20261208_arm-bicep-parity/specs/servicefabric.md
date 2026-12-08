# servicefabric

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟡 Older versions only in swagger  
**Spec service:** `servicefabric`  
**Bicep sources (log.out):** `specification/servicefabric/resource-manager/Microsoft.ServiceFabric/ServiceFabric/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/servicefabric/resource-manager/Microsoft.ServiceFabric/ServiceFabric` | same-dir | 2023-11-01-preview, 2026-03-01-preview | ok |

## Versions

- Bicep api-versions (13): 2016-09-01, 2017-07-01-preview, 2018-02-01, 2019-03-01, 2019-03-01-preview, 2019-06-01-preview, 2019-11-01-preview, 2020-01-01-preview, 2020-03-01, 2020-12-01-preview, 2021-06-01, 2023-11-01-preview, 2026-03-01-preview
- TypeSpec versions (2): 2023-11-01-preview, 2026-03-01-preview
- Compared: 2023-11-01-preview, 2026-03-01-preview

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 12 | 12 | 12 | 0 | 2 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 11/13 bicep api-versions have no TypeSpec version (2020-01-01-preview, 2020-03-01, 2020-12-01-preview, 2021-06-01, …) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.ServiceFabric/locations | 2023-11-01-preview, 2026-03-01-preview | typespec-only resource (Proxy; ops: none) |
