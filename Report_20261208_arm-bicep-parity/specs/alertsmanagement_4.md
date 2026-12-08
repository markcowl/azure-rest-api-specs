# alertsmanagement_4

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟡 Older versions only in swagger  
**Spec service:** `alertsmanagement`  
**Bicep sources (log.out):** `specification/alertsmanagement/resource-manager/Microsoft.AlertsManagement/PreviewAlertRule/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/alertsmanagement/resource-manager/Microsoft.AlertsManagement/PreviewAlertRule` | same-dir | 2025-07-01-preview | ok |

## Versions

- Bicep api-versions (2): 2025-05-01-preview, 2025-07-01-preview
- TypeSpec versions (1): 2025-07-01-preview
- Compared: 2025-07-01-preview

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 0 | 0 | 0 | 0 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| major | [Operation dropped by resolveArmResources](../issues.md#libraryoperation-dropped) | Microsoft.AlertsManagement/previewAlertRule | * | 1 operation(s) not returned by resolveArmResources: POST previewAlertRule |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 1/2 bicep api-versions have no TypeSpec version (2025-05-01-preview) |

## Recommendations

- **Operation dropped by resolveArmResources** — typespec-azure: return interface-less ARM operations in `providerOperations`. Spec workaround: move ops into an `interface` (also satisfies `arm-resource-interface-requires-decorator`, currently suppressed).
