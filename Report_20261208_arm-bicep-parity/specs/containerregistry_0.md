# containerregistry_0

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟡 Older versions only in swagger  
**Spec service:** `containerregistry`  
**Bicep sources (log.out):** `specification/containerregistry/resource-manager/Microsoft.ContainerRegistry/Registry/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/containerregistry/resource-manager/Microsoft.ContainerRegistry/Registry` | same-dir | 2025-11-01, 2026-11-01, 2026-10-15-preview | ok |

## Versions

- Bicep api-versions (28): 2017-03-01, 2017-10-01, 2019-05-01, 2019-05-01-preview, 2019-12-01-preview, 2020-11-01-preview, 2021-06-01-preview, 2021-08-01-preview, 2021-09-01, 2021-12-01-preview, 2022-02-01-preview, 2022-12-01, 2023-01-01-preview, 2023-06-01-preview, 2023-07-01, 2023-08-01-preview, 2023-11-01-preview, 2024-11-01-preview, 2025-03-01-preview, 2025-04-01, 2025-05-01-preview, 2025-06-01-preview, 2025-11-01, 2026-01-01-preview, 2026-03-01-preview, 2026-09-01-preview, 2026-10-15-preview, 2026-11-01
- TypeSpec versions (3): 2025-11-01, 2026-10-15-preview, 2026-11-01
- Compared: 2025-11-01, 2026-10-15-preview, 2026-11-01

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 35 | 35 | 35 | 0 | 1 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 25/28 bicep api-versions have no TypeSpec version (2025-06-01-preview, 2026-01-01-preview, 2026-03-01-preview, 2026-09-01-preview, …) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.ContainerRegistry/registries/packages | 2026-10-15-preview | typespec-only resource (Proxy; ops: none) |
