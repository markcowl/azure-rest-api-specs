# resources_15

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** ❌ No TypeSpec  
**Spec service:** `resources`  
**Bicep sources (log.out):** `specification/resources/resource-manager/Microsoft.Resources/templateSpecs/readme.md`

## Versions

- Bicep api-versions (4): 2019-06-01-preview, 2021-03-01-preview, 2021-05-01, 2022-02-01
- TypeSpec versions (0): none
- Compared: none

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 0 | 0 | 0 | 0 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| blocker | [No TypeSpec project](../issues.md#coverageno-typespec) |  | * | no ARM TypeSpec project correlates to specification/resources/resource-manager/Microsoft.Resources/templateSpecs/readme.md |

## Recommendations

- **No TypeSpec project** — Convert with tsp-client/`@autorest/openapi-to-typespec`, then fix conversion findings below before Bicep switches.
