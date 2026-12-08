# networkcloud_0

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟡 Older versions only in swagger  
**Spec service:** `networkcloud`  
**Bicep sources (log.out):** `specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud` | same-dir | 2025-09-01, 2026-01-01-preview, 2026-05-01-preview, 2026-07-01, 2026-08-01-preview | ok |

## Versions

- Bicep api-versions (8): 2023-07-01, 2024-07-01, 2025-02-01, 2025-09-01, 2026-01-01-preview, 2026-05-01-preview, 2026-07-01, 2026-08-01-preview
- TypeSpec versions (5): 2025-09-01, 2026-01-01-preview, 2026-05-01-preview, 2026-07-01, 2026-08-01-preview
- Compared: 2025-09-01, 2026-01-01-preview, 2026-05-01-preview, 2026-07-01, 2026-08-01-preview

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 103 | 103 | 103 | 0 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.NetworkCloud/bareMetalMachines/reimageOld | * | 1 operation(s) not returned by resolveArmResources: POST BareMetalMachines.reimageOld |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 3/8 bicep api-versions have no TypeSpec version (2023-07-01, 2024-07-01, 2025-02-01) |

## Recommendations

- **Interface operation not associated with any resource** — Use ArmResource* templates scoped to the right resource/parent (or `@armResourceOperations(Resource)`), so the path aligns with a resource instance path.
