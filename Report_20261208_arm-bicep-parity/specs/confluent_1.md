# confluent_1

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** ✅ Complete  
**Spec service:** `confluent`  
**Bicep sources (log.out):** `specification/confluent/resource-manager/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/confluent/resource-manager/Microsoft.Confluent/Confluent` | descendant | 2024-07-01, 2025-07-17-preview, 2025-08-18-preview, 2026-05-01-preview, 2026-06-02-preview, 2026-10-21-preview | ok |

## Versions

- Bicep api-versions (0): none
- TypeSpec versions (6): 2024-07-01, 2025-07-17-preview, 2025-08-18-preview, 2026-05-01-preview, 2026-06-02-preview, 2026-10-21-preview
- Compared: none

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 0 | 0 | 0 | 0 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Confluent/organizations/access/deleteRoleBinding | * | 1 operation(s) not returned by resolveArmResources: DELETE OrganizationResourceRoleBindingIdActions.deleteRoleBinding |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Confluent/organizations/apiKeys | * | 1 operation(s) not returned by resolveArmResources: DELETE OrganizationResourceAPIKeyActions.deleteClusterAPIKey |

## Recommendations

- **Interface operation not associated with any resource** — Use ArmResource* templates scoped to the right resource/parent (or `@armResourceOperations(Resource)`), so the path aligns with a resource instance path.
