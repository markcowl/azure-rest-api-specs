# app_0

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟠 Resource gaps  
**Spec service:** `app`  
**Bicep sources (log.out):** `specification/app/resource-manager/Microsoft.App/ContainerApps/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/app/resource-manager/Microsoft.App/ContainerApps` | same-dir | 2025-10-02-preview, 2026-01-01, 2026-03-02-preview, 2026-07-01 | ok |

## Versions

- Bicep api-versions (21): 2022-01-01-preview, 2022-03-01, 2022-06-01-preview, 2022-10-01, 2022-11-01-preview, 2023-04-01-preview, 2023-05-01, 2023-05-02-preview, 2023-08-01-preview, 2023-11-02-preview, 2024-02-02-preview, 2024-03-01, 2024-08-02-preview, 2024-10-02-preview, 2025-01-01, 2025-02-02-preview, 2025-07-01, 2025-10-02-preview, 2026-01-01, 2026-03-02-preview, 2026-07-01
- TypeSpec versions (4): 2025-10-02-preview, 2026-01-01, 2026-03-02-preview, 2026-07-01
- Compared: 2025-10-02-preview, 2026-01-01, 2026-03-02-preview, 2026-07-01

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 151 | 149 | 141 | 2 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.App/containerApps/privateLinkResources | 2026-07-01 | bicep resource has operations in TypeSpec (operation GET list dropped by resolveArmResources) but resolveArmResources does not return it as a resource |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.App/managedEnvironments/privateLinkResources | 2026-07-01 | bicep resource has operations in TypeSpec (action GET list on Microsoft.App/managedEnvironments) but resolveArmResources does not return it as a resource |
| major | [Operation dropped by resolveArmResources](../issues.md#libraryoperation-dropped) | Microsoft.App/getCustomDomainVerificationId | * | 1 operation(s) not returned by resolveArmResources: POST getCustomDomainVerificationId |
| major | [Singleton name not encoded](../issues.md#namesingleton-missing) | Microsoft.App/containerApps/detectorProperties | 4 versions (2026-07-01…) | bicep name is constrained to [rootApi]; typespec resource has no @singleton or literal name |
| major | [Singleton name not encoded](../issues.md#namesingleton-missing) | Microsoft.App/managedEnvironments/detectorProperties | 4 versions (2026-07-01…) | bicep name is constrained to [rootApi]; typespec resource has no @singleton or literal name |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.App/managedEnvironments/httpRouteConfigs | * | 2 operation(s) not returned by resolveArmResources: PATCH HttpRouteConfigs.update, DELETE HttpRouteConfigs.delete |
| minor | [Resource function (list*) not attached](../issues.md#functionmissing) | Microsoft.App/functions | 2025-10-02-preview, 2026-07-01 | bicep function invoke on Microsoft.App/functions has no POST action/list in TypeSpec resource operations |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 17/21 bicep api-versions have no TypeSpec version (2024-10-02-preview, 2025-01-01, 2025-02-02-preview, 2025-07-01, …) |

## Recommendations

- **Operations exist but no ARM resource is resolved** — Model as a resource (`@armResourceOperations` interface over TrackedResource/ProxyResource/ExtensionResource with `ArmResourceRead`/`ArmResourceCreateOrReplace*`).
- **Operation dropped by resolveArmResources** — typespec-azure: return interface-less ARM operations in `providerOperations`. Spec workaround: move ops into an `interface` (also satisfies `arm-resource-interface-requires-decorator`, currently suppressed).
- **Singleton name not encoded** — Put the closed set on the resource key: `@singleton("default")`, or `ResourceNameParameter<..., Type = ChannelName>` / a literal-union key type, and drop per-operation key overrides.
- **Interface operation not associated with any resource** — Use ArmResource* templates scoped to the right resource/parent (or `@armResourceOperations(Resource)`), so the path aligns with a resource instance path.
- **Resource function (list*) not attached** — Model `listKeys`-style POSTs as `ArmResourceActionSync` on the resource interface.
