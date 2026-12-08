# resources_5

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** ❌ No TypeSpec  
**Spec service:** `resources`  
**Bicep sources (log.out):** `specification/resources/resource-manager/Microsoft.Resources/changes/readme.md`

## Versions

- Bicep api-versions (5): 2022-03-01-preview, 2022-05-01, 2023-03-01-preview, 2023-07-01-preview, 2024-06-01-preview
- TypeSpec versions (0): none
- Compared: none

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 0 | 0 | 0 | 0 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| blocker | [No TypeSpec project](../issues.md#coverageno-typespec) |  | * | no ARM TypeSpec project correlates to specification/resources/resource-manager/Microsoft.Resources/changes/readme.md |

## Recommendations

- **No TypeSpec project** — Convert with tsp-client/`@autorest/openapi-to-typespec`, then fix conversion findings below before Bicep switches.
