# computeschedule_1

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** ✅ Complete  
**Spec service:** `computeschedule`  
**Bicep sources (log.out):** `specification/computeschedule/resource-manager/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/computeschedule/resource-manager/Microsoft.ComputeSchedule/ComputeSchedule` | descendant | 2024-08-15-preview, 2024-10-01, 2025-05-01, 2025-04-15-preview, 2026-01-01-preview, 2026-03-01-preview, 2026-04-15-preview | ok |

## Versions

- Bicep api-versions (0): none
- TypeSpec versions (7): 2024-08-15-preview, 2024-10-01, 2025-04-15-preview, 2025-05-01, 2026-01-01-preview, 2026-03-01-preview, 2026-04-15-preview
- Compared: none

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 0 | 0 | 0 | 0 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.ComputeSchedule/scheduledActions/occurrences/resources | * | 1 operation(s) not returned by resolveArmResources: GET Occurrences.listResources |

## Recommendations

- **Interface operation not associated with any resource** — Use ArmResource* templates scoped to the right resource/parent (or `@armResourceOperations(Resource)`), so the path aligns with a resource instance path.
