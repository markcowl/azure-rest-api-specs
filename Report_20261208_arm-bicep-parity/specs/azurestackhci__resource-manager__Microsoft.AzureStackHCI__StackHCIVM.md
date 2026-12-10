# azurestackhci › Microsoft.AzureStackHCI/StackHCIVM

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/azurestackhci/resource-manager/Microsoft.AzureStackHCI/StackHCIVM](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azurestackhci/resource-manager/Microsoft.AzureStackHCI/StackHCIVM)
- **Bicep folders:** `azurestackhci_1`, `azurestackhci_2`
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
- **TypeSpec:** [azurestackhci/resource-manager/Microsoft.AzureStackHCI/StackHCIVM](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azurestackhci/resource-manager/Microsoft.AzureStackHCI/StackHCIVM) · **Bicep folder:** [azurestackhci_1](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/azurestackhci_1)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2021-07-01-preview, 2021-09-01-preview, 2022-12-15-preview, 2023-07-01-preview, 2023-09-01-preview, 2024-01-01
- **Problem:** 6/17 bicep api-versions have no TypeSpec version: 2021-07-01-preview, 2021-09-01-preview, 2022-12-15-preview, 2023-07-01-preview, 2023-09-01-preview, 2024-01-01
- **Fix:** None in TypeSpec: these versions remain swagger-generated (hybrid generation).
