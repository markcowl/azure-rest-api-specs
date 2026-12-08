# servicelinker_0

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟡 Older versions only in swagger  
**Spec service:** `servicelinker`  
**Bicep sources (log.out):** `specification/servicelinker/resource-manager/Microsoft.ServiceLinker/ServiceLinker/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/servicelinker/resource-manager/Microsoft.ServiceLinker/ServiceLinker` | same-dir | 2024-07-01-preview | ok |

## Versions

- Bicep api-versions (7): 2021-11-01-preview, 2022-01-01-preview, 2022-05-01, 2022-11-01-preview, 2023-04-01-preview, 2024-04-01, 2024-07-01-preview
- TypeSpec versions (1): 2024-07-01-preview
- Compared: 2024-07-01-preview

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 4 | 4 | 4 | 0 | 1 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 6/7 bicep api-versions have no TypeSpec version (2022-05-01, 2022-11-01-preview, 2023-04-01-preview, 2024-04-01, …) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.ServiceLinker/locations | 2024-07-01-preview | typespec-only resource (Proxy; ops: none) |
