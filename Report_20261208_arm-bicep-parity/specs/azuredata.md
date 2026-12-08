# azuredata

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** ❌ No TypeSpec  
**Spec service:** `azuredata`  
**Bicep sources (log.out):** `specification/azuredata/resource-manager/Microsoft.AzureData/AzureData/readme.md`

## Versions

- Bicep api-versions (2): 2017-03-01-preview, 2019-07-24-preview
- TypeSpec versions (0): none
- Compared: none

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 0 | 0 | 0 | 0 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| blocker | [No TypeSpec project](../issues.md#coverageno-typespec) |  | * | no ARM TypeSpec project correlates to specification/azuredata/resource-manager/Microsoft.AzureData/AzureData/readme.md |

## Recommendations

- **No TypeSpec project** — Convert with tsp-client/`@autorest/openapi-to-typespec`, then fix conversion findings below before Bicep switches.
