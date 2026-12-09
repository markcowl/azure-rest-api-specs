# authorization › Microsoft.Authorization/Authorization/AttributeNamespaces

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AttributeNamespaces](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AttributeNamespaces)
- **Bicep folders:** `authorization`
- **Issues:** 1 · **estimated effort:** 2 h

| Fix type | Issues | Effort |
| --- | --- | --- |
| [Resource body properties differ](#properties) | 1 | 2 h |

<a id="properties"></a>
## Resource body properties differ (1)

<a id="properties-1"></a>
#### 1. `Microsoft.Authorization/attributeNamespaces`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · effort ≈ 2 h
- **Bicep api-versions:** 2025-12-01-preview
- **Problem:** extra in typespec: properties
- **Fix:** Top-level body properties differ from the swagger definition Bicep uses (union of PUT request and GET response). Add/remove the envelope properties (e.g. `...ManagedServiceIdentityProperty`, `...ResourceSkuProperty`, `...EntityTagProperty`, `...ExtendedLocationProperty`, `kind`, `zones`, `plan`) so the TypeSpec resource matches.
- **Sources:** [Microsoft.Authorization/Authorization/AttributeNamespaces/AttributeNamespace.tsp:16](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AttributeNamespaces/AttributeNamespace.tsp#L16)
- **Bicep:** [authorization/microsoft.authorization/2025-12-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/authorization/microsoft.authorization/2025-12-01-preview/types.md)
