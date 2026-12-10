# deviceprovisioningservices › Microsoft.Devices/DeviceProvisioningServices

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/deviceprovisioningservices/resource-manager/Microsoft.Devices/DeviceProvisioningServices](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/deviceprovisioningservices/resource-manager/Microsoft.Devices/DeviceProvisioningServices)
- **Bicep folders:** `deviceprovisioningservices`
- **TypeSpec issues:** 1 (1 needing work) · **complexity:** 🟡 moderate · **via PORO:** 0 fixed, 0 related, 0 rule gap · **Bicep-specific:** 1

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Action attached to an ancestor resource (path has an unmodeled resource)](#generator-function-owner) | 1 | 🟡 moderate |

<a id="generator-function-owner"></a>
## Action attached to an ancestor resource (path has an unmodeled resource) (1)

<a id="generator-function-owner-1"></a>
#### 1. `Microsoft.Devices/provisioningServices/keys`

- **Fix type:** [Action attached to an ancestor resource (path has an unmodeled resource)](../fix-guide.md#generator-function-owner) · size 🟡 moderate
- **Verdict:** TypeSpec encoding (API-neutral) — The action is attached to an ancestor resource; Bicep attaches it to the type parsed from the action path, which TypeSpec does not model as a resource. · cause: Operation attached to a resource whose instance path does not prefix the operation path (PORO `wrong-resource` (#5842, #6198))
  - POST `Microsoft.Devices/provisioningServices/{provisioningServiceName}/keys/{keyName}/listkeys` is attached to `ProvisioningServiceDescription`, whose instance path `Microsoft.Devices/provisioningServices/{provisioningServiceName}/operationresults/{operationId}` does not prefix the operation path.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2025-02-01-preview, 2026-03-01-preview, 2026-06-01-preview, 2026-08-31, 2026-11-01
- **Problem:** Bicep function `listkeys` on `Microsoft.Devices/provisioningServices/keys`: the POST exists in TypeSpec but is an action on `Microsoft.Devices/provisioningServices`.
- **Fix:** Generator mapping: attach Bicep functions to the type parsed from the action's path (`Microsoft.Devices/provisioningServices/keys`, not a Bicep resource), not to the resource whose interface declares the action (`Microsoft.Devices/provisioningServices`).
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Devices/provisioningServices/{provisioningServiceName}/keys/{keyName}/listkeys` — `listKeysForKeyName` ([Microsoft.Devices/DeviceProvisioningServices/ProvisioningServiceDescription.tsp:197](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/deviceprovisioningservices/resource-manager/Microsoft.Devices/DeviceProvisioningServices/ProvisioningServiceDescription.tsp#L197)), resolved as `Microsoft.Devices/provisioningServices`
- **Bicep:** [deviceprovisioningservices/microsoft.devices/2025-02-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/deviceprovisioningservices/microsoft.devices/2025-02-01-preview/types.md) · [deviceprovisioningservices/microsoft.devices/2026-03-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/deviceprovisioningservices/microsoft.devices/2026-03-01-preview/types.md) · [deviceprovisioningservices/microsoft.devices/2026-06-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/deviceprovisioningservices/microsoft.devices/2026-06-01-preview/types.md) · [deviceprovisioningservices/microsoft.devices/2026-08-31](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/deviceprovisioningservices/microsoft.devices/2026-08-31/types.md) · [deviceprovisioningservices/microsoft.devices/2026-11-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/deviceprovisioningservices/microsoft.devices/2026-11-01/types.md)
