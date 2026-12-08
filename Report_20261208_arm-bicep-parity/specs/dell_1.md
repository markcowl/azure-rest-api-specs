# dell_1

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** ✅ Complete  
**Spec service:** `dell`  
**Bicep sources (log.out):** `specification/dell/resource-manager/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/dell/resource-manager/Dell.Storage/DellStorage` | descendant | 2025-03-21-preview, 2025-03-21 | ok |

## Versions

- Bicep api-versions (0): none
- TypeSpec versions (2): 2025-03-21, 2025-03-21-preview
- Compared: none

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 0 | 0 | 0 | 0 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Dell.Storage/filesystems | * | 6 operation(s) not returned by resolveArmResources: GET FileSystems.get, PUT FileSystems.createOrUpdate, PATCH FileSystems.update, DELETE FileSystems.delete, … |

## Recommendations

- **Interface operation not associated with any resource** — Use ArmResource* templates scoped to the right resource/parent (or `@armResourceOperations(Resource)`), so the path aligns with a resource instance path.
