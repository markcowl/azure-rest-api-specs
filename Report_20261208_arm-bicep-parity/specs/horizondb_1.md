# horizondb_1

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** ✅ Complete  
**Spec service:** `horizondb`  
**Bicep sources (log.out):** `specification/horizondb/resource-manager/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/horizondb/resource-manager/Microsoft.HorizonDb/HorizonDb` | descendant | 2026-10-01-preview | ok |

## Versions

- Bicep api-versions (0): none
- TypeSpec versions (1): 2026-10-01-preview
- Compared: none

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 0 | 0 | 0 | 0 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.HorizonDb/clusters/privateEndpointConnections | * | 4 operation(s) not returned by resolveArmResources: GET PrivateEndpointConnections.get, GET PrivateEndpointConnections.list, PUT PrivateEndpointConnections.approveOrReject, DELETE PrivateEndpointConnections.delete |

## Recommendations

- **Interface operation not associated with any resource** — Use ArmResource* templates scoped to the right resource/parent (or `@armResourceOperations(Resource)`), so the path aligns with a resource instance path.
