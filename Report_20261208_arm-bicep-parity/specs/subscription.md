# subscription

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟡 Older versions only in swagger  
**Spec service:** `subscription`  
**Bicep sources (log.out):** `specification/subscription/resource-manager/Microsoft.Subscription/Subscription/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/subscription/resource-manager/Microsoft.Subscription/Subscription` | same-dir | 2025-11-01-preview | ok |

## Versions

- Bicep api-versions (10): 2017-11-01-preview, 2018-03-01-preview, 2018-11-01-preview, 2019-03-01-preview, 2019-10-01-preview, 2020-01-01, 2020-09-01, 2021-10-01, 2024-08-01-preview, 2025-11-01-preview
- TypeSpec versions (1): 2025-11-01-preview
- Compared: 2025-11-01-preview

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 3 | 3 | 3 | 0 | 1 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 9/10 bicep api-versions have no TypeSpec version (2020-01-01, 2020-09-01, 2021-10-01, 2024-08-01-preview, …) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.Billing/billingAccounts | 2025-11-01-preview | typespec-only resource (Proxy; ops: none) |
