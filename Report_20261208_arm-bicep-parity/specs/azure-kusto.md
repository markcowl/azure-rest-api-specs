# azure-kusto

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟠 Resource gaps  
**Spec service:** `azure-kusto`  
**Bicep sources (log.out):** `specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto` | same-dir | 2025-02-14 | ok |

## Versions

- Bicep api-versions (18): 2018-09-07-preview, 2019-01-21, 2019-05-15, 2019-09-07, 2019-11-09, 2020-02-15, 2020-06-14, 2020-09-18, 2021-01-01, 2021-08-27, 2022-02-01, 2022-07-07, 2022-11-11, 2022-12-29, 2023-05-02, 2023-08-15, 2024-04-13, 2025-02-14
- TypeSpec versions (1): 2025-02-14
- Compared: 2025-02-14

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 11 | 10 | 9 | 1 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.Kusto/clusters/databases/dataConnections | 2025-02-14 | bicep resource has operations in TypeSpec (operation GET get dropped by resolveArmResources) but resolveArmResources does not return it as a resource |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Kusto/clusters/databases | * | 5 operation(s) not returned by resolveArmResources: GET Databases.get, PUT Databases.createOrUpdate, PATCH Databases.update, DELETE Databases.delete, … |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Kusto/clusters/databases/addPrincipals | * | 1 operation(s) not returned by resolveArmResources: POST Databases.addPrincipals |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Kusto/clusters/databases/checkNameAvailability | * | 1 operation(s) not returned by resolveArmResources: POST Databases.dataConnectionsCheckNameAvailability |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Kusto/clusters/databases/checkPrincipalAssignmentNameAvailability | * | 1 operation(s) not returned by resolveArmResources: POST Databases.checkNameAvailability |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Kusto/clusters/databases/dataConnectionValidation | * | 1 operation(s) not returned by resolveArmResources: POST Databases.dataConnectionValidation |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Kusto/clusters/databases/inviteFollower | * | 1 operation(s) not returned by resolveArmResources: POST Databases.inviteFollower |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Kusto/clusters/databases/listPrincipals | * | 1 operation(s) not returned by resolveArmResources: POST Databases.listPrincipals |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Kusto/clusters/databases/removePrincipals | * | 1 operation(s) not returned by resolveArmResources: POST Databases.removePrincipals |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Kusto/clusters/databases/scriptsCheckNameAvailability | * | 1 operation(s) not returned by resolveArmResources: POST Databases.scriptsCheckNameAvailability |
| major | [No readable scope (GET not associated)](../issues.md#scopereadable-missing) | Microsoft.Kusto/clusters/databases | 2025-02-14 | bicep readable=ResourceGroup; typespec read ops derive None |
| major | [No writable scope (PUT not associated)](../issues.md#scopewritable-missing) | Microsoft.Kusto/clusters/databases | 2025-02-14 | bicep writable=ResourceGroup; typespec PUT ops derive None |
| minor | [`properties` bag differs](../issues.md#modelproperties-bag) | Microsoft.Kusto/clusters/databases | 2025-02-14 | extra: aadobjectid, principalid, principalname, principaltype, provisioningstate, role, tenantid, tenantname |
| minor | [Top-level envelope properties differ](../issues.md#modeltop-level-properties) | Microsoft.Kusto/clusters/databases | 2025-02-14 | missing in typespec: kind, location; extra in typespec: properties |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 17/18 bicep api-versions have no TypeSpec version (2022-12-29, 2023-05-02, 2023-08-15, 2024-04-13, …) |

## Recommendations

- **Operations exist but no ARM resource is resolved** — Model as a resource (`@armResourceOperations` interface over TrackedResource/ProxyResource/ExtensionResource with `ArmResourceRead`/`ArmResourceCreateOrReplace*`).
- **Interface operation not associated with any resource** — Use ArmResource* templates scoped to the right resource/parent (or `@armResourceOperations(Resource)`), so the path aligns with a resource instance path.
- **No readable scope (GET not associated)** — Put `get is ArmResourceRead<T>` in the resource's interface (not as an action or custom op).
- **No writable scope (PUT not associated)** — Use `ArmResourceCreateOrReplaceAsync/Sync` (or `ArmResourceCreateOrUpdateAsync`) in the resource interface.
- **`properties` bag differs** — Check @added/@removed versioning, `@visibility` and polymorphic bags.
- **Top-level envelope properties differ** — Use the standard envelope property templates matching the swagger.
