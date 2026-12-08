# appconfiguration

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟠 Resource gaps  
**Spec service:** `appconfiguration`  
**Bicep sources (log.out):** `specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration` | same-dir | 2025-02-01-preview, 2025-06-01-preview, 2025-08-01-preview | ok |

## Versions

- Bicep api-versions (18): 2019-02-01-preview, 2019-10-01, 2019-11-01-preview, 2020-06-01, 2020-07-01-preview, 2021-03-01-preview, 2021-10-01-preview, 2022-03-01-preview, 2022-05-01, 2023-03-01, 2023-08-01-preview, 2023-09-01-preview, 2024-05-01, 2024-06-01, 2024-06-15-preview, 2025-02-01-preview, 2025-06-01-preview, 2025-08-01-preview
- TypeSpec versions (3): 2025-02-01-preview, 2025-06-01-preview, 2025-08-01-preview
- Compared: 2025-02-01-preview, 2025-06-01-preview, 2025-08-01-preview

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 22 | 18 | 18 | 4 | 3 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.AppConfiguration/configurationStores/networkSecurityPerimeterConfigurations | 2025-08-01-preview | bicep resource has operations in TypeSpec (operation GET get dropped by resolveArmResources) but resolveArmResources does not return it as a resource |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.AppConfiguration/configurationStores/snapshots | 2025-02-01-preview, 2025-06-01-preview, 2025-08-01-preview | bicep resource has operations in TypeSpec (operation GET get dropped by resolveArmResources) but resolveArmResources does not return it as a resource |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.AppConfiguration/configurationStores/networkSecurityPerimeterConfigurations/reconcile | * | 1 operation(s) not returned by resolveArmResources: POST NetworkSecurityPerimeterConfigurations.reconcile |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 15/18 bicep api-versions have no TypeSpec version (2023-09-01-preview, 2024-05-01, 2024-06-01, 2024-06-15-preview, …) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.AppConfiguration/locations | 2025-02-01-preview, 2025-06-01-preview, 2025-08-01-preview | typespec-only resource (Proxy; ops: none) |

## Recommendations

- **Operations exist but no ARM resource is resolved** — Model as a resource (`@armResourceOperations` interface over TrackedResource/ProxyResource/ExtensionResource with `ArmResourceRead`/`ArmResourceCreateOrReplace*`).
- **Interface operation not associated with any resource** — Use ArmResource* templates scoped to the right resource/parent (or `@armResourceOperations(Resource)`), so the path aligns with a resource instance path.
