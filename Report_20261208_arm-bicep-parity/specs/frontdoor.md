# frontdoor

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟠 Resource gaps  
**Spec service:** `frontdoor`  
**Bicep sources (log.out):** `specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor` | same-dir | 2025-10-01, 2025-11-01, 2026-04-01 | ok |

## Versions

- Bicep api-versions (17): 2018-08-01, 2019-03-01, 2019-04-01, 2019-05-01, 2019-10-01, 2019-11-01, 2020-01-01, 2020-04-01, 2020-05-01, 2020-11-01, 2021-06-01, 2022-05-01, 2024-02-01, 2025-03-01, 2025-10-01, 2025-11-01, 2026-04-01
- TypeSpec versions (3): 2025-10-01, 2025-11-01, 2026-04-01
- Compared: 2025-10-01, 2025-11-01, 2026-04-01

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 18 | 0 | 0 | 18 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.Network/frontDoors | 2025-10-01, 2025-11-01, 2026-04-01 | bicep resource has operations in TypeSpec (operation GET get dropped by resolveArmResources) but resolveArmResources does not return it as a resource |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.Network/frontDoors/frontendEndpoints | 2025-10-01, 2025-11-01, 2026-04-01 | bicep resource has operations in TypeSpec (operation GET get dropped by resolveArmResources) but resolveArmResources does not return it as a resource |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.Network/frontDoors/rulesEngines | 2025-10-01, 2025-11-01, 2026-04-01 | bicep resource has operations in TypeSpec (operation GET get dropped by resolveArmResources) but resolveArmResources does not return it as a resource |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.Network/FrontDoorWebApplicationFirewallPolicies | 2025-10-01, 2025-11-01, 2026-04-01 | bicep resource has operations in TypeSpec (operation GET get dropped by resolveArmResources) but resolveArmResources does not return it as a resource |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.Network/NetworkExperimentProfiles | 2025-10-01, 2025-11-01, 2026-04-01 | bicep resource has operations in TypeSpec (operation GET get dropped by resolveArmResources) but resolveArmResources does not return it as a resource |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.Network/NetworkExperimentProfiles/Experiments | 2025-10-01, 2025-11-01, 2026-04-01 | bicep resource has operations in TypeSpec (operation GET get dropped by resolveArmResources) but resolveArmResources does not return it as a resource |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Network/frontDoors/frontendEndpoints/disableHttps | * | 1 operation(s) not returned by resolveArmResources: POST FrontendEndpoints.disableHttps |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Network/frontDoors/frontendEndpoints/enableHttps | * | 1 operation(s) not returned by resolveArmResources: POST FrontendEndpoints.enableHttps |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Network/frontDoors/purge | * | 1 operation(s) not returned by resolveArmResources: POST FrontDoors.purgeContent |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Network/frontDoors/validateCustomDomain | * | 1 operation(s) not returned by resolveArmResources: POST FrontDoors.validateCustomDomain |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Network/NetworkExperimentProfiles/Experiments/latencyScorecard | * | 1 operation(s) not returned by resolveArmResources: GET Experiments.getLatencyScorecards |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Network/NetworkExperimentProfiles/Experiments/timeseries | * | 1 operation(s) not returned by resolveArmResources: GET Experiments.getTimeseries |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Network/NetworkExperimentProfiles/preconfiguredEndpoints | * | 1 operation(s) not returned by resolveArmResources: GET Profiles.preconfiguredEndpointsList |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 14/17 bicep api-versions have no TypeSpec version (2021-06-01, 2022-05-01, 2024-02-01, 2025-03-01, …) |

## Recommendations

- **Operations exist but no ARM resource is resolved** — Model as a resource (`@armResourceOperations` interface over TrackedResource/ProxyResource/ExtensionResource with `ArmResourceRead`/`ArmResourceCreateOrReplace*`).
- **Interface operation not associated with any resource** — Use ArmResource* templates scoped to the right resource/parent (or `@armResourceOperations(Resource)`), so the path aligns with a resource instance path.
