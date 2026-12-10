# azurearcdata › Microsoft.AzureArcData/AzureArcData

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/azurearcdata/resource-manager/Microsoft.AzureArcData/AzureArcData](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azurearcdata/resource-manager/Microsoft.AzureArcData/AzureArcData)
- **Bicep folders:** `azurearcdata_0`, `azurearcdata_1`
- **TypeSpec issues:** 0 (0 needing work) · **complexity:** — · **via PORO:** 0 fixed, 0 related, 0 rule gap · **Bicep-specific:** 0
- **Other issues (library, emitter, missing resources; no spec change):** 1

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Bicep api-versions not in TypeSpec](#version-not-in-typespec) | 1 | — |

<a id="version-not-in-typespec"></a>
## Bicep api-versions not in TypeSpec (1)

<a id="version-not-in-typespec-1"></a>
#### 1. Bicep api-versions not in TypeSpec

- **Fix type:** [Bicep api-versions not in TypeSpec](../fix-guide.md#version-not-in-typespec) · size —
- **TypeSpec:** [azurearcdata/resource-manager/Microsoft.AzureArcData/AzureArcData](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azurearcdata/resource-manager/Microsoft.AzureArcData/AzureArcData) · **Bicep folder:** [azurearcdata_0](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/azurearcdata_0)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2021-06-01-preview, 2021-07-01-preview, 2021-08-01, 2021-11-01, 2022-03-01-preview, 2022-06-15-preview, 2023-01-15-preview, 2024-01-01, 2024-05-01-preview, 2025-03-01-preview, 2025-06-01-preview, 2026-01-01
- **Problem:** 12/13 bicep api-versions have no TypeSpec version: 2021-06-01-preview, 2021-07-01-preview, 2021-08-01, 2021-11-01, 2022-03-01-preview, 2022-06-15-preview, 2023-01-15-preview, 2024-01-01, 2024-05-01-preview, 2025-03-01-preview, 2025-06-01-preview, 2026-01-01
- **Fix:** None in TypeSpec: these versions remain swagger-generated (hybrid generation).
