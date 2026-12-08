# migrate_11

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** ✅ Complete  
**Spec service:** `migrate`  
**Bicep sources (log.out):** `specification/migrate/resource-manager/Microsoft.Migrate/Waves/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/migrate/resource-manager/Microsoft.Migrate/Waves` | same-dir | 2025-03-30-preview, 2025-12-01-preview, 2026-02-01-preview, 2026-06-01-preview, 2026-08-01-preview | ok |

## Versions

- Bicep api-versions (5): 2025-03-30-preview, 2025-12-01-preview, 2026-02-01-preview, 2026-06-01-preview, 2026-08-01-preview
- TypeSpec versions (5): 2025-03-30-preview, 2025-12-01-preview, 2026-02-01-preview, 2026-06-01-preview, 2026-08-01-preview
- Compared: 2025-03-30-preview, 2025-12-01-preview, 2026-02-01-preview, 2026-06-01-preview, 2026-08-01-preview

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 22 | 22 | 22 | 0 | 5 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Migrate/migrateProjects/createWavesFromPlan | * | 1 operation(s) not returned by resolveArmResources: POST MigrateProjects.createWavesFromPlan |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Migrate/migrateProjects/fetchSASUri | * | 1 operation(s) not returned by resolveArmResources: POST MigrateProjects.fetchSasUri |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Migrate/migrateProjects/generateWavePlan | * | 1 operation(s) not returned by resolveArmResources: POST MigrateProjects.generateWavePlan |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Migrate/migrateProjects/getWavePlans | * | 1 operation(s) not returned by resolveArmResources: POST MigrateProjects.getWavePlans |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Migrate/migrateProjects/importWavePlan | * | 1 operation(s) not returned by resolveArmResources: POST MigrateProjects.importWavePlan |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Migrate/migrateProjects/refreshEntities | * | 1 operation(s) not returned by resolveArmResources: POST MigrateProjects.refreshEntities |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Migrate/migrateProjects/taskSummary | * | 1 operation(s) not returned by resolveArmResources: POST Tasks.getSummary |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.Migrate/migrateProjects | 5 versions (2026-08-01-preview…) | typespec-only resource (Proxy; ops: none) |

## Recommendations

- **Interface operation not associated with any resource** — Use ArmResource* templates scoped to the right resource/parent (or `@armResourceOperations(Resource)`), so the path aligns with a resource instance path.
