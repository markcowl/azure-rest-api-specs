# containerinstance

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟠 Resource gaps  
**Spec service:** `containerinstance`  
**Bicep sources (log.out):** `specification/containerinstance/resource-manager/Microsoft.ContainerInstance/ContainerInstance/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/containerinstance/resource-manager/Microsoft.ContainerInstance/ContainerInstance` | same-dir | 2025-09-01, 2026-06-01-preview, 2026-07-01, 2026-08-01-preview, 2026-09-01-preview | ok |

## Versions

- Bicep api-versions (27): 2017-08-01-preview, 2017-10-01-preview, 2017-12-01-preview, 2018-02-01-preview, 2018-04-01, 2018-06-01, 2018-09-01, 2018-10-01, 2019-12-01, 2020-11-01, 2021-03-01, 2021-07-01, 2021-09-01, 2021-10-01, 2022-09-01, 2022-10-01-preview, 2023-02-01-preview, 2023-05-01, 2024-05-01-preview, 2024-09-01-preview, 2024-10-01-preview, 2024-11-01-preview, 2025-09-01, 2026-06-01-preview, 2026-07-01, 2026-08-01-preview, 2026-09-01-preview
- TypeSpec versions (5): 2025-09-01, 2026-06-01-preview, 2026-07-01, 2026-08-01-preview, 2026-09-01-preview
- Compared: 2025-09-01, 2026-06-01-preview, 2026-07-01, 2026-08-01-preview, 2026-09-01-preview

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 25 | 20 | 20 | 5 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.ContainerInstance/containerGroups | 5 versions (2026-09-01-preview…) | bicep resource has operations in TypeSpec (provider operation GET list) but resolveArmResources does not return it as a resource |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.ContainerInstance/containerGroups/containers/attach | * | 1 operation(s) not returned by resolveArmResources: POST ContainerGroups.attach |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.ContainerInstance/containerGroups/containers/exec | * | 1 operation(s) not returned by resolveArmResources: POST ContainerGroups.executeCommand |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.ContainerInstance/containerGroups/containers/logs | * | 1 operation(s) not returned by resolveArmResources: GET ContainerGroups.listLogs |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.ContainerInstance/containerGroups/outboundNetworkDependenciesEndpoints | * | 1 operation(s) not returned by resolveArmResources: GET ContainerGroups.getOutboundNetworkDependenciesEndpoints |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.ContainerInstance/containerGroups/restart | * | 1 operation(s) not returned by resolveArmResources: POST ContainerGroups.restart |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.ContainerInstance/containerGroups/start | * | 1 operation(s) not returned by resolveArmResources: POST ContainerGroups.start |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.ContainerInstance/containerGroups/stop | * | 1 operation(s) not returned by resolveArmResources: POST ContainerGroups.stop |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 22/27 bicep api-versions have no TypeSpec version (2024-05-01-preview, 2024-09-01-preview, 2024-10-01-preview, 2024-11-01-preview, …) |

## Recommendations

- **Operations exist but no ARM resource is resolved** — Model as a resource (`@armResourceOperations` interface over TrackedResource/ProxyResource/ExtensionResource with `ArmResourceRead`/`ArmResourceCreateOrReplace*`).
- **Interface operation not associated with any resource** — Use ArmResource* templates scoped to the right resource/parent (or `@armResourceOperations(Resource)`), so the path aligns with a resource instance path.
