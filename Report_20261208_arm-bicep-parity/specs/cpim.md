# cpim

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** ❌ No TypeSpec  
**Spec service:** `cpim`  
**Bicep sources (log.out):** `specification/cpim/resource-manager/Microsoft.AzureActiveDirectory/ExternalIdentities/readme.md`

## Versions

- Bicep api-versions (5): 2019-01-01-preview, 2020-05-01-preview, 2021-04-01, 2023-01-18-preview, 2023-05-17-preview
- TypeSpec versions (0): none
- Compared: none

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 0 | 0 | 0 | 0 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| blocker | [No TypeSpec project](../issues.md#coverageno-typespec) |  | * | no ARM TypeSpec project correlates to specification/cpim/resource-manager/Microsoft.AzureActiveDirectory/ExternalIdentities/readme.md |

## Recommendations

- **No TypeSpec project** — Convert with tsp-client/`@autorest/openapi-to-typespec`, then fix conversion findings below before Bicep switches.
