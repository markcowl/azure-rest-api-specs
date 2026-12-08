# trafficmanager

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟠 Resource gaps  
**Spec service:** `trafficmanager`  
**Bicep sources (log.out):** `specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/trafficmanager/resource-manager/Microsoft.Network/TrafficManager` | same-dir | 2022-04-01, 2026-09-01 | ok |

## Versions

- Bicep api-versions (13): 2015-11-01, 2017-03-01, 2017-05-01, 2017-09-01-preview, 2018-02-01, 2018-03-01, 2018-04-01, 2018-08-01, 2022-04-01, 2022-04-01-preview, 2024-04-01-preview, 2025-01-01-preview, 2026-09-01
- TypeSpec versions (2): 2022-04-01, 2026-09-01
- Compared: 2022-04-01, 2026-09-01

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 14 | 0 | 0 | 14 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| blocker | [Resource absent from TypeSpec](../issues.md#resourcemissing-in-typespec) | Microsoft.Network/trafficmanagerprofiles/AzureEndpoints | 2022-04-01, 2026-09-01 | bicep resource has no corresponding TypeSpec resource or operation path |
| blocker | [Resource absent from TypeSpec](../issues.md#resourcemissing-in-typespec) | Microsoft.Network/trafficmanagerprofiles/ExternalEndpoints | 2022-04-01, 2026-09-01 | bicep resource has no corresponding TypeSpec resource or operation path |
| blocker | [Resource absent from TypeSpec](../issues.md#resourcemissing-in-typespec) | Microsoft.Network/trafficmanagerprofiles/NestedEndpoints | 2022-04-01, 2026-09-01 | bicep resource has no corresponding TypeSpec resource or operation path |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.Network/trafficManagerGeographicHierarchies | 2022-04-01, 2026-09-01 | bicep resource has operations in TypeSpec (operation GET getDefault dropped by resolveArmResources) but resolveArmResources does not return it as a resource |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.Network/trafficmanagerprofiles | 2022-04-01, 2026-09-01 | bicep resource has operations in TypeSpec (operation GET get dropped by resolveArmResources) but resolveArmResources does not return it as a resource |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.Network/trafficmanagerprofiles/heatMaps | 2022-04-01, 2026-09-01 | bicep resource has operations in TypeSpec (operation GET get dropped by resolveArmResources) but resolveArmResources does not return it as a resource |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.Network/trafficManagerUserMetricsKeys | 2022-04-01, 2026-09-01 | bicep resource has operations in TypeSpec (operation GET get dropped by resolveArmResources) but resolveArmResources does not return it as a resource |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Network/trafficmanagerprofiles/{endpointType} | * | 4 operation(s) not returned by resolveArmResources: GET Endpoints.get, PUT Endpoints.createOrUpdate, PATCH Endpoints.update, DELETE Endpoints.delete |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 11/13 bicep api-versions have no TypeSpec version (2018-08-01, 2022-04-01-preview, 2024-04-01-preview, 2025-01-01-preview, …) |

## Recommendations

- **Resource absent from TypeSpec** — Verify the swagger for that version; add the resource (often a separately-maintained swagger file pulled in by the readme tag).
- **Operations exist but no ARM resource is resolved** — Model as a resource (`@armResourceOperations` interface over TrackedResource/ProxyResource/ExtensionResource with `ArmResourceRead`/`ArmResourceCreateOrReplace*`).
- **Interface operation not associated with any resource** — Use ArmResource* templates scoped to the right resource/parent (or `@armResourceOperations(Resource)`), so the path aligns with a resource instance path.
