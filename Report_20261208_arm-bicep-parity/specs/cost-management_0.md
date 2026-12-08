# cost-management_0

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟡 Older versions only in swagger  
**Spec service:** `cost-management`  
**Bicep sources (log.out):** `specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement` | same-dir | 2025-03-01, 2026-06-01 | ok |

## Versions

- Bicep api-versions (32): 2018-05-31, 2018-08-01-preview, 2018-12-01-preview, 2019-01-01, 2019-03-01-preview, 2019-04-01-preview, 2019-09-01, 2019-10-01, 2019-11-01, 2020-03-01-preview, 2020-06-01, 2020-12-01-preview, 2021-01-01, 2021-10-01, 2022-02-01-preview, 2022-04-01-preview, 2022-05-01, 2022-06-01-preview, 2022-08-01-preview, 2022-10-01, 2022-10-01-preview, 2022-10-05-preview, 2023-03-01, 2023-04-01-preview, 2023-07-01-preview, 2023-08-01, 2023-09-01, 2023-11-01, 2024-08-01, 2024-10-01-preview, 2025-03-01, 2026-06-01
- TypeSpec versions (2): 2025-03-01, 2026-06-01
- Compared: 2025-03-01, 2026-06-01

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 19 | 19 | 19 | 0 | 3 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 30/32 bicep api-versions have no TypeSpec version (2023-09-01, 2023-11-01, 2024-08-01, 2024-10-01-preview, …) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | microsoft.Billing/billingAccounts | 2025-03-01, 2026-06-01 | typespec-only resource (Proxy; ops: none) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.Billing/billingAccounts/billingProfiles | 2026-06-01 | typespec-only resource (Proxy; ops: none) |
