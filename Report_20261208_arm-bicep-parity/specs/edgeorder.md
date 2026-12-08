# edgeorder

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟡 Older versions only in swagger  
**Spec service:** `edgeorder`  
**Bicep sources (log.out):** `specification/edgeorder/resource-manager/Microsoft.EdgeOrder/EdgeOrder/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/edgeorder/resource-manager/Microsoft.EdgeOrder/EdgeOrder` | same-dir | 2024-02-01 | ok |

## Versions

- Bicep api-versions (4): 2020-12-01-preview, 2021-12-01, 2022-05-01-preview, 2024-02-01
- TypeSpec versions (1): 2024-02-01
- Compared: 2024-02-01

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 3 | 3 | 3 | 0 | 1 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 3/4 bicep api-versions have no TypeSpec version (2020-12-01-preview, 2021-12-01, 2022-05-01-preview) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.EdgeOrder/locations | 2024-02-01 | typespec-only resource (Proxy; ops: none) |
