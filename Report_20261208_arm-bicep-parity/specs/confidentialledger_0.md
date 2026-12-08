# confidentialledger_0

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟡 Older versions only in swagger  
**Spec service:** `confidentialledger`  
**Bicep sources (log.out):** `specification/confidentialledger/resource-manager/Microsoft.ConfidentialLedger/ConfidentialLedger/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/confidentialledger/resource-manager/Microsoft.ConfidentialLedger/ConfidentialLedger` | same-dir | 2025-06-10-preview, 2026-02-23, 2026-05-22-preview | ok |

## Versions

- Bicep api-versions (11): 2020-12-01-preview, 2021-05-13-preview, 2022-05-13, 2022-09-08-preview, 2023-01-26-preview, 2023-06-28-preview, 2024-07-09-preview, 2024-09-19-preview, 2025-06-10-preview, 2026-02-23, 2026-05-22-preview
- TypeSpec versions (3): 2025-06-10-preview, 2026-02-23, 2026-05-22-preview
- Compared: 2025-06-10-preview, 2026-02-23, 2026-05-22-preview

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 4 | 4 | 4 | 0 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| major | [Operation dropped by resolveArmResources](../issues.md#libraryoperation-dropped) | Microsoft.ConfidentialLedger/checkNameAvailability | * | 1 operation(s) not returned by resolveArmResources: POST checkNameAvailability |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 8/11 bicep api-versions have no TypeSpec version (2023-01-26-preview, 2023-06-28-preview, 2024-07-09-preview, 2024-09-19-preview, …) |

## Recommendations

- **Operation dropped by resolveArmResources** — typespec-azure: return interface-less ARM operations in `providerOperations`. Spec workaround: move ops into an `interface` (also satisfies `arm-resource-interface-requires-decorator`, currently suppressed).
