# compute › Microsoft.Compute/Bulkactions

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/compute/resource-manager/Microsoft.Compute/Bulkactions](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/compute/resource-manager/Microsoft.Compute/Bulkactions)
- **Bicep folders:** `compute_0`
- **Issues:** 3 · **estimated effort:** 6 h

| Fix type | Issues | Effort |
| --- | --- | --- |
| [Resource body properties differ](#properties) | 3 | 6 h |

<a id="properties"></a>
## Resource body properties differ (3)

<a id="properties-1"></a>
#### 1. `Microsoft.Compute/locations/bulkCreate`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · effort ≈ 2 h
- **Bicep api-versions:** 2026-09-06-preview, 2026-10-06-preview, 2026-10-16
- **Problem:** extra in typespec: location
- **Fix:** Top-level body properties differ from the swagger definition Bicep uses (union of PUT request and GET response). Add/remove the envelope properties (e.g. `...ManagedServiceIdentityProperty`, `...ResourceSkuProperty`, `...EntityTagProperty`, `...ExtendedLocationProperty`, `kind`, `zones`, `plan`) so the TypeSpec resource matches.
- **Sources:** [Microsoft.Compute/Bulkactions/bulkCreate.tsp:111](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/compute/resource-manager/Microsoft.Compute/Bulkactions/bulkCreate.tsp#L111)
- **Bicep:** [compute_0/microsoft.compute/2026-09-06-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/compute_0/microsoft.compute/2026-09-06-preview/types.md) · [compute_0/microsoft.compute/2026-10-06-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/compute_0/microsoft.compute/2026-10-06-preview/types.md) · [compute_0/microsoft.compute/2026-10-16](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/compute_0/microsoft.compute/2026-10-16/types.md)

<a id="properties-2"></a>
#### 2. `Microsoft.Compute/locations/bulkCreateCustom`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · effort ≈ 2 h
- **Bicep api-versions:** 2026-07-06-preview, 2026-08-06-preview, 2026-09-06-preview, 2026-10-06-preview, 2026-10-16
- **Problem:** extra in typespec: location
- **Fix:** Top-level body properties differ from the swagger definition Bicep uses (union of PUT request and GET response). Add/remove the envelope properties (e.g. `...ManagedServiceIdentityProperty`, `...ResourceSkuProperty`, `...EntityTagProperty`, `...ExtendedLocationProperty`, `kind`, `zones`, `plan`) so the TypeSpec resource matches.
- **Sources:** [Microsoft.Compute/Bulkactions/bulkCreateCustom.tsp:129](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/compute/resource-manager/Microsoft.Compute/Bulkactions/bulkCreateCustom.tsp#L129)
- **Bicep:** [compute_0/microsoft.compute/2026-07-06-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/compute_0/microsoft.compute/2026-07-06-preview/types.md) · [compute_0/microsoft.compute/2026-08-06-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/compute_0/microsoft.compute/2026-08-06-preview/types.md) · [compute_0/microsoft.compute/2026-09-06-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/compute_0/microsoft.compute/2026-09-06-preview/types.md) · [compute_0/microsoft.compute/2026-10-06-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/compute_0/microsoft.compute/2026-10-06-preview/types.md) · [compute_0/microsoft.compute/2026-10-16](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/compute_0/microsoft.compute/2026-10-16/types.md)

<a id="properties-3"></a>
#### 3. `Microsoft.Compute/locations/launchBulkInstancesOperations`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · effort ≈ 2 h
- **Bicep api-versions:** 2026-04-06-preview, 2026-07-06-preview, 2026-08-06-preview
- **Problem:** extra in typespec: location
- **Fix:** Top-level body properties differ from the swagger definition Bicep uses (union of PUT request and GET response). Add/remove the envelope properties (e.g. `...ManagedServiceIdentityProperty`, `...ResourceSkuProperty`, `...EntityTagProperty`, `...ExtendedLocationProperty`, `kind`, `zones`, `plan`) so the TypeSpec resource matches.
- **Sources:** [Microsoft.Compute/Bulkactions/launchBulkInstancesOperation.tsp:263](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/compute/resource-manager/Microsoft.Compute/Bulkactions/launchBulkInstancesOperation.tsp#L263)
- **Bicep:** [compute_0/microsoft.compute/2026-04-06-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/compute_0/microsoft.compute/2026-04-06-preview/types.md) · [compute_0/microsoft.compute/2026-07-06-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/compute_0/microsoft.compute/2026-07-06-preview/types.md) · [compute_0/microsoft.compute/2026-08-06-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/compute_0/microsoft.compute/2026-08-06-preview/types.md)
