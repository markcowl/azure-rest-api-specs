# confidentialledger_1

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** ✅ Complete  
**Spec service:** `confidentialledger`  
**Bicep sources (log.out):** `specification/confidentialledger/resource-manager/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/confidentialledger/resource-manager/Microsoft.ConfidentialLedger/ConfidentialLedger` | descendant | 2025-06-10-preview, 2026-02-23, 2026-05-22-preview | ok |

## Versions

- Bicep api-versions (0): none
- TypeSpec versions (3): 2025-06-10-preview, 2026-02-23, 2026-05-22-preview
- Compared: none

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 0 | 0 | 0 | 0 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| major | [Operation dropped by resolveArmResources](../issues.md#libraryoperation-dropped) | Microsoft.ConfidentialLedger/checkNameAvailability | * | 1 operation(s) not returned by resolveArmResources: POST checkNameAvailability |

## Recommendations

- **Operation dropped by resolveArmResources** — typespec-azure: return interface-less ARM operations in `providerOperations`. Spec workaround: move ops into an `interface` (also satisfies `arm-resource-interface-requires-decorator`, currently suppressed).
