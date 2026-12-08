# dell_0

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟠 Resource gaps  
**Spec service:** `dell`  
**Bicep sources (log.out):** `specification/dell/resource-manager/Dell.Storage/DellStorage/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/dell/resource-manager/Dell.Storage/DellStorage` | same-dir | 2025-03-21-preview, 2025-03-21 | ok |

## Versions

- Bicep api-versions (2): 2025-03-21, 2025-03-21-preview
- TypeSpec versions (2): 2025-03-21, 2025-03-21-preview
- Compared: 2025-03-21, 2025-03-21-preview

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 2 | 0 | 0 | 2 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Dell.Storage/filesystems | 2025-03-21, 2025-03-21-preview | bicep resource has operations in TypeSpec (operation GET get dropped by resolveArmResources) but resolveArmResources does not return it as a resource |

## Recommendations

- **Operations exist but no ARM resource is resolved** — Model as a resource (`@armResourceOperations` interface over TrackedResource/ProxyResource/ExtensionResource with `ArmResourceRead`/`ArmResourceCreateOrReplace*`).
