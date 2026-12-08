# azuredatatransfer_0

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟡 Older versions only in swagger  
**Spec service:** `azuredatatransfer`  
**Bicep sources (log.out):** `specification/azuredatatransfer/resource-manager/Microsoft.AzureDataTransfer/AzureDataTransfer/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/azuredatatransfer/resource-manager/Microsoft.AzureDataTransfer/AzureDataTransfer` | same-dir | 2025-04-11-preview, 2025-05-21, 2025-05-30-preview, 2025-10-10-preview, 2026-02-06-preview, 2026-06-29-preview | ok |

## Versions

- Bicep api-versions (12): 2023-10-11-preview, 2024-01-25, 2024-05-07, 2024-09-11, 2024-09-27, 2025-03-01-preview, 2025-04-11-preview, 2025-05-21, 2025-05-30-preview, 2025-10-10-preview, 2026-02-06-preview, 2026-06-29-preview
- TypeSpec versions (6): 2025-04-11-preview, 2025-05-21, 2025-05-30-preview, 2025-10-10-preview, 2026-02-06-preview, 2026-06-29-preview
- Compared: 2025-04-11-preview, 2025-05-21, 2025-05-30-preview, 2025-10-10-preview, 2026-02-06-preview, 2026-06-29-preview

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 24 | 24 | 24 | 0 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.AzureDataTransfer/listFlowProfilesOld | * | 1 operation(s) not returned by resolveArmResources: POST AzureDataTransfer.listFlowProfilesOld |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 6/12 bicep api-versions have no TypeSpec version (2024-05-07, 2024-09-11, 2024-09-27, 2025-03-01-preview, …) |

## Recommendations

- **Interface operation not associated with any resource** — Use ArmResource* templates scoped to the right resource/parent (or `@armResourceOperations(Resource)`), so the path aligns with a resource instance path.
