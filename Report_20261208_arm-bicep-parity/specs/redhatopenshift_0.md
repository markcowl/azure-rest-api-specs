# redhatopenshift_0

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** ✅ Complete  
**Spec service:** `redhatopenshift`  
**Bicep sources (log.out):** `specification/redhatopenshift/resource-manager/Microsoft.RedHatOpenShift/hcpopenshiftclusters/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/redhatopenshift/resource-manager/Microsoft.RedHatOpenShift/hcpopenshiftclusters` | same-dir | 2024-06-10-preview, 2025-12-23-preview, 2026-06-30-preview, 2026-09-01-preview, 2026-10-01 | ok |

## Versions

- Bicep api-versions (5): 2024-06-10-preview, 2025-12-23-preview, 2026-06-30-preview, 2026-09-01-preview, 2026-10-01
- TypeSpec versions (5): 2024-06-10-preview, 2025-12-23-preview, 2026-06-30-preview, 2026-09-01-preview, 2026-10-01
- Compared: 2024-06-10-preview, 2025-12-23-preview, 2026-06-30-preview, 2026-09-01-preview, 2026-10-01

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 25 | 25 | 25 | 0 | 5 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.RedHatOpenShift/hcpOpenShiftClusters/noRequestModelRequestAdminCredential | * | 1 operation(s) not returned by resolveArmResources: POST HcpOpenShiftClusters.noRequestModelRequestAdminCredential |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.RedHatOpenShift/locations | 5 versions (2026-10-01…) | typespec-only resource (Proxy; ops: none) |

## Recommendations

- **Interface operation not associated with any resource** — Use ArmResource* templates scoped to the right resource/parent (or `@armResourceOperations(Resource)`), so the path aligns with a resource instance path.
