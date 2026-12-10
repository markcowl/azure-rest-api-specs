# azurestackhci › Microsoft.AzureStackHCI/StackHCI

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/azurestackhci/resource-manager/Microsoft.AzureStackHCI/StackHCI](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azurestackhci/resource-manager/Microsoft.AzureStackHCI/StackHCI)
- **Bicep folders:** `azurestackhci_0`, `azurestackhci_2`
- **TypeSpec issues:** 1 (1 needing work) · **complexity:** 🟢 simple · **via PORO:** 0 fixed, 1 related, 0 rule gap · **Bicep-specific:** 0
- **Other issues (library, emitter, missing resources; no spec change):** 1

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [list* function not a resource action](#list-function) | 1 | 🟢 simple |
| [Bicep api-versions not in TypeSpec](#version-not-in-typespec) | 1 | — |

<a id="list-function"></a>
## list* function not a resource action (1)

<a id="list-function-1"></a>
#### 1. `Microsoft.AzureStackHCI/locations`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · size 🟢 simple
- **TypeSpec:** [azurestackhci/resource-manager/Microsoft.AzureStackHCI/StackHCI](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azurestackhci/resource-manager/Microsoft.AzureStackHCI/StackHCI) · [Microsoft.AzureStackHCI/StackHCI/ValidateOwnershipVouchers.tsp:21](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azurestackhci/resource-manager/Microsoft.AzureStackHCI/StackHCI/ValidateOwnershipVouchers.tsp#L21) · **Bicep folder:** [azurestackhci_0](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/azurestackhci_0)
- **Verdict:** TypeSpec encoding (API-neutral) — Operation's resource model is not a registered ARM resource · cause: Operation's resource model is not a registered ARM resource (PORO `unregistered-resource` (#5842))
  - POST `Microsoft.AzureStackHCI/locations/{location}/validateOwnershipVouchers` names `ResourceGroupLocationResource` as its resource, which is not a registered ARM resource in this project.
- **PORO:** ❔ related PORO violation, effect unknown
- **Bicep api-versions:** 2026-10-01
- **Problem:** Bicep function `validateOwnershipVouchers` on `Microsoft.AzureStackHCI/locations`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Declare the POST on `Microsoft.AzureStackHCI/locations`'s `@armResourceOperations` interface with `ArmResourceActionSync<>` (or `@armResourceAction`) so it becomes a resource action.
- **provider-or-resource-operation:** **Unknown** — Unknown: `Microsoft.AzureStackHCI/locations` is not a Bicep resource in these versions, so even as a resource action on `Microsoft.AzureStackHCI/locations` the generator would need the generator-function-owner rule (attach functions by path type) to emit `validateOwnershipVouchers`.
  - [PORO-54D988C752576C5F](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azurestackhci/resource-manager/Microsoft.AzureStackHCI/StackHCI/ValidateOwnershipVouchers.tsp#L21) `unregistered-resource` on POST `validate`
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/locations/{location}/validateOwnershipVouchers` — `validate` ([Microsoft.AzureStackHCI/StackHCI/ValidateOwnershipVouchers.tsp:21](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azurestackhci/resource-manager/Microsoft.AzureStackHCI/StackHCI/ValidateOwnershipVouchers.tsp#L21)), resolved as **not in resolver output**
- **Bicep:** [azurestackhci_0/microsoft.azurestackhci/2026-10-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/azurestackhci_0/microsoft.azurestackhci/2026-10-01/types.md)

<a id="version-not-in-typespec"></a>
## Bicep api-versions not in TypeSpec (1)

<a id="version-not-in-typespec-2"></a>
#### 2. Bicep api-versions not in TypeSpec

- **Fix type:** [Bicep api-versions not in TypeSpec](../fix-guide.md#version-not-in-typespec) · size —
- **TypeSpec:** [azurestackhci/resource-manager/Microsoft.AzureStackHCI/StackHCI](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azurestackhci/resource-manager/Microsoft.AzureStackHCI/StackHCI) · **Bicep folder:** [azurestackhci_0](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/azurestackhci_0)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2020-03-01-preview, 2020-10-01, 2021-01-01-preview, 2021-09-01, 2021-09-01-preview, 2022-01-01, 2022-03-01, 2022-05-01, 2022-09-01, 2022-10-01, 2022-12-01, 2022-12-15-preview, 2023-02-01, 2023-03-01, 2023-06-01, 2023-08-01, 2023-08-01-preview, 2023-11-01-preview, 2024-01-01, 2024-02-15-preview, 2024-04-01, 2024-09-01-preview, 2024-12-01-preview, 2025-02-01-preview, 2025-09-15-preview, 2025-10-01, 2025-11-01-preview, 2025-12-01-preview, 2026-02-15-preview, 2026-03-01-preview, 2026-04-01-preview, 2026-05-01-preview, 2026-10-15-preview, 2026-11-01-preview
- **Problem:** 34/37 bicep api-versions have no TypeSpec version: 2020-03-01-preview, 2020-10-01, 2021-01-01-preview, 2021-09-01, 2021-09-01-preview, 2022-01-01, 2022-03-01, 2022-05-01, 2022-09-01, 2022-10-01, 2022-12-01, 2022-12-15-preview, 2023-02-01, 2023-03-01, 2023-06-01, 2023-08-01, 2023-08-01-preview, 2023-11-01-preview, 2024-01-01, 2024-02-15-preview, 2024-04-01, 2024-09-01-preview, 2024-12-01-preview, 2025-02-01-preview, 2025-09-15-preview, 2025-10-01, 2025-11-01-preview, 2025-12-01-preview, 2026-02-15-preview, 2026-03-01-preview, 2026-04-01-preview, 2026-05-01-preview, 2026-10-15-preview, 2026-11-01-preview
- **Fix:** None in TypeSpec: these versions remain swagger-generated (hybrid generation).
