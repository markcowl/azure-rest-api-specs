# keyvault

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟠 Resource gaps  
**Spec service:** `keyvault`  
**Bicep sources (log.out):** `specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault` | same-dir | 2025-05-01, 2026-02-01, 2026-05-15, 2026-10-01-preview | ok |

## Versions

- Bicep api-versions (23): 2015-06-01, 2016-10-01, 2018-02-14, 2018-02-14-preview, 2019-09-01, 2020-04-01-preview, 2021-04-01-preview, 2021-06-01-preview, 2021-10-01, 2021-11-01-preview, 2022-02-01-preview, 2022-07-01, 2022-11-01, 2023-02-01, 2023-07-01, 2024-04-01-preview, 2024-11-01, 2024-12-01-preview, 2025-05-01, 2026-02-01, 2026-05-15, 2026-06-01-preview, 2026-10-01-preview
- TypeSpec versions (4): 2025-05-01, 2026-02-01, 2026-05-15, 2026-10-01-preview
- Compared: 2025-05-01, 2026-02-01, 2026-05-15, 2026-10-01-preview

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 49 | 45 | 45 | 4 | 4 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.KeyVault/vaults/accessPolicies | 4 versions (2026-10-01-preview…) | bicep resource has operations in TypeSpec (action PUT updateAccessPolicy on Microsoft.KeyVault/vaults) but resolveArmResources does not return it as a resource |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 19/23 bicep api-versions have no TypeSpec version (2024-04-01-preview, 2024-11-01, 2024-12-01-preview, 2026-06-01-preview, …) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.KeyVault/locations | 4 versions (2026-10-01-preview…) | typespec-only resource (Proxy; ops: none) |

## Recommendations

- **Operations exist but no ARM resource is resolved** — Model as a resource (`@armResourceOperations` interface over TrackedResource/ProxyResource/ExtensionResource with `ArmResourceRead`/`ArmResourceCreateOrReplace*`).
