# datafactory

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟡 Older versions only in swagger  
**Spec service:** `datafactory`  
**Bicep sources (log.out):** `specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory` | same-dir | 2018-06-01 | ok |

## Versions

- Bicep api-versions (2): 2017-09-01-preview, 2018-06-01
- TypeSpec versions (1): 2018-06-01
- Compared: 2018-06-01

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 13 | 13 | 13 | 0 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| minor | [Resource function (list*) not attached](../issues.md#functionmissing) | Microsoft.DataFactory/factories/integrationRuntimes/nodes | 2018-06-01 | bicep function ipAddress on Microsoft.DataFactory/factories/integrationRuntimes/nodes has no POST action/list in TypeSpec resource operations |
| minor | [Resource function (list*) not attached](../issues.md#functionmissing) | Microsoft.DataFactory/factories/pipelineruns | 2018-06-01 | bicep function cancel on Microsoft.DataFactory/factories/pipelineruns has no POST action/list in TypeSpec resource operations |
| minor | [Resource function (list*) not attached](../issues.md#functionmissing) | Microsoft.DataFactory/factories/pipelineruns | 2018-06-01 | bicep function queryActivityruns on Microsoft.DataFactory/factories/pipelineruns has no POST action/list in TypeSpec resource operations |
| minor | [Resource function (list*) not attached](../issues.md#functionmissing) | Microsoft.DataFactory/factories/triggers/triggerRuns | 2018-06-01 | bicep function cancel on Microsoft.DataFactory/factories/triggers/triggerRuns has no POST action/list in TypeSpec resource operations |
| minor | [Resource function (list*) not attached](../issues.md#functionmissing) | Microsoft.DataFactory/factories/triggers/triggerRuns | 2018-06-01 | bicep function rerun on Microsoft.DataFactory/factories/triggers/triggerRuns has no POST action/list in TypeSpec resource operations |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 1/2 bicep api-versions have no TypeSpec version (2017-09-01-preview) |

## Recommendations

- **Resource function (list*) not attached** — Model `listKeys`-style POSTs as `ArmResourceActionSync` on the resource interface.
