# cdn_0

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟡 Older versions only in swagger  
**Spec service:** `cdn`  
**Bicep sources (log.out):** `specification/cdn/resource-manager/Microsoft.Cdn/Cdn/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/cdn/resource-manager/Microsoft.Cdn/Cdn` | same-dir | 2025-06-01, 2025-09-01-preview, 2025-12-01, 2026-07-01, 2026-10-01 | ok |

## Versions

- Bicep api-versions (33): 2015-06-01, 2016-04-02, 2016-10-02, 2017-04-02, 2017-10-12, 2019-04-15, 2019-06-15, 2019-06-15-preview, 2019-12-31, 2020-04-15, 2020-09-01, 2021-06-01, 2022-05-01-preview, 2022-11-01-preview, 2023-05-01, 2023-07-01-preview, 2024-02-01, 2024-05-01-preview, 2024-06-01-preview, 2024-07-22-preview, 2024-09-01, 2025-01-01-preview, 2025-04-15, 2025-05-01-preview, 2025-06-01, 2025-07-01-preview, 2025-09-01-preview, 2025-12-01, 2026-04-01-preview, 2026-07-01, 2026-08-01-preview, 2026-09-01-preview, 2026-10-01
- TypeSpec versions (5): 2025-06-01, 2025-09-01-preview, 2025-12-01, 2026-07-01, 2026-10-01
- Compared: 2025-06-01, 2025-09-01-preview, 2025-12-01, 2026-07-01, 2026-10-01

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 80 | 80 | 80 | 0 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| major | [Operation dropped by resolveArmResources](../issues.md#libraryoperation-dropped) | Microsoft.Cdn/checkEndpointNameAvailability | * | 1 operation(s) not returned by resolveArmResources: POST checkEndpointNameAvailability |
| major | [Operation dropped by resolveArmResources](../issues.md#libraryoperation-dropped) | Microsoft.Cdn/checkNameAvailability | * | 2 operation(s) not returned by resolveArmResources: POST checkNameAvailability, POST checkNameAvailabilityWithSubscription |
| major | [Operation dropped by resolveArmResources](../issues.md#libraryoperation-dropped) | Microsoft.Cdn/validateProbe | * | 1 operation(s) not returned by resolveArmResources: POST validateProbe |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 28/33 bicep api-versions have no TypeSpec version (2025-07-01-preview, 2026-04-01-preview, 2026-08-01-preview, 2026-09-01-preview, …) |

## Recommendations

- **Operation dropped by resolveArmResources** — typespec-azure: return interface-less ARM operations in `providerOperations`. Spec workaround: move ops into an `interface` (also satisfies `arm-resource-interface-requires-decorator`, currently suppressed).
