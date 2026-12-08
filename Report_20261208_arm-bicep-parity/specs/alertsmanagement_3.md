# alertsmanagement_3

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** ❌ No TypeSpec  
**Spec service:** `alertsmanagement`  
**Bicep sources (log.out):** `specification/alertsmanagement/resource-manager/Microsoft.AlertsManagement/Legacy/readme.md`

## Versions

- Bicep api-versions (6): 2019-03-01, 2019-05-05-preview, 2019-06-01, 2021-01-01-preview, 2021-04-01, 2025-03-01-preview
- TypeSpec versions (0): none
- Compared: none

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 0 | 0 | 0 | 0 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| blocker | [No TypeSpec project](../issues.md#coverageno-typespec) |  | * | no ARM TypeSpec project correlates to specification/alertsmanagement/resource-manager/Microsoft.AlertsManagement/Legacy/readme.md |

## Recommendations

- **No TypeSpec project** — Convert with tsp-client/`@autorest/openapi-to-typespec`, then fix conversion findings below before Bicep switches.
