# resources_7

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟡 Older versions only in swagger  
**Spec service:** `resources`  
**Bicep sources (log.out):** `specification/resources/resource-manager/Microsoft.Resources/deployments/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/resources/resource-manager/Microsoft.Resources/deployments` | same-dir | 2025-04-01, 2026-06-01 | ok |

## Versions

- Bicep api-versions (26): 2015-11-01, 2016-02-01, 2016-07-01, 2016-09-01, 2017-05-10, 2018-02-01, 2018-05-01, 2019-03-01, 2019-05-01, 2019-05-10, 2019-07-01, 2019-08-01, 2019-10-01, 2020-06-01, 2020-08-01, 2020-10-01, 2021-01-01, 2021-04-01, 2022-09-01, 2023-07-01, 2024-03-01, 2024-07-01, 2024-11-01, 2025-03-01, 2025-04-01, 2026-06-01
- TypeSpec versions (2): 2025-04-01, 2026-06-01
- Compared: 2025-04-01, 2026-06-01

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 2 | 2 | 0 | 0 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Resources/deployments | * | 1 operation(s) not returned by resolveArmResources: HEAD DeploymentExtendedOperationGroup.checkExistence |
| minor | [Top-level envelope properties differ](../issues.md#modeltop-level-properties) | Microsoft.Resources/deployments | 2025-04-01, 2026-06-01 | missing in typespec: identity |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 24/26 bicep api-versions have no TypeSpec version (2024-03-01, 2024-07-01, 2024-11-01, 2025-03-01, …) |

## Recommendations

- **Interface operation not associated with any resource** — Use ArmResource* templates scoped to the right resource/parent (or `@armResourceOperations(Resource)`), so the path aligns with a resource instance path.
- **Top-level envelope properties differ** — Use the standard envelope property templates matching the swagger.
