# elasticsan

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟡 Older versions only in swagger  
**Spec service:** `elasticsan`  
**Bicep sources (log.out):** `specification/elasticsan/resource-manager/Microsoft.ElasticSan/ElasticSan/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/elasticsan/resource-manager/Microsoft.ElasticSan/ElasticSan` | same-dir | 2025-09-01, 2026-05-01-preview | ok |

## Versions

- Bicep api-versions (9): 2021-11-20-preview, 2022-12-01-preview, 2023-01-01, 2024-05-01, 2024-06-01-preview, 2024-07-01-preview, 2025-09-01, 2026-04-01-preview, 2026-05-01-preview
- TypeSpec versions (2): 2025-09-01, 2026-05-01-preview
- Compared: 2025-09-01, 2026-05-01-preview

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 10 | 10 | 10 | 0 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| major | [Operation dropped by resolveArmResources](../issues.md#libraryoperation-dropped) | Microsoft.ElasticSan/elasticSans/volumegroups/volumes/restore | * | 1 operation(s) not returned by resolveArmResources: POST restoreVolume |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 7/9 bicep api-versions have no TypeSpec version (2024-05-01, 2024-06-01-preview, 2024-07-01-preview, 2026-04-01-preview, …) |

## Recommendations

- **Operation dropped by resolveArmResources** — typespec-azure: return interface-less ARM operations in `providerOperations`. Spec workaround: move ops into an `interface` (also satisfies `arm-resource-interface-requires-decorator`, currently suppressed).
