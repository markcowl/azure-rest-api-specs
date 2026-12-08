# liftrqumulo_0

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟠 Resource gaps  
**Spec service:** `liftrqumulo`  
**Bicep sources (log.out):** `specification/liftrqumulo/resource-manager/Qumulo.Storage/QumuloStorage/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/liftrqumulo/resource-manager/Qumulo.Storage/QumuloStorage` | same-dir | 2024-06-19, 2025-10-01-preview, 2026-02-17-preview, 2026-04-16 | ok |

## Versions

- Bicep api-versions (7): 2022-06-27-preview, 2022-10-12, 2022-10-12-preview, 2024-06-19, 2025-10-01-preview, 2026-02-17-preview, 2026-04-16
- TypeSpec versions (4): 2024-06-19, 2025-10-01-preview, 2026-02-17-preview, 2026-04-16
- Compared: 2024-06-19, 2025-10-01-preview, 2026-02-17-preview, 2026-04-16

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 4 | 0 | 0 | 4 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Qumulo.Storage/fileSystems | 4 versions (2026-04-16…) | bicep resource has operations in TypeSpec (operation GET get dropped by resolveArmResources) but resolveArmResources does not return it as a resource |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 3/7 bicep api-versions have no TypeSpec version (2022-06-27-preview, 2022-10-12, 2022-10-12-preview) |

## Recommendations

- **Operations exist but no ARM resource is resolved** — Model as a resource (`@armResourceOperations` interface over TrackedResource/ProxyResource/ExtensionResource with `ArmResourceRead`/`ArmResourceCreateOrReplace*`).
