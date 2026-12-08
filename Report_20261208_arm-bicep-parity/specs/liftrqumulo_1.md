# liftrqumulo_1

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** ✅ Complete  
**Spec service:** `liftrqumulo`  
**Bicep sources (log.out):** `specification/liftrqumulo/resource-manager/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/liftrqumulo/resource-manager/Qumulo.Storage/QumuloStorage` | descendant | 2024-06-19, 2025-10-01-preview, 2026-02-17-preview, 2026-04-16 | ok |

## Versions

- Bicep api-versions (0): none
- TypeSpec versions (4): 2024-06-19, 2025-10-01-preview, 2026-02-17-preview, 2026-04-16
- Compared: none

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 0 | 0 | 0 | 0 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Qumulo.Storage/fileSystems | * | 6 operation(s) not returned by resolveArmResources: GET FileSystems.get, PUT FileSystems.createOrUpdate, PATCH FileSystems.update, DELETE FileSystems.delete, … |

## Recommendations

- **Interface operation not associated with any resource** — Use ArmResource* templates scoped to the right resource/parent (or `@armResourceOperations(Resource)`), so the path aligns with a resource instance path.
