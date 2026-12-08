# managednetworkfabric_0

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟡 Older versions only in swagger  
**Spec service:** `managednetworkfabric`  
**Bicep sources (log.out):** `specification/managednetworkfabric/resource-manager/Microsoft.ManagedNetworkFabric/ManagedNetworkFabric/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/managednetworkfabric/resource-manager/Microsoft.ManagedNetworkFabric/ManagedNetworkFabric` | same-dir | 2024-02-15-preview, 2024-06-15-preview, 2025-07-15, 2026-01-15-preview | ok |

## Versions

- Bicep api-versions (6): 2023-02-01-preview, 2023-06-15, 2024-02-15-preview, 2024-06-15-preview, 2025-07-15, 2026-01-15-preview
- TypeSpec versions (4): 2024-02-15-preview, 2024-06-15-preview, 2025-07-15, 2026-01-15-preview
- Compared: 2024-02-15-preview, 2024-06-15-preview, 2025-07-15, 2026-01-15-preview

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 101 | 101 | 101 | 0 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.ManagedNetworkFabric/networkFabrics/validateConfigurationDeprecated | * | 1 operation(s) not returned by resolveArmResources: POST NetworkFabrics.validateConfigurationDeprecated |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 2/6 bicep api-versions have no TypeSpec version (2023-02-01-preview, 2023-06-15) |

## Recommendations

- **Interface operation not associated with any resource** — Use ArmResource* templates scoped to the right resource/parent (or `@armResourceOperations(Resource)`), so the path aligns with a resource instance path.
