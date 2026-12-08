# azsadmin_3

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** ❌ No TypeSpec  
**Spec service:** `azsadmin`  
**Bicep sources (log.out):** `specification/azsadmin/resource-manager/compute/readme.md`

## Versions

- Bicep api-versions (8): 2015-12-01-preview, 2018-02-09, 2018-07-30-preview, 2020-11-01, 2021-01-01, 2021-03-30, 2021-04-01, 2021-09-01
- TypeSpec versions (0): none
- Compared: none

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 0 | 0 | 0 | 0 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| blocker | [No TypeSpec project](../issues.md#coverageno-typespec) |  | * | no ARM TypeSpec project correlates to specification/azsadmin/resource-manager/compute/readme.md |

## Recommendations

- **No TypeSpec project** — Convert with tsp-client/`@autorest/openapi-to-typespec`, then fix conversion findings below before Bicep switches.
