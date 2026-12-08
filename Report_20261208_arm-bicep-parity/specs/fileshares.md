# fileshares

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** ✅ Complete  
**Spec service:** `fileshares`  
**Bicep sources (log.out):** `specification/fileshares/resource-manager/Microsoft.FileShares/FileShares/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/fileshares/resource-manager/Microsoft.FileShares/FileShares` | same-dir | 2025-06-01-preview, 2025-09-01-preview, 2026-06-01, 2026-09-01 | ok |

## Versions

- Bicep api-versions (4): 2025-06-01-preview, 2025-09-01-preview, 2026-06-01, 2026-09-01
- TypeSpec versions (4): 2025-06-01-preview, 2025-09-01-preview, 2026-06-01, 2026-09-01
- Compared: 2025-06-01-preview, 2025-09-01-preview, 2026-06-01, 2026-09-01

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 14 | 14 | 14 | 0 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.FileShares/operations | * | 1 operation(s) not returned by resolveArmResources: GET Operations.list |

## Recommendations

- **Interface operation not associated with any resource** — Use ArmResource* templates scoped to the right resource/parent (or `@armResourceOperations(Resource)`), so the path aligns with a resource instance path.
