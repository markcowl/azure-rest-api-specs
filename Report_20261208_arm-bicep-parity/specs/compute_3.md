# compute_3

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** ✅ Complete  
**Spec service:** `compute`  
**Bicep sources (log.out):** `specification/compute/resource-manager/Microsoft.Compute/Recommender/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/compute/resource-manager/Microsoft.Compute/Recommender` | same-dir | 2025-06-05, 2026-05-05-preview, 2026-09-05-preview, 2026-10-05-preview | ok |

## Versions

- Bicep api-versions (4): 2025-06-05, 2026-05-05-preview, 2026-09-05-preview, 2026-10-05-preview
- TypeSpec versions (4): 2025-06-05, 2026-05-05-preview, 2026-09-05-preview, 2026-10-05-preview
- Compared: 2025-06-05, 2026-05-05-preview, 2026-09-05-preview, 2026-10-05-preview

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 7 | 7 | 6 | 0 | 4 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| minor | [`properties` bag differs](../issues.md#modelproperties-bag) | Microsoft.Compute/locations/placementScores | 2026-10-05-preview | extra: supportedresourcetypes |
| minor | [Top-level envelope properties differ](../issues.md#modeltop-level-properties) | Microsoft.Compute/locations/placementScores | 2026-10-05-preview | extra in typespec: properties |
| minor | [Name literal values differ](../issues.md#nameliteral-mismatch) | Microsoft.Compute/locations/placementScores | 2026-10-05-preview | bicep [regular] vs typespec [spot] |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.Compute/locations | 4 versions (2026-10-05-preview…) | typespec-only resource (Proxy; ops: none) |

## Recommendations

- **`properties` bag differs** — Check @added/@removed versioning, `@visibility` and polymorphic bags.
- **Top-level envelope properties differ** — Use the standard envelope property templates matching the swagger.
- **Name literal values differ** — Align literal values with the swagger enum.
