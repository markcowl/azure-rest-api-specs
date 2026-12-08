# databoxedge

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟡 Older versions only in swagger  
**Spec service:** `databoxedge`  
**Bicep sources (log.out):** `specification/databoxedge/resource-manager/Microsoft.DataBoxEdge/DataBoxEdge/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/databoxedge/resource-manager/Microsoft.DataBoxEdge/DataBoxEdge` | same-dir | 2023-12-01 | ok |

## Versions

- Bicep api-versions (17): 2019-03-01, 2019-07-01, 2019-08-01, 2020-05-01-preview, 2020-09-01, 2020-09-01-preview, 2020-12-01, 2021-02-01, 2021-02-01-preview, 2021-06-01, 2021-06-01-preview, 2022-03-01, 2022-04-01-preview, 2022-12-01-preview, 2023-01-01-preview, 2023-07-01, 2023-12-01
- TypeSpec versions (1): 2023-12-01
- Compared: 2023-12-01

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 20 | 20 | 20 | 0 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| minor | [Resource function (list*) not attached](../issues.md#functionmissing) | Microsoft.DataBoxEdge/dataBoxEdgeDevices/securitySettings | 2023-12-01 | bicep function update on Microsoft.DataBoxEdge/dataBoxEdgeDevices/securitySettings has no POST action/list in TypeSpec resource operations |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 16/17 bicep api-versions have no TypeSpec version (2022-04-01-preview, 2022-12-01-preview, 2023-01-01-preview, 2023-07-01, …) |

## Recommendations

- **Resource function (list*) not attached** — Model `listKeys`-style POSTs as `ArmResourceActionSync` on the resource interface.
