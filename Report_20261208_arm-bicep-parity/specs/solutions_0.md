# solutions_0

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟠 Resource gaps  
**Spec service:** `solutions`  
**Bicep sources (log.out):** `specification/solutions/resource-manager/Microsoft.Solutions/Solutions/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/solutions/resource-manager/Microsoft.Solutions/Solutions` | same-dir | 2023-12-01-preview | ok |

## Versions

- Bicep api-versions (11): 2017-09-01, 2017-12-01, 2018-02-01, 2018-03-01, 2018-06-01, 2018-09-01-preview, 2019-07-01, 2020-08-21-preview, 2021-02-01-preview, 2021-07-01, 2023-12-01-preview
- TypeSpec versions (1): 2023-12-01-preview
- Compared: 2023-12-01-preview

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 3 | 0 | 0 | 3 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.Solutions/applicationDefinitions | 2023-12-01-preview | bicep resource has operations in TypeSpec (operation GET get dropped by resolveArmResources) but resolveArmResources does not return it as a resource |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.Solutions/applications | 2023-12-01-preview | bicep resource has operations in TypeSpec (operation GET get dropped by resolveArmResources) but resolveArmResources does not return it as a resource |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.Solutions/jitRequests | 2023-12-01-preview | bicep resource has operations in TypeSpec (operation GET get dropped by resolveArmResources) but resolveArmResources does not return it as a resource |
| major | [Operation dropped by resolveArmResources](../issues.md#libraryoperation-dropped) | Microsoft.Solutions/portalRegistryPackage | * | 1 operation(s) not returned by resolveArmResources: POST portalRegistryPackage |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Solutions/applications/listAllowedUpgradePlans | * | 1 operation(s) not returned by resolveArmResources: POST Applications.listAllowedUpgradePlans |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Solutions/applications/listTokens | * | 1 operation(s) not returned by resolveArmResources: POST Applications.listTokens |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Solutions/applications/refreshPermissions | * | 1 operation(s) not returned by resolveArmResources: POST Applications.refreshPermissions |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Solutions/applications/updateAccess | * | 1 operation(s) not returned by resolveArmResources: POST Applications.updateAccess |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 10/11 bicep api-versions have no TypeSpec version (2019-07-01, 2020-08-21-preview, 2021-02-01-preview, 2021-07-01, …) |

## Recommendations

- **Operations exist but no ARM resource is resolved** — Model as a resource (`@armResourceOperations` interface over TrackedResource/ProxyResource/ExtensionResource with `ArmResourceRead`/`ArmResourceCreateOrReplace*`).
- **Operation dropped by resolveArmResources** — typespec-azure: return interface-less ARM operations in `providerOperations`. Spec workaround: move ops into an `interface` (also satisfies `arm-resource-interface-requires-decorator`, currently suppressed).
- **Interface operation not associated with any resource** — Use ArmResource* templates scoped to the right resource/parent (or `@armResourceOperations(Resource)`), so the path aligns with a resource instance path.
