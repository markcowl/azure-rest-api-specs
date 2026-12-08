# eventhub

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟡 Older versions only in swagger  
**Spec service:** `eventhub`  
**Bicep sources (log.out):** `specification/eventhub/resource-manager/Microsoft.EventHub/Eventhub/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/eventhub/resource-manager/Microsoft.EventHub/Eventhub` | same-dir | 2025-05-01-preview, 2026-01-01, 2026-07-01-preview | ok |

## Versions

- Bicep api-versions (15): 2014-09-01, 2015-08-01, 2017-04-01, 2018-01-01-preview, 2021-01-01-preview, 2021-06-01-preview, 2021-11-01, 2022-01-01-preview, 2022-10-01-preview, 2023-01-01-preview, 2024-01-01, 2024-05-01-preview, 2025-05-01-preview, 2026-01-01, 2026-07-01-preview
- TypeSpec versions (3): 2025-05-01-preview, 2026-01-01, 2026-07-01-preview
- Compared: 2025-05-01-preview, 2026-01-01, 2026-07-01-preview

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 41 | 41 | 41 | 0 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.EventHub/namespaces/networkSecurityPerimeterConfigurations/reconcile | * | 1 operation(s) not returned by resolveArmResources: POST NetworkSecurityPerimeterConfigurations.createOrUpdate |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 12/15 bicep api-versions have no TypeSpec version (2022-10-01-preview, 2023-01-01-preview, 2024-01-01, 2024-05-01-preview, …) |

## Recommendations

- **Interface operation not associated with any resource** — Use ArmResource* templates scoped to the right resource/parent (or `@armResourceOperations(Resource)`), so the path aligns with a resource instance path.
