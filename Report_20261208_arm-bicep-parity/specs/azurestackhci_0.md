# azurestackhci_0

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟡 Older versions only in swagger  
**Spec service:** `azurestackhci`  
**Bicep sources (log.out):** `specification/azurestackhci/resource-manager/Microsoft.AzureStackHCI/StackHCI/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/azurestackhci/resource-manager/Microsoft.AzureStackHCI/StackHCI` | same-dir | 2026-02-01, 2026-04-30, 2026-10-01, 2027-01-01, 2027-01-15-preview | ok |

## Versions

- Bicep api-versions (37): 2020-03-01-preview, 2020-10-01, 2021-01-01-preview, 2021-09-01, 2021-09-01-preview, 2022-01-01, 2022-03-01, 2022-05-01, 2022-09-01, 2022-10-01, 2022-12-01, 2022-12-15-preview, 2023-02-01, 2023-03-01, 2023-06-01, 2023-08-01, 2023-08-01-preview, 2023-11-01-preview, 2024-01-01, 2024-02-15-preview, 2024-04-01, 2024-09-01-preview, 2024-12-01-preview, 2025-02-01-preview, 2025-09-15-preview, 2025-10-01, 2025-11-01-preview, 2025-12-01-preview, 2026-02-01, 2026-02-15-preview, 2026-03-01-preview, 2026-04-01-preview, 2026-04-30, 2026-05-01-preview, 2026-10-01, 2026-10-15-preview, 2026-11-01-preview
- TypeSpec versions (5): 2026-02-01, 2026-04-30, 2026-10-01, 2027-01-01, 2027-01-15-preview
- Compared: 2026-02-01, 2026-04-30, 2026-10-01

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 51 | 51 | 51 | 0 | 6 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.AzureStackHCI/locations/validateOwnershipVouchers | * | 1 operation(s) not returned by resolveArmResources: POST OwnershipVouchers.validate |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 34/37 bicep api-versions have no TypeSpec version (2026-04-01-preview, 2026-05-01-preview, 2026-10-15-preview, 2026-11-01-preview, …) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.AzureStackHCI/clusters/publishers | 2026-02-01, 2026-04-30, 2026-10-01 | typespec-only resource (Proxy; ops: none) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.AzureStackHCI/locations | 2026-02-01, 2026-04-30, 2026-10-01 | typespec-only resource (Proxy; ops: none) |

## Recommendations

- **Interface operation not associated with any resource** — Use ArmResource* templates scoped to the right resource/parent (or `@armResourceOperations(Resource)`), so the path aligns with a resource instance path.
