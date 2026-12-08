# serialconsole

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟡 Older versions only in swagger  
**Spec service:** `serialconsole`  
**Bicep sources (log.out):** `specification/serialconsole/resource-manager/Microsoft.SerialConsole/SerialConsole/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/serialconsole/resource-manager/Microsoft.SerialConsole/SerialConsole` | same-dir | 2024-07-01 | ok |

## Versions

- Bicep api-versions (3): 2018-05-01, 2023-01-01, 2024-07-01
- TypeSpec versions (1): 2024-07-01
- Compared: 2024-07-01

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 1 | 1 | 1 | 0 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| major | [Operation dropped by resolveArmResources](../issues.md#libraryoperation-dropped) | Microsoft.SerialConsole/consoleServices | * | 1 operation(s) not returned by resolveArmResources: GET getConsoleStatus |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 2/3 bicep api-versions have no TypeSpec version (2018-05-01, 2023-01-01) |

## Recommendations

- **Operation dropped by resolveArmResources** — typespec-azure: return interface-less ARM operations in `providerOperations`. Spec workaround: move ops into an `interface` (also satisfies `arm-resource-interface-requires-decorator`, currently suppressed).
