# billingbenefits_0

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟡 Older versions only in swagger  
**Spec service:** `billingbenefits`  
**Bicep sources (log.out):** `specification/billingbenefits/resource-manager/Microsoft.BillingBenefits/BillingBenefits/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/billingbenefits/resource-manager/Microsoft.BillingBenefits/BillingBenefits` | same-dir | 2026-06-01 | ok |

## Versions

- Bicep api-versions (5): 2022-11-01, 2024-11-01-preview, 2025-05-01-preview, 2025-12-01-preview, 2026-06-01
- TypeSpec versions (1): 2026-06-01
- Compared: 2026-06-01

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 16 | 16 | 16 | 0 | 2 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 4/5 bicep api-versions have no TypeSpec version (2022-11-01, 2024-11-01-preview, 2025-05-01-preview, 2025-12-01-preview) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.Billing/billingAccounts | 2026-06-01 | typespec-only resource (Proxy; ops: none) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.Billing/billingAccounts/billingProfiles | 2026-06-01 | typespec-only resource (Proxy; ops: none) |
