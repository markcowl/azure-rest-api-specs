# consumption

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟡 Older versions only in swagger  
**Spec service:** `consumption`  
**Bicep sources (log.out):** `specification/consumption/resource-manager/Microsoft.Consumption/Consumption/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/consumption/resource-manager/Microsoft.Consumption/Consumption` | same-dir | 2024-08-01, 2026-06-01 | ok |

## Versions

- Bicep api-versions (23): 2017-12-30-preview, 2018-01-31, 2018-03-31, 2018-05-31, 2018-06-30, 2018-08-31, 2018-10-01, 2018-11-01-preview, 2019-01-01, 2019-04-01-preview, 2019-05-01, 2019-05-01-preview, 2019-06-01, 2019-10-01, 2019-11-01, 2021-05-01, 2021-10-01, 2022-09-01, 2023-03-01, 2023-05-01, 2023-11-01, 2024-08-01, 2026-06-01
- TypeSpec versions (2): 2024-08-01, 2026-06-01
- Compared: 2024-08-01, 2026-06-01

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 6 | 6 | 6 | 0 | 6 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 21/23 bicep api-versions have no TypeSpec version (2022-09-01, 2023-03-01, 2023-05-01, 2023-11-01, …) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.Billing/billingAccounts | 2024-08-01, 2026-06-01 | typespec-only resource (Proxy; ops: none) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.Billing/billingAccounts/billingProfiles | 2024-08-01, 2026-06-01 | typespec-only resource (Proxy; ops: none) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.Billing/billingPeriods | 2024-08-01, 2026-06-01 | typespec-only resource (Proxy; ops: none) |
