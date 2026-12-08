# databasewatcher_0

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** ✅ Complete  
**Spec service:** `databasewatcher`  
**Bicep sources (log.out):** `specification/databasewatcher/resource-manager/Microsoft.DatabaseWatcher/DatabaseWatcher/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/databasewatcher/resource-manager/Microsoft.DatabaseWatcher/DatabaseWatcher` | same-dir | 2023-09-01-preview, 2024-07-19-preview, 2024-10-01-preview, 2025-01-02 | ok |

## Versions

- Bicep api-versions (4): 2023-09-01-preview, 2024-07-19-preview, 2024-10-01-preview, 2025-01-02
- TypeSpec versions (4): 2023-09-01-preview, 2024-07-19-preview, 2024-10-01-preview, 2025-01-02
- Compared: 2023-09-01-preview, 2024-07-19-preview, 2024-10-01-preview, 2025-01-02

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 17 | 17 | 13 | 0 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| minor | [`properties` bag differs](../issues.md#modelproperties-bag) | Microsoft.DatabaseWatcher/watchers/targets | 4 versions (2025-01-02…) | missing: targettype |

## Recommendations

- **`properties` bag differs** — Check @added/@removed versioning, `@visibility` and polymorphic bags.
