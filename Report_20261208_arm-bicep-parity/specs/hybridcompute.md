# hybridcompute

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟡 Older versions only in swagger  
**Spec service:** `hybridcompute`  
**Bicep sources (log.out):** `specification/hybridcompute/resource-manager/Microsoft.HybridCompute/HybridCompute/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/hybridcompute/resource-manager/Microsoft.HybridCompute/HybridCompute` | same-dir | 2025-09-16-preview, 2026-02-12-preview, 2026-06-04-preview, 2026-06-16-preview, 2026-07-15, 2026-09-01 | ok |

## Versions

- Bicep api-versions (38): 2019-03-18-preview, 2019-08-02-preview, 2019-12-12, 2020-07-30-preview, 2020-08-02, 2020-08-15-preview, 2021-01-28-preview, 2021-03-25-preview, 2021-04-22-preview, 2021-05-17-preview, 2021-05-20, 2021-06-10-preview, 2021-12-10-preview, 2022-03-10, 2022-05-10-preview, 2022-08-11-preview, 2022-11-10, 2022-12-27, 2022-12-27-preview, 2023-03-15-preview, 2023-06-20-preview, 2023-10-03-preview, 2024-03-31-preview, 2024-05-20-preview, 2024-07-10, 2024-07-31-preview, 2024-09-10-preview, 2024-11-10-preview, 2025-01-13, 2025-02-19-preview, 2025-06-01, 2025-08-21-preview, 2025-09-16-preview, 2026-02-12-preview, 2026-06-04-preview, 2026-06-16-preview, 2026-07-15, 2026-09-01
- TypeSpec versions (6): 2025-09-16-preview, 2026-02-12-preview, 2026-06-04-preview, 2026-06-16-preview, 2026-07-15, 2026-09-01
- Compared: 2025-09-16-preview, 2026-02-12-preview, 2026-06-04-preview, 2026-06-16-preview, 2026-07-15, 2026-09-01

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 73 | 73 | 67 | 0 | 18 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.HybridCompute/operations | * | 1 operation(s) not returned by resolveArmResources: GET Operations.list |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.HybridCompute/validateLicense | * | 1 operation(s) not returned by resolveArmResources: POST LicensesOperationGroup.validateLicense |
| minor | [`properties` bag differs](../issues.md#modelproperties-bag) | Microsoft.HybridCompute/locations/publishers/extensionTypes/versions | 6 versions (2026-09-01…) | missing: architecture, extensionsignatureuri, extensionuris, operatingsystem |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 32/38 bicep api-versions have no TypeSpec version (2025-01-13, 2025-02-19-preview, 2025-06-01, 2025-08-21-preview, …) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.HybridCompute/locations | 6 versions (2026-09-01…) | typespec-only resource (Proxy; ops: none) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.HybridCompute/locations/publishers | 6 versions (2026-09-01…) | typespec-only resource (Proxy; ops: none) |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.HybridCompute/locations/publishers/extensionTypes | 6 versions (2026-09-01…) | typespec-only resource (Proxy; ops: none) |

## Recommendations

- **Interface operation not associated with any resource** — Use ArmResource* templates scoped to the right resource/parent (or `@armResourceOperations(Resource)`), so the path aligns with a resource instance path.
- **`properties` bag differs** — Check @added/@removed versioning, `@visibility` and polymorphic bags.
