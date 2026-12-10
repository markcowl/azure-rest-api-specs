# computebulkactions/ComputeBulkActions.Management

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/computebulkactions/ComputeBulkActions.Management](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/computebulkactions/ComputeBulkActions.Management)
- **Bicep folders:** `computebulkactions`
- **TypeSpec issues:** 0 (0 needing work) · **complexity:** — · **via PORO:** 0 fixed, 0 related, 0 rule gap · **Bicep-specific:** 0
- **Other issues (library, emitter, missing resources; no spec change):** 1

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [TypeSpec-only resources removed by a clear filter rule](#generator-filter) | 1 | — |

<a id="generator-filter"></a>
## TypeSpec-only resources removed by a clear filter rule (1)

<a id="generator-filter-1"></a>
#### 1. `Microsoft.ComputeBulkActions/locations/operations`

- **Fix type:** [TypeSpec-only resources removed by a clear filter rule](../fix-guide.md#generator-filter) · size —
- **TypeSpec:** [computebulkactions/ComputeBulkActions.Management](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/computebulkactions/ComputeBulkActions.Management) · [specification/computebulkactions/ComputeBulkActions.Management/models.tsp:330](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/computebulkactions/ComputeBulkActions.Management/models.tsp#L330) · **Bicep folder:** [computebulkactions](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/computebulkactions)
- **Verdict:** Bicep emitter mapping (metadata sufficient) — Bicep emitter mapping or filter rule; the metadata is sufficient.
- **Bicep api-versions:** 2026-02-01-preview
- **Problem:** typespec-only resource (Tracked; ops: read)
- **Fix:** Filter: Bicep emits a GET-only type only when the GET response schema is an ARM resource (x-ms-azure-resource). Operation-status / utility GETs modeled as resources should be excluded (or remodeled as non-resource operations).
- **Sources:** [specification/computebulkactions/ComputeBulkActions.Management/models.tsp:330](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/computebulkactions/ComputeBulkActions.Management/models.tsp#L330)
