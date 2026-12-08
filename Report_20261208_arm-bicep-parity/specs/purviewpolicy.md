# purviewpolicy

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** ✅ Complete  
**Spec service:** `purviewpolicy`  
**Bicep sources (log.out):** `specification/purviewpolicy/resource-manager/Microsoft.Purview/PurviewPolicy/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/purviewpolicy/resource-manager/Microsoft.Purview/PurviewPolicy` | same-dir | 2023-06-01-preview | ok |

## Versions

- Bicep api-versions (0): none
- TypeSpec versions (1): 2023-06-01-preview
- Compared: none

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 0 | 0 | 0 | 0 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Purview/policies | * | 1 operation(s) not returned by resolveArmResources: GET PurviewPolicies.list |

## Recommendations

- **Interface operation not associated with any resource** — Use ArmResource* templates scoped to the right resource/parent (or `@armResourceOperations(Resource)`), so the path aligns with a resource instance path.
