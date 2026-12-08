# purestorage_1

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** ✅ Complete  
**Spec service:** `purestorage`  
**Bicep sources (log.out):** `specification/purestorage/resource-manager/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/purestorage/resource-manager/PureStorage.Block/PureStorageBlock` | descendant | 2024-10-01-preview, 2024-11-01-preview, 2024-11-01, 2026-01-01-preview, 2026-03-01-preview, 2026-05-01-preview, 2026-10-01 | ok |

## Versions

- Bicep api-versions (0): none
- TypeSpec versions (7): 2024-10-01-preview, 2024-11-01, 2024-11-01-preview, 2026-01-01-preview, 2026-03-01-preview, 2026-05-01-preview, 2026-10-01
- Compared: none

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 0 | 0 | 0 | 0 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | PureStorage.Block/reservations | * | 6 operation(s) not returned by resolveArmResources: GET Reservations.get, PUT Reservations.create, PATCH Reservations.update, DELETE Reservations.delete, … |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | PureStorage.Block/reservations/getBillingReport | * | 1 operation(s) not returned by resolveArmResources: POST Reservations.getBillingReport |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | PureStorage.Block/reservations/getBillingStatus | * | 1 operation(s) not returned by resolveArmResources: POST Reservations.getBillingStatus |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | PureStorage.Block/reservations/getResourceLimits | * | 1 operation(s) not returned by resolveArmResources: POST Reservations.getResourceLimits |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | PureStorage.Block/reservations/latestLinkedSaaS | * | 1 operation(s) not returned by resolveArmResources: POST Reservations.latestLinkedSaaS |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | PureStorage.Block/reservations/linkSaaS | * | 1 operation(s) not returned by resolveArmResources: POST Reservations.linkSaaS |

## Recommendations

- **Interface operation not associated with any resource** — Use ArmResource* templates scoped to the right resource/parent (or `@armResourceOperations(Resource)`), so the path aligns with a resource instance path.
