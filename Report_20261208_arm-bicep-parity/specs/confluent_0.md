# confluent_0

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟠 Resource gaps  
**Spec service:** `confluent`  
**Bicep sources (log.out):** `specification/confluent/resource-manager/Microsoft.Confluent/Confluent/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/confluent/resource-manager/Microsoft.Confluent/Confluent` | same-dir | 2024-07-01, 2025-07-17-preview, 2025-08-18-preview, 2026-05-01-preview, 2026-06-02-preview, 2026-10-21-preview | ok |

## Versions

- Bicep api-versions (13): 2020-03-01, 2020-03-01-preview, 2021-03-01-preview, 2021-09-01-preview, 2021-12-01, 2023-08-22, 2024-02-13, 2024-07-01, 2025-07-17-preview, 2025-08-18-preview, 2026-05-01-preview, 2026-06-02-preview, 2026-10-21-preview
- TypeSpec versions (6): 2024-07-01, 2025-07-17-preview, 2025-08-18-preview, 2026-05-01-preview, 2026-06-02-preview, 2026-10-21-preview
- Compared: 2024-07-01, 2025-07-17-preview, 2025-08-18-preview, 2026-05-01-preview, 2026-06-02-preview, 2026-10-21-preview

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 44 | 38 | 38 | 6 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.Confluent/agreements | 6 versions (2026-10-21-preview…) | bicep resource has operations in TypeSpec (provider operation GET list) but resolveArmResources does not return it as a resource |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Confluent/organizations/access/deleteRoleBinding | * | 1 operation(s) not returned by resolveArmResources: DELETE OrganizationResourceRoleBindingIdActions.deleteRoleBinding |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Confluent/organizations/apiKeys | * | 1 operation(s) not returned by resolveArmResources: DELETE OrganizationResourceAPIKeyActions.deleteClusterAPIKey |
| minor | [Resource function (list*) not attached](../issues.md#functionmissing) | Microsoft.Confluent/organizations/access | 6 versions (2026-10-21-preview…) | bicep function createInvitation on Microsoft.Confluent/organizations/access has no POST action/list in TypeSpec resource operations |
| minor | [Resource function (list*) not attached](../issues.md#functionmissing) | Microsoft.Confluent/organizations/access | 6 versions (2026-10-21-preview…) | bicep function createRoleBinding on Microsoft.Confluent/organizations/access has no POST action/list in TypeSpec resource operations |
| minor | [Resource function (list*) not attached](../issues.md#functionmissing) | Microsoft.Confluent/organizations/access | 6 versions (2026-10-21-preview…) | bicep function listClusters on Microsoft.Confluent/organizations/access has no POST action/list in TypeSpec resource operations |
| minor | [Resource function (list*) not attached](../issues.md#functionmissing) | Microsoft.Confluent/organizations/access | 6 versions (2026-10-21-preview…) | bicep function listEnvironments on Microsoft.Confluent/organizations/access has no POST action/list in TypeSpec resource operations |
| minor | [Resource function (list*) not attached](../issues.md#functionmissing) | Microsoft.Confluent/organizations/access | 6 versions (2026-10-21-preview…) | bicep function listInvitations on Microsoft.Confluent/organizations/access has no POST action/list in TypeSpec resource operations |
| minor | [Resource function (list*) not attached](../issues.md#functionmissing) | Microsoft.Confluent/organizations/access | 6 versions (2026-10-21-preview…) | bicep function listRoleBindingNameList on Microsoft.Confluent/organizations/access has no POST action/list in TypeSpec resource operations |
| minor | [Resource function (list*) not attached](../issues.md#functionmissing) | Microsoft.Confluent/organizations/access | 6 versions (2026-10-21-preview…) | bicep function listRoleBindings on Microsoft.Confluent/organizations/access has no POST action/list in TypeSpec resource operations |
| minor | [Resource function (list*) not attached](../issues.md#functionmissing) | Microsoft.Confluent/organizations/access | 6 versions (2026-10-21-preview…) | bicep function listServiceAccounts on Microsoft.Confluent/organizations/access has no POST action/list in TypeSpec resource operations |
| minor | [Resource function (list*) not attached](../issues.md#functionmissing) | Microsoft.Confluent/organizations/access | 6 versions (2026-10-21-preview…) | bicep function listUsers on Microsoft.Confluent/organizations/access has no POST action/list in TypeSpec resource operations |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 7/13 bicep api-versions have no TypeSpec version (2021-09-01-preview, 2021-12-01, 2023-08-22, 2024-02-13, …) |

## Recommendations

- **Operations exist but no ARM resource is resolved** — Model as a resource (`@armResourceOperations` interface over TrackedResource/ProxyResource/ExtensionResource with `ArmResourceRead`/`ArmResourceCreateOrReplace*`).
- **Interface operation not associated with any resource** — Use ArmResource* templates scoped to the right resource/parent (or `@armResourceOperations(Resource)`), so the path aligns with a resource instance path.
- **Resource function (list*) not attached** — Model `listKeys`-style POSTs as `ArmResourceActionSync` on the resource interface.
