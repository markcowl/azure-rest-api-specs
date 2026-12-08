# digitaltwins

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** ❌ No TypeSpec  
**Spec service:** `digitaltwins`  
**Bicep sources (log.out):** `specification/digitaltwins/resource-manager/Microsoft.DigitalTwins/DigitalTwins/readme.md`

## Versions

- Bicep api-versions (7): 2020-03-01-preview, 2020-10-31, 2020-12-01, 2021-06-30-preview, 2022-05-31, 2022-10-31, 2023-01-31
- TypeSpec versions (0): none
- Compared: none

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 0 | 0 | 0 | 0 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| blocker | [No TypeSpec project](../issues.md#coverageno-typespec) |  | * | no ARM TypeSpec project correlates to specification/digitaltwins/resource-manager/Microsoft.DigitalTwins/DigitalTwins/readme.md |

## Recommendations

- **No TypeSpec project** — Convert with tsp-client/`@autorest/openapi-to-typespec`, then fix conversion findings below before Bicep switches.
