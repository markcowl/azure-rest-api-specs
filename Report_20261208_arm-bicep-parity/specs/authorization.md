# authorization

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟠 Resource gaps  
**Spec service:** `authorization`  
**Bicep sources (log.out):** `specification/authorization/resource-manager/Microsoft.Authorization/Authorization/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview` | descendant | 2021-12-01-preview | ok |
| `specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AttributeNamespaces` | descendant | 2025-12-01-preview | ok |
| `specification/authorization/resource-manager/Microsoft.Authorization/Authorization/Authorization` | descendant | 2024-09-01-preview | ok |
| `specification/authorization/resource-manager/Microsoft.Authorization/Authorization/ClassicAdmin` | descendant | 2015-07-01 | ok |
| `specification/authorization/resource-manager/Microsoft.Authorization/Authorization/DenyAssignment` | descendant | 2024-07-01-preview | ok |
| `specification/authorization/resource-manager/Microsoft.Authorization/Authorization/PrivilegedAccess` | descendant | 2026-06-01-preview | ok |
| `specification/authorization/resource-manager/Microsoft.Authorization/Authorization/ProviderOperations` | descendant | 2022-04-01 | ok |
| `specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleAssignment` | descendant | 2022-04-01 | ok |
| `specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleDefinitions` | descendant | 2022-05-01-preview | ok |
| `specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleManagementAlerts` | descendant | 2022-08-01-preview | ok |

## Versions

- Bicep api-versions (24): 2015-07-01, 2017-10-01-preview, 2018-01-01-preview, 2018-05-01-preview, 2018-09-01-preview, 2020-03-01-preview, 2020-04-01-preview, 2020-08-01-preview, 2020-10-01, 2020-10-01-preview, 2021-01-01-preview, 2021-03-01-preview, 2021-07-01-preview, 2021-11-16-preview, 2021-12-01-preview, 2022-04-01, 2022-04-01-preview, 2022-05-01-preview, 2022-08-01-preview, 2024-02-01-preview, 2024-07-01-preview, 2024-09-01-preview, 2025-12-01-preview, 2026-06-01-preview
- TypeSpec versions (9): 2015-07-01, 2021-12-01-preview, 2022-04-01, 2022-05-01-preview, 2022-08-01-preview, 2024-07-01-preview, 2024-09-01-preview, 2025-12-01-preview, 2026-06-01-preview
- Compared: 2015-07-01, 2021-12-01-preview, 2022-04-01, 2022-05-01-preview, 2022-08-01-preview, 2024-07-01-preview, 2024-09-01-preview, 2025-12-01-preview, 2026-06-01-preview

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 25 | 21 | 20 | 4 | 2 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| blocker | [Resource absent from TypeSpec](../issues.md#resourcemissing-in-typespec) | Microsoft.Authorization/roleAssignments | 2015-07-01 | bicep resource has no corresponding TypeSpec resource or operation path |
| blocker | [Resource absent from TypeSpec](../issues.md#resourcemissing-in-typespec) | Microsoft.Authorization/roleDefinitions | 2015-07-01, 2022-04-01 | bicep resource has no corresponding TypeSpec resource or operation path |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.Authorization/privilegedResourceFavorites | 2026-06-01-preview | bicep resource has operations in TypeSpec (provider operation GET list) but resolveArmResources does not return it as a resource |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) |  | * | 1 operation(s) not returned by resolveArmResources: GET RoleDefinitionsByIdOperationGroup.getById |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Authorization/permissions | * | 1 operation(s) not returned by resolveArmResources: GET PermissionsOperationGroup.listForResource |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Authorization/providerOperations | * | 2 operation(s) not returned by resolveArmResources: GET ProviderOperationsMetadataOperationGroup.get, GET ProviderOperationsMetadataOperationGroup.list |
| minor | [Resource function (list*) not attached](../issues.md#functionmissing) | Microsoft.Authorization/accessReviewHistoryDefinitions/instances | 2021-12-01-preview | bicep function generateDownloadUri on Microsoft.Authorization/accessReviewHistoryDefinitions/instances has no POST action/list in TypeSpec resource operations |
| minor | [Top-level envelope properties differ](../issues.md#modeltop-level-properties) | Microsoft.Authorization/attributeNamespaces | 2025-12-01-preview | extra in typespec: properties |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 15/24 bicep api-versions have no TypeSpec version (2021-07-01-preview, 2021-11-16-preview, 2022-04-01-preview, 2024-02-01-preview, …) |
| info | [Parameterized type segment](../issues.md#resourceextra-parameterized) | / | 2022-04-01 | typespec-only resource (Proxy; ops: read,createOrUpdate,delete) |
| info | [Parameterized type segment](../issues.md#resourceextra-parameterized) | / | 2024-07-01-preview | typespec-only resource (Proxy; ops: read) |

## Recommendations

- **Resource absent from TypeSpec** — Verify the swagger for that version; add the resource (often a separately-maintained swagger file pulled in by the readme tag).
- **Operations exist but no ARM resource is resolved** — Model as a resource (`@armResourceOperations` interface over TrackedResource/ProxyResource/ExtensionResource with `ArmResourceRead`/`ArmResourceCreateOrReplace*`).
- **Interface operation not associated with any resource** — Use ArmResource* templates scoped to the right resource/parent (or `@armResourceOperations(Resource)`), so the path aligns with a resource instance path.
- **Resource function (list*) not attached** — Model `listKeys`-style POSTs as `ArmResourceActionSync` on the resource interface.
- **Top-level envelope properties differ** — Use the standard envelope property templates matching the swagger.
