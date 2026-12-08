# containerservice_0

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟡 Older versions only in swagger  
**Spec service:** `containerservice`  
**Bicep sources (log.out):** `specification/containerservice/resource-manager/Microsoft.ContainerService/aimanager/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/containerservice/resource-manager/Microsoft.ContainerService/aimanager` | same-dir | 2026-09-02-preview | ok |

## Versions

- Bicep api-versions (4): 2026-04-02-preview, 2026-05-02-preview, 2026-08-02-preview, 2026-09-02-preview
- TypeSpec versions (1): 2026-09-02-preview
- Compared: 2026-09-02-preview

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 6 | 6 | 6 | 0 | 1 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 3/4 bicep api-versions have no TypeSpec version (2026-04-02-preview, 2026-05-02-preview, 2026-08-02-preview) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.ContainerService/locations | 2026-09-02-preview | typespec-only resource (Proxy; ops: none) |
