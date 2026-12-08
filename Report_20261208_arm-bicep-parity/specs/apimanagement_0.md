# apimanagement_0

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟠 Resource gaps  
**Spec service:** `apimanagement`  
**Bicep sources (log.out):** `specification/apimanagement/resource-manager/Microsoft.ApiManagement/AIGateway/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/apimanagement/resource-manager/Microsoft.ApiManagement/AIGateway` | same-dir | 2026-09-01-preview, 2026-11-01 | ok |

## Versions

- Bicep api-versions (2): 2026-09-01-preview, 2026-11-01
- TypeSpec versions (2): 2026-09-01-preview, 2026-11-01
- Compared: 2026-09-01-preview, 2026-11-01

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 11 | 10 | 10 | 1 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.ApiManagement/aigateways/privateLinkResources | 2026-11-01 | bicep resource has operations in TypeSpec (provider operation GET get) but resolveArmResources does not return it as a resource |

## Recommendations

- **Operations exist but no ARM resource is resolved** — Model as a resource (`@armResourceOperations` interface over TrackedResource/ProxyResource/ExtensionResource with `ArmResourceRead`/`ArmResourceCreateOrReplace*`).
