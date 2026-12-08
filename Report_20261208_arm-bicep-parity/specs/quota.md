# quota

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟡 Older versions only in swagger  
**Spec service:** `quota`  
**Bicep sources (log.out):** `specification/quota/resource-manager/Microsoft.Quota/Quota/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/quota/resource-manager/Microsoft.Quota/Quota` | same-dir | 2025-09-01, 2026-09-01-preview | ok |

## Versions

- Bicep api-versions (10): 2021-03-15-preview, 2023-02-01, 2023-06-01-preview, 2024-10-15-preview, 2024-12-18-preview, 2025-03-01, 2025-03-15-preview, 2025-07-15, 2025-09-01, 2026-09-01-preview
- TypeSpec versions (2): 2025-09-01, 2026-09-01-preview
- Compared: 2025-09-01, 2026-09-01-preview

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 24 | 24 | 24 | 0 | 2 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 8/10 bicep api-versions have no TypeSpec version (2024-12-18-preview, 2025-03-01, 2025-03-15-preview, 2025-07-15, …) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.Quota/groupQuotas/resourceProviders | 2025-09-01, 2026-09-01-preview | typespec-only resource (Proxy; ops: none) |
