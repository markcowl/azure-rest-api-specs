# resources_9

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** ✅ Complete  
**Spec service:** `resources`  
**Bicep sources (log.out):** `specification/resources/resource-manager/Microsoft.Resources/deploymentStacks/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/resources/resource-manager/Microsoft.Resources/deploymentStacks` | same-dir | 2022-08-01-preview, 2024-03-01, 2025-07-01 | ok |

## Versions

- Bicep api-versions (3): 2022-08-01-preview, 2024-03-01, 2025-07-01
- TypeSpec versions (3): 2022-08-01-preview, 2024-03-01, 2025-07-01
- Compared: 2022-08-01-preview, 2024-03-01, 2025-07-01

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 4 | 4 | 0 | 0 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| minor | [Readable scopes differ](../issues.md#scopereadable-mismatch) | Microsoft.Resources/deploymentStacks | 2022-08-01-preview, 2024-03-01, 2025-07-01 | bicep readable=ManagementGroup\|Subscription\|ResourceGroup; typespec read ops derive All |
| minor | [Readable scopes differ](../issues.md#scopereadable-mismatch) | Microsoft.Resources/deploymentStacksWhatIfResults | 2025-07-01 | bicep readable=ManagementGroup\|Subscription\|ResourceGroup; typespec read ops derive All |
| minor | [Writable scopes differ](../issues.md#scopewritable-mismatch) | Microsoft.Resources/deploymentStacks | 2022-08-01-preview, 2024-03-01, 2025-07-01 | bicep writable=ManagementGroup\|Subscription\|ResourceGroup; typespec PUT ops derive All |
| minor | [Writable scopes differ](../issues.md#scopewritable-mismatch) | Microsoft.Resources/deploymentStacksWhatIfResults | 2025-07-01 | bicep writable=ManagementGroup\|Subscription\|ResourceGroup; typespec PUT ops derive All |

## Recommendations

- **Readable scopes differ** — Add missing scoped GET routes (e.g. MG/tenant variants) or check `Extension` vs fixed-scope modeling.
- **Writable scopes differ** — Add/remove scope-specific PUT routes; check that extension resources use `Extension.ScopeParameter`.
