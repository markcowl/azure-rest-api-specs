# azurestackhci › Microsoft.AzureStackHCI/StackHCI

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/azurestackhci/resource-manager/Microsoft.AzureStackHCI/StackHCI](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azurestackhci/resource-manager/Microsoft.AzureStackHCI/StackHCI)
- **Bicep folders:** `azurestackhci_0`, `azurestackhci_2`
- **Issues:** 3 · **estimated effort:** 5 h

| Fix type | Issues | Effort |
| --- | --- | --- |
| [Resource body properties differ](#properties) | 2 | 4 h |
| [list* function not a resource action](#list-function) | 1 | 1 h |

<a id="properties"></a>
## Resource body properties differ (2)

<a id="properties-1"></a>
#### 1. `Microsoft.AzureStackHCI/edgeDevices`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · effort ≈ 2 h
- **Bicep api-versions:** 2026-02-01, 2026-04-30, 2026-10-01
- **Problem:** missing in typespec: properties Also: missing in typespec: deviceconfiguration, provisioningstate, reportedproperties
- **Fix:** Top-level body properties differ from the swagger definition Bicep uses (union of PUT request and GET response). Add/remove the envelope properties (e.g. `...ManagedServiceIdentityProperty`, `...ResourceSkuProperty`, `...EntityTagProperty`, `...ExtendedLocationProperty`, `kind`, `zones`, `plan`) so the TypeSpec resource matches. The `properties` bag differs for these versions. Check `@added`/`@removed`/`@renamedFrom` on the listed properties and flattened/inherited models so the version projection matches the swagger for that version.
- **Sources:** [Microsoft.AzureStackHCI/StackHCI/EdgeDevice.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azurestackhci/resource-manager/Microsoft.AzureStackHCI/StackHCI/EdgeDevice.tsp#L14)
- **Bicep:** [azurestackhci_0/microsoft.azurestackhci/2026-02-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/azurestackhci_0/microsoft.azurestackhci/2026-02-01/types.md) · [azurestackhci_0/microsoft.azurestackhci/2026-04-30](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/azurestackhci_0/microsoft.azurestackhci/2026-04-30/types.md) · [azurestackhci_0/microsoft.azurestackhci/2026-10-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/azurestackhci_0/microsoft.azurestackhci/2026-10-01/types.md)

<a id="properties-2"></a>
#### 2. `Microsoft.AzureStackHCI/edgeDevices/jobs`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · effort ≈ 2 h
- **Bicep api-versions:** 2026-02-01, 2026-04-30, 2026-10-01
- **Problem:** missing in typespec: properties Also: missing in typespec: deploymentmode, endtimeutc, jobid, jobtype, provisioningstate, starttimeutc, status
- **Fix:** Top-level body properties differ from the swagger definition Bicep uses (union of PUT request and GET response). Add/remove the envelope properties (e.g. `...ManagedServiceIdentityProperty`, `...ResourceSkuProperty`, `...EntityTagProperty`, `...ExtendedLocationProperty`, `kind`, `zones`, `plan`) so the TypeSpec resource matches. The `properties` bag differs for these versions. Check `@added`/`@removed`/`@renamedFrom` on the listed properties and flattened/inherited models so the version projection matches the swagger for that version.
- **Sources:** [Microsoft.AzureStackHCI/StackHCI/EdgeDeviceJob.tsp:15](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azurestackhci/resource-manager/Microsoft.AzureStackHCI/StackHCI/EdgeDeviceJob.tsp#L15)
- **Bicep:** [azurestackhci_0/microsoft.azurestackhci/2026-02-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/azurestackhci_0/microsoft.azurestackhci/2026-02-01/types.md) · [azurestackhci_0/microsoft.azurestackhci/2026-04-30](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/azurestackhci_0/microsoft.azurestackhci/2026-04-30/types.md) · [azurestackhci_0/microsoft.azurestackhci/2026-10-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/azurestackhci_0/microsoft.azurestackhci/2026-10-01/types.md)

<a id="list-function"></a>
## list* function not a resource action (1)

<a id="list-function-3"></a>
#### 3. `Microsoft.AzureStackHCI/locations`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · effort ≈ 1 h
- **Bicep api-versions:** 2026-10-01
- **Problem:** Bicep function `validateOwnershipVouchers` on `Microsoft.AzureStackHCI/locations`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Declare the POST on `Microsoft.AzureStackHCI/locations`'s `@armResourceOperations` interface with `ArmResourceActionSync<>` (or `@armResourceAction`) so it becomes a resource action.
- **provider-or-resource-operation:** **Unknown** — Unknown: `Microsoft.AzureStackHCI/locations` is not a Bicep resource in these versions, so even as a resource action on `Microsoft.AzureStackHCI/locations` the generator would need the generator-function-owner rule (attach functions by path type) to emit `validateOwnershipVouchers`.
  - [PORO-54D988C752576C5F](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azurestackhci/resource-manager/Microsoft.AzureStackHCI/StackHCI/ValidateOwnershipVouchers.tsp#L21) `unregistered-resource` on POST `validate`
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/locations/{location}/validateOwnershipVouchers` — `validate` ([Microsoft.AzureStackHCI/StackHCI/ValidateOwnershipVouchers.tsp:21](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/azurestackhci/resource-manager/Microsoft.AzureStackHCI/StackHCI/ValidateOwnershipVouchers.tsp#L21)), resolved as **not in resolver output**
- **Bicep:** [azurestackhci_0/microsoft.azurestackhci/2026-10-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/azurestackhci_0/microsoft.azurestackhci/2026-10-01/types.md)
