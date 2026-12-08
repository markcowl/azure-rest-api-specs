# chaos

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟡 Older versions only in swagger  
**Spec service:** `chaos`  
**Bicep sources (log.out):** `specification/chaos/resource-manager/Microsoft.Chaos/Chaos/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/chaos/resource-manager/Microsoft.Chaos/Chaos` | same-dir | 2025-01-01, 2026-05-01-preview, 2026-08-01-preview, 2026-11-01 | ok |

## Versions

- Bicep api-versions (15): 2021-09-15-preview, 2022-07-01-preview, 2022-10-01-preview, 2023-04-01-preview, 2023-04-15-preview, 2023-09-01-preview, 2023-10-27-preview, 2023-11-01, 2024-01-01, 2024-03-22-preview, 2024-11-01-preview, 2025-01-01, 2026-05-01-preview, 2026-08-01-preview, 2026-11-01
- TypeSpec versions (4): 2025-01-01, 2026-05-01-preview, 2026-08-01-preview, 2026-11-01
- Compared: 2025-01-01, 2026-05-01-preview, 2026-08-01-preview, 2026-11-01

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 55 | 55 | 55 | 0 | 4 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 11/15 bicep api-versions have no TypeSpec version (2023-11-01, 2024-01-01, 2024-03-22-preview, 2024-11-01-preview, …) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.Chaos/locations | 4 versions (2026-11-01…) | typespec-only resource (Proxy; ops: none) |
