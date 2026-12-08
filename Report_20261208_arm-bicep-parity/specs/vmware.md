# vmware

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟡 Older versions only in swagger  
**Spec service:** `vmware`  
**Bicep sources (log.out):** `specification/vmware/resource-manager/Microsoft.AVS/AVS/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/vmware/resource-manager/Microsoft.AVS/AVS` | same-dir | 2023-09-01, 2024-09-01, 2025-09-01, 2026-03-01 | ok |

## Versions

- Bicep api-versions (11): 2020-03-20, 2020-07-17-preview, 2021-01-01-preview, 2021-06-01, 2021-12-01, 2022-05-01, 2023-03-01, 2023-09-01, 2024-09-01, 2025-09-01, 2026-03-01
- TypeSpec versions (4): 2023-09-01, 2024-09-01, 2025-09-01, 2026-03-01
- Compared: 2023-09-01, 2024-09-01, 2025-09-01, 2026-03-01

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 109 | 109 | 109 | 0 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.AVS/locations/checkQuotaAvailability | * | 1 operation(s) not returned by resolveArmResources: POST Locations.checkQuotaAvailability |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.AVS/locations/checkTrialAvailability | * | 1 operation(s) not returned by resolveArmResources: POST Locations.checkTrialAvailability |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.AVS/locations/serviceComponents/checkAvailability | * | 1 operation(s) not returned by resolveArmResources: POST ServiceComponents.checkAvailability |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 7/11 bicep api-versions have no TypeSpec version (2021-06-01, 2021-12-01, 2022-05-01, 2023-03-01, …) |

## Recommendations

- **Interface operation not associated with any resource** — Use ArmResource* templates scoped to the right resource/parent (or `@armResourceOperations(Resource)`), so the path aligns with a resource instance path.
