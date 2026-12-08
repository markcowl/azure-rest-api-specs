# workloads_4

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** ❌ No TypeSpec  
**Spec service:** `workloads`  
**Bicep sources (log.out):** `specification/workloads/resource-manager/Microsoft.Workloads/Workloads/readme.md`

## Versions

- Bicep api-versions (3): 2021-12-01-preview, 2022-11-01-preview, 2023-04-01
- TypeSpec versions (0): none
- Compared: none

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 0 | 0 | 0 | 0 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| blocker | [No TypeSpec project](../issues.md#coverageno-typespec) |  | * | no ARM TypeSpec project correlates to specification/workloads/resource-manager/Microsoft.Workloads/Workloads/readme.md |

## Recommendations

- **No TypeSpec project** — Convert with tsp-client/`@autorest/openapi-to-typespec`, then fix conversion findings below before Bicep switches.
