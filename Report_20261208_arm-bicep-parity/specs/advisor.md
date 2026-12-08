# advisor

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟠 Resource gaps  
**Spec service:** `advisor`  
**Bicep sources (log.out):** `specification/advisor/resource-manager/Microsoft.Advisor/Advisor/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/advisor/resource-manager/Microsoft.Advisor/Advisor` | same-dir | 2025-05-01-preview, 2026-02-01-preview, 2026-03-01-preview, 2026-08-01-preview, 2026-10-01 | ok |

## Versions

- Bicep api-versions (16): 2016-07-12-preview, 2017-03-31, 2017-04-19, 2020-01-01, 2022-02-01-preview, 2022-09-01, 2022-10-01, 2023-01-01, 2023-09-01-preview, 2024-11-18-preview, 2025-01-01, 2025-05-01-preview, 2026-02-01-preview, 2026-03-01-preview, 2026-08-01-preview, 2026-10-01
- TypeSpec versions (5): 2025-05-01-preview, 2026-02-01-preview, 2026-03-01-preview, 2026-08-01-preview, 2026-10-01
- Compared: 2025-05-01-preview, 2026-02-01-preview, 2026-03-01-preview, 2026-08-01-preview, 2026-10-01

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 38 | 33 | 33 | 5 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.Advisor/configurations | 5 versions (2026-10-01…) | bicep resource has operations in TypeSpec (provider operation GET listBySubscription) but resolveArmResources does not return it as a resource |
| major | [Operation dropped by resolveArmResources](../issues.md#libraryoperation-dropped) | Microsoft.Advisor/predict | * | 1 operation(s) not returned by resolveArmResources: POST predict |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Advisor/recommendations | * | 1 operation(s) not returned by resolveArmResources: PATCH ResourceRecommendationBases.update |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 11/16 bicep api-versions have no TypeSpec version (2023-01-01, 2023-09-01-preview, 2024-11-18-preview, 2025-01-01, …) |

## Recommendations

- **Operations exist but no ARM resource is resolved** — Model as a resource (`@armResourceOperations` interface over TrackedResource/ProxyResource/ExtensionResource with `ArmResourceRead`/`ArmResourceCreateOrReplace*`).
- **Operation dropped by resolveArmResources** — typespec-azure: return interface-less ARM operations in `providerOperations`. Spec workaround: move ops into an `interface` (also satisfies `arm-resource-interface-requires-decorator`, currently suppressed).
- **Interface operation not associated with any resource** — Use ArmResource* templates scoped to the right resource/parent (or `@armResourceOperations(Resource)`), so the path aligns with a resource instance path.
