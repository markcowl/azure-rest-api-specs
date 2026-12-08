# containerregistry_1

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟡 Older versions only in swagger  
**Spec service:** `containerregistry`  
**Bicep sources (log.out):** `specification/containerregistry/resource-manager/Microsoft.ContainerRegistry/RegistryTasks/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/containerregistry/resource-manager/Microsoft.ContainerRegistry/RegistryTasks` | same-dir | 2025-03-01-preview | ok |

## Versions

- Bicep api-versions (4): 2018-09-01, 2019-04-01, 2019-06-01-preview, 2025-03-01-preview
- TypeSpec versions (1): 2025-03-01-preview
- Compared: 2025-03-01-preview

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 4 | 4 | 4 | 0 | 1 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 3/4 bicep api-versions have no TypeSpec version (2018-09-01, 2019-04-01, 2019-06-01-preview) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.ContainerRegistry/registries | 2025-03-01-preview | typespec-only resource (Proxy; ops: none) |
