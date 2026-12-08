# netapp

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟡 Older versions only in swagger  
**Spec service:** `netapp`  
**Bicep sources (log.out):** `specification/netapp/resource-manager/Microsoft.NetApp/NetApp/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/netapp/resource-manager/Microsoft.NetApp/NetApp` | same-dir | 2025-06-01, 2025-08-01, 2025-09-01, 2025-12-01, 2025-12-15-preview, 2026-01-01, 2026-01-15-preview, 2026-03-01, 2026-03-15-preview, 2026-04-01, 2026-04-15-preview, 2026-05-01, 2026-05-15-preview, 2026-06-01, 2026-06-15-preview, 2026-07-01, 2026-07-15-preview, 2026-08-01, 2026-08-15-preview, 2026-09-01, 2026-09-15-preview | ok |

## Versions

- Bicep api-versions (71): 2017-08-15, 2019-05-01, 2019-06-01, 2019-07-01, 2019-08-01, 2019-10-01, 2019-11-01, 2020-02-01, 2020-03-01, 2020-05-01, 2020-06-01, 2020-07-01, 2020-08-01, 2020-09-01, 2020-11-01, 2020-12-01, 2021-02-01, 2021-04-01, 2021-04-01-preview, 2021-06-01, 2021-08-01, 2021-10-01, 2022-01-01, 2022-03-01, 2022-05-01, 2022-09-01, 2022-11-01, 2022-11-01-preview, 2023-05-01, 2023-05-01-preview, 2023-07-01, 2023-07-01-preview, 2023-11-01, 2023-11-01-preview, 2024-01-01, 2024-03-01, 2024-03-01-preview, 2024-05-01, 2024-05-01-preview, 2024-07-01, 2024-07-01-preview, 2024-09-01, 2024-09-01-preview, 2025-01-01, 2025-01-01-preview, 2025-03-01, 2025-03-01-preview, 2025-06-01, 2025-07-01-preview, 2025-08-01, 2025-08-01-preview, 2025-09-01, 2025-09-01-preview, 2025-12-01, 2025-12-15-preview, 2026-01-01, 2026-01-15-preview, 2026-03-01, 2026-03-15-preview, 2026-04-01, 2026-04-15-preview, 2026-05-01, 2026-05-15-preview, 2026-06-01, 2026-06-15-preview, 2026-07-01, 2026-07-15-preview, 2026-08-01, 2026-08-15-preview, 2026-09-01, 2026-09-15-preview
- TypeSpec versions (21): 2025-06-01, 2025-08-01, 2025-09-01, 2025-12-01, 2025-12-15-preview, 2026-01-01, 2026-01-15-preview, 2026-03-01, 2026-03-15-preview, 2026-04-01, 2026-04-15-preview, 2026-05-01, 2026-05-15-preview, 2026-06-01, 2026-06-15-preview, 2026-07-01, 2026-07-15-preview, 2026-08-01, 2026-08-15-preview, 2026-09-01, 2026-09-15-preview
- Compared: 2025-06-01, 2025-08-01, 2025-09-01, 2025-12-01, 2025-12-15-preview, 2026-01-01, 2026-01-15-preview, 2026-03-01, 2026-03-15-preview, 2026-04-01, 2026-04-15-preview, 2026-05-01, 2026-05-15-preview, 2026-06-01, 2026-06-15-preview, 2026-07-01, 2026-07-15-preview, 2026-08-01, 2026-08-15-preview, 2026-09-01, 2026-09-15-preview

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 436 | 436 | 436 | 0 | 21 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.NetApp/netAppAccounts/capacityPools/volumes/oldlistReplications | * | 1 operation(s) not returned by resolveArmResources: POST Volumes.oldlistReplications |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 50/71 bicep api-versions have no TypeSpec version (2025-03-01-preview, 2025-07-01-preview, 2025-08-01-preview, 2025-09-01-preview, …) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.NetApp/locations | 21 versions (2026-09-15-preview…) | typespec-only resource (Proxy; ops: none) |

## Recommendations

- **Interface operation not associated with any resource** — Use ArmResource* templates scoped to the right resource/parent (or `@armResourceOperations(Resource)`), so the path aligns with a resource instance path.
