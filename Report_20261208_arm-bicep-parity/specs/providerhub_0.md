# providerhub_0

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟡 Older versions only in swagger  
**Spec service:** `providerhub`  
**Bicep sources (log.out):** `specification/providerhub/resource-manager/Microsoft.ProviderHub/ProviderHub/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/providerhub/resource-manager/Microsoft.ProviderHub/ProviderHub` | same-dir | 2024-09-01, 2025-10-01, 2026-09-01-preview, 2026-10-01 | ok |

## Versions

- Bicep api-versions (6): 2020-11-20, 2024-09-01, 2025-10-01, 2026-02-01-preview, 2026-09-01-preview, 2026-10-01
- TypeSpec versions (4): 2024-09-01, 2025-10-01, 2026-09-01-preview, 2026-10-01
- Compared: 2024-09-01, 2025-10-01, 2026-09-01-preview, 2026-10-01

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 60 | 60 | 60 | 0 | 11 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| minor | [Resource function (list*) not attached](../issues.md#functionmissing) | Microsoft.ProviderHub/providerRegistrations/resourceActions | 4 versions (2026-10-01…) | bicep function deleteResources on Microsoft.ProviderHub/providerRegistrations/resourceActions has no POST action/list in TypeSpec resource operations |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 2/6 bicep api-versions have no TypeSpec version (2020-11-20, 2026-02-01-preview) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.ProviderHub/providerRegistrations/resourcetypeRegistrations/resourcetypeRegistrations | 2024-09-01, 2025-10-01, 2026-09-01-preview | typespec-only resource (Proxy; ops: none) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.ProviderHub/providerRegistrations/resourcetypeRegistrations/resourcetypeRegistrations/resourcetypeRegistrations | 4 versions (2026-10-01…) | typespec-only resource (Proxy; ops: none) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.ProviderHub/providerRegistrations/resourcetypeRegistrations/resourcetypeRegistrations/resourcetypeRegistrations/resourcetypeRegistrations | 4 versions (2026-10-01…) | typespec-only resource (Proxy; ops: none) |

## Recommendations

- **Resource function (list*) not attached** — Model `listKeys`-style POSTs as `ArmResourceActionSync` on the resource interface.
