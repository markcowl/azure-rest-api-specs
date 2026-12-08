# azurestackhci_2

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** ✅ Complete  
**Spec service:** `azurestackhci`  
**Bicep sources (log.out):** `specification/azurestackhci/resource-manager/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/azurestackhci/resource-manager/Microsoft.AzureStackHCI/StackHCI` | descendant | 2026-02-01, 2026-04-30, 2026-10-01, 2027-01-01, 2027-01-15-preview | ok |
| `specification/azurestackhci/resource-manager/Microsoft.AzureStackHCI/StackHCIVM` | descendant | 2024-02-01-preview, 2024-05-01-preview, 2024-08-01-preview, 2024-10-01-preview, 2025-02-01-preview, 2025-04-01-preview, 2025-06-01-preview, 2025-09-01-preview, 2026-02-01-preview, 2026-04-01-preview, 2026-07-01-preview | ok |

## Versions

- Bicep api-versions (0): none
- TypeSpec versions (16): 2024-02-01-preview, 2024-05-01-preview, 2024-08-01-preview, 2024-10-01-preview, 2025-02-01-preview, 2025-04-01-preview, 2025-06-01-preview, 2025-09-01-preview, 2026-02-01, 2026-02-01-preview, 2026-04-01-preview, 2026-04-30, 2026-07-01-preview, 2026-10-01, 2027-01-01, 2027-01-15-preview
- Compared: none

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 0 | 0 | 0 | 0 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.AzureStackHCI/locations/validateOwnershipVouchers | * | 1 operation(s) not returned by resolveArmResources: POST OwnershipVouchers.validate |

## Recommendations

- **Interface operation not associated with any resource** — Use ArmResource* templates scoped to the right resource/parent (or `@armResourceOperations(Resource)`), so the path aligns with a resource instance path.
