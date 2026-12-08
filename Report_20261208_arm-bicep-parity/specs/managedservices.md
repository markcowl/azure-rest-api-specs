# managedservices

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** ❌ No TypeSpec  
**Spec service:** `managedservices`  
**Bicep sources (log.out):** `specification/managedservices/resource-manager/Microsoft.ManagedServices/ManagedServices/readme.md`

## Versions

- Bicep api-versions (7): 2018-06-01-preview, 2019-04-01-preview, 2019-06-01, 2019-09-01, 2020-02-01-preview, 2022-01-01-preview, 2022-10-01
- TypeSpec versions (0): none
- Compared: none

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 0 | 0 | 0 | 0 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| blocker | [No TypeSpec project](../issues.md#coverageno-typespec) |  | * | no ARM TypeSpec project correlates to specification/managedservices/resource-manager/Microsoft.ManagedServices/ManagedServices/readme.md |

## Recommendations

- **No TypeSpec project** — Convert with tsp-client/`@autorest/openapi-to-typespec`, then fix conversion findings below before Bicep switches.
