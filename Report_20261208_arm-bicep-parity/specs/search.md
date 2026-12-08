# search

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟡 Older versions only in swagger  
**Spec service:** `search`  
**Bicep sources (log.out):** `specification/search/resource-manager/Microsoft.Search/Search/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/search/resource-manager/Microsoft.Search/Search` | same-dir | 2025-05-01, 2026-03-01-preview, 2026-09-01-preview, 2026-11-01 | ok |

## Versions

- Bicep api-versions (16): 2015-02-28, 2015-08-19, 2019-10-01-preview, 2020-03-13, 2020-08-01, 2020-08-01-preview, 2021-04-01-preview, 2022-09-01, 2023-11-01, 2024-03-01-preview, 2024-06-01-preview, 2025-02-01-preview, 2025-05-01, 2026-03-01-preview, 2026-09-01-preview, 2026-11-01
- TypeSpec versions (4): 2025-05-01, 2026-03-01-preview, 2026-09-01-preview, 2026-11-01
- Compared: 2025-05-01, 2026-03-01-preview, 2026-09-01-preview, 2026-11-01

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 16 | 16 | 16 | 0 | 4 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| major | [Operation dropped by resolveArmResources](../issues.md#libraryoperation-dropped) | Microsoft.Search/locations/usages | * | 1 operation(s) not returned by resolveArmResources: GET usageBySubscriptionSku |
| major | [TypeSpec-only resource with GET/PUT](../issues.md#resourceextra-unexplained) | Microsoft.Search/searchServices/createQueryKey | 4 versions (2026-11-01…) | typespec-only resource (Tracked; ops: createOrUpdate) |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 12/16 bicep api-versions have no TypeSpec version (2023-11-01, 2024-03-01-preview, 2024-06-01-preview, 2025-02-01-preview, …) |

## Recommendations

- **Operation dropped by resolveArmResources** — typespec-azure: return interface-less ARM operations in `providerOperations`. Spec workaround: move ops into an `interface` (also satisfies `arm-resource-interface-requires-decorator`, currently suppressed).
- **TypeSpec-only resource with GET/PUT** — Usually the swagger for that version is missing the path (TypeSpec is a superset), a readme tag excludes the file, or the type key differs. Review per spec.
