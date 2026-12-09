# computelimit › Microsoft.ComputeLimit/ComputeLimit

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/computelimit/resource-manager/Microsoft.ComputeLimit/ComputeLimit](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/computelimit/resource-manager/Microsoft.ComputeLimit/ComputeLimit)
- **Bicep folders:** `computelimit`
- **Issues:** 1 · **estimated effort:** 2 h

| Fix type | Issues | Effort |
| --- | --- | --- |
| [Resource body properties differ](#properties) | 1 | 2 h |

<a id="properties"></a>
## Resource body properties differ (1)

<a id="properties-1"></a>
#### 1. `Microsoft.ComputeLimit/locations/trustedHostSubscriptions`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · effort ≈ 2 h
- **Bicep api-versions:** 2026-07-31
- **Problem:** extra in typespec: properties
- **Fix:** Top-level body properties differ from the swagger definition Bicep uses (union of PUT request and GET response). Add/remove the envelope properties (e.g. `...ManagedServiceIdentityProperty`, `...ResourceSkuProperty`, `...EntityTagProperty`, `...ExtendedLocationProperty`, `kind`, `zones`, `plan`) so the TypeSpec resource matches.
- **Sources:** [Microsoft.ComputeLimit/ComputeLimit/TrustedHostSubscription.tsp:12](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/computelimit/resource-manager/Microsoft.ComputeLimit/ComputeLimit/TrustedHostSubscription.tsp#L12)
- **Bicep:** [computelimit/microsoft.computelimit/2026-07-31](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/computelimit/microsoft.computelimit/2026-07-31/types.md)
