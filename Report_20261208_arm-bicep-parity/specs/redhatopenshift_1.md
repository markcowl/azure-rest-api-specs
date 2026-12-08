# redhatopenshift_1

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟡 Older versions only in swagger  
**Spec service:** `redhatopenshift`  
**Bicep sources (log.out):** `specification/redhatopenshift/resource-manager/Microsoft.RedHatOpenShift/OpenShiftClusters/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/redhatopenshift/resource-manager/Microsoft.RedHatOpenShift/OpenShiftClusters` | same-dir | 2025-07-25 | ok |

## Versions

- Bicep api-versions (10): 2020-04-30, 2021-09-01-preview, 2022-04-01, 2022-09-04, 2023-04-01, 2023-07-01-preview, 2023-09-04, 2023-11-22, 2024-08-12-preview, 2025-07-25
- TypeSpec versions (1): 2025-07-25
- Compared: 2025-07-25

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 3 | 3 | 3 | 0 | 1 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 9/10 bicep api-versions have no TypeSpec version (2023-07-01-preview, 2023-09-04, 2023-11-22, 2024-08-12-preview, …) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.RedHatOpenShift/locations | 2025-07-25 | typespec-only resource (Proxy; ops: none) |
