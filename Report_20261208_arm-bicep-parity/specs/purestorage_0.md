# purestorage_0

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟠 Resource gaps  
**Spec service:** `purestorage`  
**Bicep sources (log.out):** `specification/purestorage/resource-manager/PureStorage.Block/PureStorageBlock/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/purestorage/resource-manager/PureStorage.Block/PureStorageBlock` | same-dir | 2024-10-01-preview, 2024-11-01-preview, 2024-11-01, 2026-01-01-preview, 2026-03-01-preview, 2026-05-01-preview, 2026-10-01 | ok |

## Versions

- Bicep api-versions (7): 2024-10-01-preview, 2024-11-01, 2024-11-01-preview, 2026-01-01-preview, 2026-03-01-preview, 2026-05-01-preview, 2026-10-01
- TypeSpec versions (7): 2024-10-01-preview, 2024-11-01, 2024-11-01-preview, 2026-01-01-preview, 2026-03-01-preview, 2026-05-01-preview, 2026-10-01
- Compared: 2024-10-01-preview, 2024-11-01, 2024-11-01-preview, 2026-01-01-preview, 2026-03-01-preview, 2026-05-01-preview, 2026-10-01

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 54 | 47 | 47 | 7 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | PureStorage.Block/reservations | 7 versions (2026-10-01…) | bicep resource has operations in TypeSpec (operation GET get dropped by resolveArmResources) but resolveArmResources does not return it as a resource |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | PureStorage.Block/reservations/getBillingReport | * | 1 operation(s) not returned by resolveArmResources: POST Reservations.getBillingReport |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | PureStorage.Block/reservations/getBillingStatus | * | 1 operation(s) not returned by resolveArmResources: POST Reservations.getBillingStatus |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | PureStorage.Block/reservations/getResourceLimits | * | 1 operation(s) not returned by resolveArmResources: POST Reservations.getResourceLimits |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | PureStorage.Block/reservations/latestLinkedSaaS | * | 1 operation(s) not returned by resolveArmResources: POST Reservations.latestLinkedSaaS |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | PureStorage.Block/reservations/linkSaaS | * | 1 operation(s) not returned by resolveArmResources: POST Reservations.linkSaaS |

## Recommendations

- **Operations exist but no ARM resource is resolved** — Model as a resource (`@armResourceOperations` interface over TrackedResource/ProxyResource/ExtensionResource with `ArmResourceRead`/`ArmResourceCreateOrReplace*`).
- **Interface operation not associated with any resource** — Use ArmResource* templates scoped to the right resource/parent (or `@armResourceOperations(Resource)`), so the path aligns with a resource instance path.
