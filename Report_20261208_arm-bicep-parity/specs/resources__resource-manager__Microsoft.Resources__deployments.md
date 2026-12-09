# resources › Microsoft.Resources/deployments

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/resources/resource-manager/Microsoft.Resources/deployments](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/deployments)
- **Bicep folders:** `resources_7`
- **Issues:** 1 · **estimated effort:** 2 h

| Fix type | Issues | Effort |
| --- | --- | --- |
| [Resource body properties differ](#properties) | 1 | 2 h |

<a id="properties"></a>
## Resource body properties differ (1)

<a id="properties-1"></a>
#### 1. `Microsoft.Resources/deployments`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · effort ≈ 2 h
- **Bicep api-versions:** 2025-04-01, 2026-06-01
- **Problem:** missing in typespec: identity
- **Fix:** Top-level body properties differ from the swagger definition Bicep uses (union of PUT request and GET response). Add/remove the envelope properties (e.g. `...ManagedServiceIdentityProperty`, `...ResourceSkuProperty`, `...EntityTagProperty`, `...ExtendedLocationProperty`, `kind`, `zones`, `plan`) so the TypeSpec resource matches.
- **Sources:** [Microsoft.Resources/deployments/DeploymentExtended.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/deployments/DeploymentExtended.tsp#L13)
- **Bicep:** [resources_7/microsoft.resources/2025-04-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/resources_7/microsoft.resources/2025-04-01/types.md) · [resources_7/microsoft.resources/2026-06-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/resources_7/microsoft.resources/2026-06-01/types.md)
