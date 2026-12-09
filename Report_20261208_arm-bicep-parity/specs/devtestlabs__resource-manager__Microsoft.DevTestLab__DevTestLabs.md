# devtestlabs › Microsoft.DevTestLab/DevTestLabs

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/devtestlabs/resource-manager/Microsoft.DevTestLab/DevTestLabs](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/devtestlabs/resource-manager/Microsoft.DevTestLab/DevTestLabs)
- **Bicep folders:** `devtestlabs`
- **Issues:** 1 · **estimated effort:** 2 h

| Fix type | Issues | Effort |
| --- | --- | --- |
| [Resource body properties differ](#properties) | 1 | 2 h |

<a id="properties"></a>
## Resource body properties differ (1)

<a id="properties-1"></a>
#### 1. `Microsoft.DevTestLab/labs/servicerunners`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · effort ≈ 2 h
- **Bicep api-versions:** 2018-09-15
- **Problem:** extra in typespec: properties
- **Fix:** Top-level body properties differ from the swagger definition Bicep uses (union of PUT request and GET response). Add/remove the envelope properties (e.g. `...ManagedServiceIdentityProperty`, `...ResourceSkuProperty`, `...EntityTagProperty`, `...ExtendedLocationProperty`, `kind`, `zones`, `plan`) so the TypeSpec resource matches.
- **Sources:** [Microsoft.DevTestLab/DevTestLabs/ServiceRunner.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/devtestlabs/resource-manager/Microsoft.DevTestLab/DevTestLabs/ServiceRunner.tsp#L13)
- **Bicep:** [devtestlabs/microsoft.devtestlab/2018-09-15](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/devtestlabs/microsoft.devtestlab/2018-09-15/types.md)
