# solutions_1

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** ✅ Complete  
**Spec service:** `solutions`  
**Bicep sources (log.out):** `specification/solutions/resource-manager/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/solutions/resource-manager/Microsoft.Solutions/Solutions` | descendant | 2023-12-01-preview | ok |

## Versions

- Bicep api-versions (0): none
- TypeSpec versions (1): 2023-12-01-preview
- Compared: none

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 0 | 0 | 0 | 0 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| major | [Operation dropped by resolveArmResources](../issues.md#libraryoperation-dropped) | Microsoft.Solutions/portalRegistryPackage | * | 1 operation(s) not returned by resolveArmResources: POST portalRegistryPackage |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Solutions/applicationDefinitions | * | 10 operation(s) not returned by resolveArmResources: GET ApplicationDefinitions.get, PUT ApplicationDefinitions.createOrUpdate, PATCH ApplicationDefinitions.update, DELETE ApplicationDefinitions.delete, … |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Solutions/applications | * | 6 operation(s) not returned by resolveArmResources: GET Applications.get, PUT Applications.createOrUpdate, PATCH Applications.update, DELETE Applications.delete, … |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Solutions/applications/listAllowedUpgradePlans | * | 1 operation(s) not returned by resolveArmResources: POST Applications.listAllowedUpgradePlans |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Solutions/applications/listTokens | * | 1 operation(s) not returned by resolveArmResources: POST Applications.listTokens |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Solutions/applications/refreshPermissions | * | 1 operation(s) not returned by resolveArmResources: POST Applications.refreshPermissions |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Solutions/applications/updateAccess | * | 1 operation(s) not returned by resolveArmResources: POST Applications.updateAccess |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Solutions/jitRequests | * | 6 operation(s) not returned by resolveArmResources: GET JitRequestDefinitions.get, PUT JitRequestDefinitions.createOrUpdate, PATCH JitRequestDefinitions.update, DELETE JitRequestDefinitions.delete, … |

## Recommendations

- **Operation dropped by resolveArmResources** — typespec-azure: return interface-less ARM operations in `providerOperations`. Spec workaround: move ops into an `interface` (also satisfies `arm-resource-interface-requires-decorator`, currently suppressed).
- **Interface operation not associated with any resource** — Use ArmResource* templates scoped to the right resource/parent (or `@armResourceOperations(Resource)`), so the path aligns with a resource instance path.
