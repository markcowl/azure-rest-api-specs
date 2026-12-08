# workloads_5

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** ✅ Complete  
**Spec service:** `workloads`  
**Bicep sources (log.out):** `specification/workloads/resource-manager/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/workloads/resource-manager/Microsoft.Workloads/monitors` | descendant | 2023-12-01-preview, 2024-02-01-preview | ok |
| `specification/workloads/resource-manager/Microsoft.Workloads/SAPDiscoverySites` | descendant | 2023-10-01-preview | ok |
| `specification/workloads/resource-manager/Microsoft.Workloads/SAPVirtualInstance` | descendant | 2024-09-01 | ok |

## Versions

- Bicep api-versions (0): none
- TypeSpec versions (4): 2023-10-01-preview, 2023-12-01-preview, 2024-02-01-preview, 2024-09-01
- Compared: none

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 0 | 0 | 0 | 0 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Workloads/locations/sapVirtualInstanceMetadata/getAvailabilityZoneDetails | * | 1 operation(s) not returned by resolveArmResources: POST SAPVirtualInstances.getAvailabilityZoneDetails |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Workloads/locations/sapVirtualInstanceMetadata/getDiskConfigurations | * | 1 operation(s) not returned by resolveArmResources: POST SAPVirtualInstances.getDiskConfigurations |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Workloads/locations/sapVirtualInstanceMetadata/getSapSupportedSku | * | 1 operation(s) not returned by resolveArmResources: POST SAPVirtualInstances.getSapSupportedSku |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Workloads/locations/sapVirtualInstanceMetadata/getSizingRecommendations | * | 1 operation(s) not returned by resolveArmResources: POST SAPVirtualInstances.getSizingRecommendations |

## Recommendations

- **Interface operation not associated with any resource** — Use ArmResource* templates scoped to the right resource/parent (or `@armResourceOperations(Resource)`), so the path aligns with a resource instance path.
