# playwrighttesting

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟡 Older versions only in swagger  
**Spec service:** `playwrighttesting`  
**Bicep sources (log.out):** `specification/playwrighttesting/resource-manager/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/playwrighttesting/PlaywrightTesting.Management` | output-dir | 2024-12-01 | ok |

## Versions

- Bicep api-versions (4): 2023-10-01-preview, 2024-02-01-preview, 2024-08-01-preview, 2024-12-01
- TypeSpec versions (1): 2024-12-01
- Compared: 2024-12-01

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 3 | 3 | 3 | 0 | 1 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 3/4 bicep api-versions have no TypeSpec version (2023-10-01-preview, 2024-02-01-preview, 2024-08-01-preview) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.AzurePlaywrightService/locations | 2024-12-01 | typespec-only resource (Proxy; ops: none) |
