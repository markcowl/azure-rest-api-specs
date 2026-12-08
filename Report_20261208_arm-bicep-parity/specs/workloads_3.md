# workloads_3

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟡 Older versions only in swagger  
**Spec service:** `workloads`  
**Bicep sources (log.out):** `specification/workloads/resource-manager/Microsoft.Workloads/SAPVirtualInstance/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/workloads/resource-manager/Microsoft.Workloads/SAPVirtualInstance` | same-dir | 2024-09-01 | ok |

## Versions

- Bicep api-versions (2): 2023-10-01-preview, 2024-09-01
- TypeSpec versions (1): 2024-09-01
- Compared: 2024-09-01

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 4 | 4 | 4 | 0 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Workloads/locations/sapVirtualInstanceMetadata/getAvailabilityZoneDetails | * | 1 operation(s) not returned by resolveArmResources: POST SAPVirtualInstances.getAvailabilityZoneDetails |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Workloads/locations/sapVirtualInstanceMetadata/getDiskConfigurations | * | 1 operation(s) not returned by resolveArmResources: POST SAPVirtualInstances.getDiskConfigurations |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Workloads/locations/sapVirtualInstanceMetadata/getSapSupportedSku | * | 1 operation(s) not returned by resolveArmResources: POST SAPVirtualInstances.getSapSupportedSku |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Workloads/locations/sapVirtualInstanceMetadata/getSizingRecommendations | * | 1 operation(s) not returned by resolveArmResources: POST SAPVirtualInstances.getSizingRecommendations |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 1/2 bicep api-versions have no TypeSpec version (2023-10-01-preview) |

## Recommendations

- **Interface operation not associated with any resource** — Use ArmResource* templates scoped to the right resource/parent (or `@armResourceOperations(Resource)`), so the path aligns with a resource instance path.
