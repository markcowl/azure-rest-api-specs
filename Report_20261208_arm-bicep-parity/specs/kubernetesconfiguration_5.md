# kubernetesconfiguration_5

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** ✅ Complete  
**Spec service:** `kubernetesconfiguration`  
**Bicep sources (log.out):** `specification/kubernetesconfiguration/resource-manager/Microsoft.KubernetesConfiguration/operations/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/kubernetesconfiguration/resource-manager/Microsoft.KubernetesConfiguration/operations` | same-dir | 2025-03-01, 2025-04-01, 2026-06-15-preview, 2026-07-01-preview | ok |

## Versions

- Bicep api-versions (0): none
- TypeSpec versions (4): 2025-03-01, 2025-04-01, 2026-06-15-preview, 2026-07-01-preview
- Compared: none

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 0 | 0 | 0 | 0 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.KubernetesConfiguration/operations | * | 1 operation(s) not returned by resolveArmResources: GET OperationStatusOperationGroup.list |

## Recommendations

- **Interface operation not associated with any resource** — Use ArmResource* templates scoped to the right resource/parent (or `@armResourceOperations(Resource)`), so the path aligns with a resource instance path.
