# computelimit

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** ✅ Complete  
**Spec service:** `computelimit`  
**Bicep sources (log.out):** `specification/computelimit/resource-manager/Microsoft.ComputeLimit/ComputeLimit/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/computelimit/resource-manager/Microsoft.ComputeLimit/ComputeLimit` | same-dir | 2025-08-15, 2026-03-20, 2026-04-30, 2026-06-01, 2026-07-01, 2026-07-31 | ok |

## Versions

- Bicep api-versions (6): 2025-08-15, 2026-03-20, 2026-04-30, 2026-06-01, 2026-07-01, 2026-07-31
- TypeSpec versions (6): 2025-08-15, 2026-03-20, 2026-04-30, 2026-06-01, 2026-07-01, 2026-07-31
- Compared: 2025-08-15, 2026-03-20, 2026-04-30, 2026-06-01, 2026-07-01, 2026-07-31

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 26 | 26 | 25 | 0 | 6 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| minor | [Top-level envelope properties differ](../issues.md#modeltop-level-properties) | Microsoft.ComputeLimit/locations/trustedHostSubscriptions | 2026-07-31 | extra in typespec: properties |
| info | [Synthetic resource (list/action-only paths)](../issues.md#resourceextra-no-lifecycle) | Microsoft.ComputeLimit/locations | 6 versions (2026-07-31…) | typespec-only resource (Proxy; ops: none) |

## Recommendations

- **Top-level envelope properties differ** — Use the standard envelope property templates matching the swagger.
