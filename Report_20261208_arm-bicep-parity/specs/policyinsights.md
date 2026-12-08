# policyinsights

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟠 Resource gaps  
**Spec service:** `policyinsights`  
**Bicep sources (log.out):** `specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi` | descendant | 2024-10-01 | ok |
| `specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyTrackedResourcesApi` | descendant | 2018-07-01-preview | ok |

## Versions

- Bicep api-versions (13): 2018-04-04, 2018-07-01-preview, 2019-07-01, 2019-10-01, 2020-07-01, 2020-07-01-preview, 2021-01-01, 2021-10-01, 2022-03-01, 2022-04-01, 2022-09-01, 2023-03-01, 2024-10-01
- TypeSpec versions (2): 2018-07-01-preview, 2024-10-01
- Compared: 2018-07-01-preview, 2024-10-01

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 4 | 3 | 3 | 1 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| blocker | [Resource absent from TypeSpec](../issues.md#resourcemissing-in-typespec) | Microsoft.PolicyInsights/remediations | 2018-07-01-preview | bicep resource has no corresponding TypeSpec resource or operation path |
| minor | [Resource function (list*) not attached](../issues.md#functionmissing) | Microsoft.PolicyInsights/policyStates | 2018-07-01-preview | bicep function summarize on Microsoft.PolicyInsights/policyStates has no POST action/list in TypeSpec resource operations |
| minor | [Resource function (list*) not attached](../issues.md#functionmissing) | Microsoft.PolicyInsights/remediations | 2018-07-01-preview | bicep function listDeployments on Microsoft.PolicyInsights/remediations has no POST action/list in TypeSpec resource operations |
| minor | [Resource function (list*) not attached](../issues.md#functionmissing) | Microsoft.PolicyInsights/remediations | 2018-07-01-preview | bicep function cancel on Microsoft.PolicyInsights/remediations has no POST action/list in TypeSpec resource operations |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 11/13 bicep api-versions have no TypeSpec version (2022-03-01, 2022-04-01, 2022-09-01, 2023-03-01, …) |

## Recommendations

- **Resource absent from TypeSpec** — Verify the swagger for that version; add the resource (often a separately-maintained swagger file pulled in by the readme tag).
- **Resource function (list*) not attached** — Model `listKeys`-style POSTs as `ArmResourceActionSync` on the resource interface.
