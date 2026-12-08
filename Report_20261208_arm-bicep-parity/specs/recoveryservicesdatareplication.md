# recoveryservicesdatareplication

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟡 Older versions only in swagger  
**Spec service:** `recoveryservicesdatareplication`  
**Bicep sources (log.out):** `specification/recoveryservicesdatareplication/resource-manager/Microsoft.DataReplication/DataReplication/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/recoveryservicesdatareplication/resource-manager/Microsoft.DataReplication/DataReplication` | same-dir | 2024-09-01, 2026-05-01 | ok |

## Versions

- Bicep api-versions (3): 2021-02-16-preview, 2024-09-01, 2026-05-01
- TypeSpec versions (2): 2024-09-01, 2026-05-01
- Compared: 2024-09-01, 2026-05-01

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 24 | 24 | 24 | 0 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.DataReplication/deployments/preflight | * | 1 operation(s) not returned by resolveArmResources: POST DeploymentPreflight.post |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.DataReplication/locations/operationResults | * | 1 operation(s) not returned by resolveArmResources: GET LocationBasedOperationResults.get |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.DataReplication/operationResults/subscriptions/resourceGroups/{operationId} | * | 1 operation(s) not returned by resolveArmResources: GET OperationResults.get |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 1/3 bicep api-versions have no TypeSpec version (2021-02-16-preview) |

## Recommendations

- **Interface operation not associated with any resource** — Use ArmResource* templates scoped to the right resource/parent (or `@armResourceOperations(Resource)`), so the path aligns with a resource instance path.
