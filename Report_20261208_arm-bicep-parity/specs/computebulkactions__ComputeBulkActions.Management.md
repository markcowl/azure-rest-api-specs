# computebulkactions/ComputeBulkActions.Management

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/computebulkactions/ComputeBulkActions.Management](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/computebulkactions/ComputeBulkActions.Management)
- **Bicep folders:** `computebulkactions`
- **Issues:** 1 · **estimated effort:** 2 h

| Fix type | Issues | Effort |
| --- | --- | --- |
| [Resource body properties differ](#properties) | 1 | 2 h |

<a id="properties"></a>
## Resource body properties differ (1)

<a id="properties-1"></a>
#### 1. `Microsoft.ComputeBulkActions/locations/launchBulkInstancesOperations`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · effort ≈ 2 h
- **Bicep api-versions:** 2026-02-01-preview
- **Problem:** extra in typespec: location
- **Fix:** Top-level body properties differ from the swagger definition Bicep uses (union of PUT request and GET response). Add/remove the envelope properties (e.g. `...ManagedServiceIdentityProperty`, `...ResourceSkuProperty`, `...EntityTagProperty`, `...ExtendedLocationProperty`, `kind`, `zones`, `plan`) so the TypeSpec resource matches.
- **Sources:** [specification/computebulkactions/ComputeBulkActions.Management/models.tsp:330](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/computebulkactions/ComputeBulkActions.Management/models.tsp#L330)
- **Bicep:** [computebulkactions/microsoft.computebulkactions/2026-02-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/computebulkactions/microsoft.computebulkactions/2026-02-01-preview/types.md)
