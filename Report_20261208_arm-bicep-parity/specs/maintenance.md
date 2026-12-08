# maintenance

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟡 Older versions only in swagger  
**Spec service:** `maintenance`  
**Bicep sources (log.out):** `specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance` | same-dir | 2023-10-01-preview, 2025-10-01-preview | ok |

## Versions

- Bicep api-versions (12): 2018-06-01-preview, 2020-04-01, 2020-07-01-preview, 2021-04-01-preview, 2021-05-01, 2021-09-01-preview, 2022-07-01-preview, 2022-11-01-preview, 2023-04-01, 2023-09-01-preview, 2023-10-01-preview, 2025-10-01-preview
- TypeSpec versions (2): 2023-10-01-preview, 2025-10-01-preview
- Compared: 2023-10-01-preview, 2025-10-01-preview

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 6 | 6 | 6 | 0 | 2 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| major | [TypeSpec-only resource with GET/PUT](../issues.md#resourceextra-unexplained) | Microsoft.Maintenance/applyUpdates | 2023-10-01-preview, 2025-10-01-preview | typespec-only resource (Proxy; ops: read,createOrUpdate) |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 10/12 bicep api-versions have no TypeSpec version (2022-07-01-preview, 2022-11-01-preview, 2023-04-01, 2023-09-01-preview, …) |

## Recommendations

- **TypeSpec-only resource with GET/PUT** — Usually the swagger for that version is missing the path (TypeSpec is a superset), a readme tag excludes the file, or the type key differs. Review per spec.
