# desktopvirtualization

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟡 Older versions only in swagger  
**Spec service:** `desktopvirtualization`  
**Bicep sources (log.out):** `specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization` | same-dir | 2026-04-16, 2026-09-01-preview | ok |

## Versions

- Bicep api-versions (38): 2019-01-23-preview, 2019-09-24-preview, 2019-12-10-preview, 2020-09-21-preview, 2020-10-19-preview, 2020-11-02-preview, 2020-11-10-preview, 2021-01-14-preview, 2021-02-01-preview, 2021-03-09-preview, 2021-04-01-preview, 2021-07-12, 2021-09-03-preview, 2022-02-10-preview, 2022-04-01-preview, 2022-09-09, 2022-10-14-preview, 2023-09-05, 2023-10-04-preview, 2023-11-01-preview, 2024-01-16-preview, 2024-03-06-preview, 2024-04-03, 2024-04-08-preview, 2024-08-08-preview, 2024-11-01-preview, 2025-03-01-preview, 2025-04-01-preview, 2025-08-01-preview, 2025-09-01-preview, 2025-10-10, 2025-11-01-preview, 2026-01-01-preview, 2026-03-01-preview, 2026-04-01-preview, 2026-04-16, 2026-08-01-preview, 2026-09-01-preview
- TypeSpec versions (2): 2026-04-16, 2026-09-01-preview
- Compared: 2026-04-16, 2026-09-01-preview

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 31 | 31 | 31 | 0 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.DesktopVirtualization/hostPools/sessionHostManagements/sessionHostProvisioningStatuses | * | 1 operation(s) not returned by resolveArmResources: GET SessionHostManagementProvisioningStatuses.get |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.DesktopVirtualization/hostPools/sessionHostManagements/sessionHostUpdateStatuses | * | 1 operation(s) not returned by resolveArmResources: GET SessionHostManagementUpdateStatuses.get |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 36/38 bicep api-versions have no TypeSpec version (2026-01-01-preview, 2026-03-01-preview, 2026-04-01-preview, 2026-08-01-preview, …) |

## Recommendations

- **Interface operation not associated with any resource** — Use ArmResource* templates scoped to the right resource/parent (or `@armResourceOperations(Resource)`), so the path aligns with a resource instance path.
