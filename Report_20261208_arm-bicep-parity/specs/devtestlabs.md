# devtestlabs

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟡 Older versions only in swagger  
**Spec service:** `devtestlabs`  
**Bicep sources (log.out):** `specification/devtestlabs/resource-manager/Microsoft.DevTestLab/DevTestLabs/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/devtestlabs/resource-manager/Microsoft.DevTestLab/DevTestLabs` | same-dir | 2018-09-15 | ok |

## Versions

- Bicep api-versions (3): 2015-05-21-preview, 2016-05-15, 2018-09-15
- TypeSpec versions (1): 2018-09-15
- Compared: 2018-09-15

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 21 | 21 | 20 | 0 | 1 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| minor | [Resource function (list*) not attached](../issues.md#functionmissing) | Microsoft.DevTestLab/labs/policysets | 2018-09-15 | bicep function evaluatePolicies on Microsoft.DevTestLab/labs/policysets has no POST action/list in TypeSpec resource operations |
| minor | [Top-level envelope properties differ](../issues.md#modeltop-level-properties) | Microsoft.DevTestLab/labs/servicerunners | 2018-09-15 | extra in typespec: properties |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 2/3 bicep api-versions have no TypeSpec version (2015-05-21-preview, 2016-05-15) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.DevTestLab/labs/policysets | 2018-09-15 | typespec-only resource (Proxy; ops: none) |

## Recommendations

- **Resource function (list*) not attached** — Model `listKeys`-style POSTs as `ArmResourceActionSync` on the resource interface.
- **Top-level envelope properties differ** — Use the standard envelope property templates matching the swagger.
