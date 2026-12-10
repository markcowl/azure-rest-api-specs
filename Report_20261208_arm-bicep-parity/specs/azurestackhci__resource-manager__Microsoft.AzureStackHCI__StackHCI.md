# azurestackhci › Microsoft.AzureStackHCI/StackHCI

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/azurestackhci/resource-manager/Microsoft.AzureStackHCI/StackHCI](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azurestackhci/resource-manager/Microsoft.AzureStackHCI/StackHCI)
- **Bicep folders:** `azurestackhci_0`, `azurestackhci_2`
- **TypeSpec issues:** 1 (1 needing work) · **complexity:** 🟢 simple · **via PORO:** 0 fixed, 1 related, 0 rule gap · **Bicep-specific:** 0

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [list* function not a resource action](#list-function) | 1 | 🟢 simple |

<a id="list-function"></a>
## list* function not a resource action (1)

<a id="list-function-1"></a>
#### 1. `Microsoft.AzureStackHCI/locations`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · size 🟢 simple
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
