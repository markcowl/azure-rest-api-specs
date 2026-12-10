# azuredatatransfer › Microsoft.AzureDataTransfer/AzureDataTransfer

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/azuredatatransfer/resource-manager/Microsoft.AzureDataTransfer/AzureDataTransfer](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azuredatatransfer/resource-manager/Microsoft.AzureDataTransfer/AzureDataTransfer)
- **Bicep folders:** `azuredatatransfer_0`, `azuredatatransfer_1`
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
- **TypeSpec:** [azuredatatransfer/resource-manager/Microsoft.AzureDataTransfer/AzureDataTransfer](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azuredatatransfer/resource-manager/Microsoft.AzureDataTransfer/AzureDataTransfer) · **Bicep folder:** [azuredatatransfer_0](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/azuredatatransfer_0)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2023-10-11-preview, 2024-01-25, 2024-05-07, 2024-09-11, 2024-09-27, 2025-03-01-preview
- **Problem:** 6/12 bicep api-versions have no TypeSpec version: 2023-10-11-preview, 2024-01-25, 2024-05-07, 2024-09-11, 2024-09-27, 2025-03-01-preview
- **Fix:** None in TypeSpec: these versions remain swagger-generated (hybrid generation).
