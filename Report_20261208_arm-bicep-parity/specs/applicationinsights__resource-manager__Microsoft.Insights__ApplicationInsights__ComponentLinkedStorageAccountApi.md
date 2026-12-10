# applicationinsights › Microsoft.Insights/ApplicationInsights/ComponentLinkedStorageAccountApi

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentLinkedStorageAccountApi](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentLinkedStorageAccountApi)
- **Bicep folders:** `applicationinsights`
- **TypeSpec issues:** 0 (0 needing work) · **complexity:** — · **via PORO:** 0 fixed, 0 related, 0 rule gap · **Bicep-specific:** 0
- **Other issues (library, emitter, missing resources; no spec change):** 1

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Provider namespace casing differs (case-insensitive)](#generator-casing) | 1 | — |

<a id="generator-casing"></a>
## Provider namespace casing differs (case-insensitive) (1)

<a id="generator-casing-1"></a>
#### 1. `microsoft.insights/components/linkedStorageAccounts`

- **Fix type:** [Provider namespace casing differs (case-insensitive)](../fix-guide.md#generator-casing) · size —
- **TypeSpec:** [applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentLinkedStorageAccountApi](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentLinkedStorageAccountApi) · [Microsoft.Insights/ApplicationInsights/ComponentLinkedStorageAccountApi/ComponentLinkedStorageAccounts.tsp:15](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentLinkedStorageAccountApi/ComponentLinkedStorageAccounts.tsp#L15) · **Bicep folder:** [applicationinsights](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/applicationinsights)
- **Verdict:** Bicep emitter mapping (metadata sufficient) — Bicep emitter mapping or filter rule; the metadata is sufficient.
- **Bicep api-versions:** 2020-03-01-preview
- **Problem:** bicep 'microsoft.insights/components/linkedStorageAccounts' vs typespec 'Microsoft.Insights/components/linkedStorageAccounts': only the provider namespace casing differs (the published swagger path uses `microsoft.insights`).
- **Fix:** No spec change: ARM types are case-insensitive and `@armProviderNamespace` is canonical. The generator can keep the existing Bicep casing (or accept the canonical casing).
- **Sources:** [Microsoft.Insights/ApplicationInsights/ComponentLinkedStorageAccountApi/ComponentLinkedStorageAccounts.tsp:15](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentLinkedStorageAccountApi/ComponentLinkedStorageAccounts.tsp#L15)
- **Bicep:** [applicationinsights/microsoft.insights/2020-03-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/applicationinsights/microsoft.insights/2020-03-01-preview/types.md)
