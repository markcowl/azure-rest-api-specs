# cost-management › Microsoft.CostManagement/CostManagement

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement)
- **Bicep folders:** `cost-management_0`
- **Issues:** 1 · **estimated effort:** 2 h

| Fix type | Issues | Effort |
| --- | --- | --- |
| [Resource body properties differ](#properties) | 1 | 2 h |

<a id="properties"></a>
## Resource body properties differ (1)

<a id="properties-1"></a>
#### 1. `Microsoft.CostManagement/settings`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · effort ≈ 2 h
- **Bicep api-versions:** 2025-03-01, 2026-06-01
- **Problem:** missing in typespec: properties Also: missing in typespec: prefercontainertags
- **Fix:** Top-level body properties differ from the swagger definition Bicep uses (union of PUT request and GET response). Add/remove the envelope properties (e.g. `...ManagedServiceIdentityProperty`, `...ResourceSkuProperty`, `...EntityTagProperty`, `...ExtendedLocationProperty`, `kind`, `zones`, `plan`) so the TypeSpec resource matches. The `properties` bag differs for these versions. Check `@added`/`@removed`/`@renamedFrom` on the listed properties and flattened/inherited models so the version projection matches the swagger for that version.
- **Sources:** [Microsoft.CostManagement/CostManagement/Setting.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/Setting.tsp#L14)
- **Bicep:** [cost-management_0/microsoft.costmanagement/2025-03-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/cost-management_0/microsoft.costmanagement/2025-03-01/types.md) · [cost-management_0/microsoft.costmanagement/2026-06-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/cost-management_0/microsoft.costmanagement/2026-06-01/types.md)
