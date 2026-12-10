# deviceprovisioningservices › Microsoft.Devices/DeviceProvisioningServices

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/deviceprovisioningservices/resource-manager/Microsoft.Devices/DeviceProvisioningServices](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/deviceprovisioningservices/resource-manager/Microsoft.Devices/DeviceProvisioningServices)
- **Bicep folders:** `deviceprovisioningservices`
- **TypeSpec issues:** 1 (1 needing work) · **complexity:** 🟡 moderate · **via PORO:** 0 fixed, 0 related, 0 rule gap · **Bicep-specific:** 1
- **Other issues (library, emitter, missing resources; no spec change):** 2

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [TypeSpec-only resources removed by a clear filter rule](#generator-filter) | 1 | — |
| [Action attached to an ancestor resource (path has an unmodeled resource)](#generator-function-owner) | 1 | 🟡 moderate |
| [Bicep api-versions not in TypeSpec](#version-not-in-typespec) | 1 | — |

<a id="generator-filter"></a>
## TypeSpec-only resources removed by a clear filter rule (1)

<a id="generator-filter-1"></a>
#### 1. `Microsoft.Devices/provisioningServices/operationresults`

- **Fix type:** [TypeSpec-only resources removed by a clear filter rule](../fix-guide.md#generator-filter) · size —
- **TypeSpec:** [deviceprovisioningservices/resource-manager/Microsoft.Devices/DeviceProvisioningServices](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/deviceprovisioningservices/resource-manager/Microsoft.Devices/DeviceProvisioningServices) · [Microsoft.Devices/DeviceProvisioningServices/ProvisioningServiceDescription.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/deviceprovisioningservices/resource-manager/Microsoft.Devices/DeviceProvisioningServices/ProvisioningServiceDescription.tsp#L13) · **Bicep folder:** [deviceprovisioningservices](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/deviceprovisioningservices)
- **Verdict:** Bicep emitter mapping (metadata sufficient) — Bicep emitter mapping or filter rule; the metadata is sufficient.
- **Bicep api-versions:** 2025-02-01-preview, 2026-03-01-preview, 2026-06-01-preview, 2026-08-31, 2026-11-01
- **Problem:** typespec-only resource (Tracked; ops: read)
- **Fix:** Filter: Bicep emits a GET-only type only when the GET response schema is an ARM resource (x-ms-azure-resource). Operation-status / utility GETs modeled as resources should be excluded (or remodeled as non-resource operations).
- **Sources:** [Microsoft.Devices/DeviceProvisioningServices/ProvisioningServiceDescription.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/deviceprovisioningservices/resource-manager/Microsoft.Devices/DeviceProvisioningServices/ProvisioningServiceDescription.tsp#L13)

<a id="generator-function-owner"></a>
## Action attached to an ancestor resource (path has an unmodeled resource) (1)

<a id="generator-function-owner-2"></a>
#### 2. `Microsoft.Devices/provisioningServices/keys`

- **Fix type:** [Action attached to an ancestor resource (path has an unmodeled resource)](../fix-guide.md#generator-function-owner) · size 🟡 moderate
- **TypeSpec:** [deviceprovisioningservices/resource-manager/Microsoft.Devices/DeviceProvisioningServices](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/deviceprovisioningservices/resource-manager/Microsoft.Devices/DeviceProvisioningServices) · [Microsoft.Devices/DeviceProvisioningServices/ProvisioningServiceDescription.tsp:197](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/deviceprovisioningservices/resource-manager/Microsoft.Devices/DeviceProvisioningServices/ProvisioningServiceDescription.tsp#L197) · **Bicep folder:** [deviceprovisioningservices](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/deviceprovisioningservices)
- **Verdict:** TypeSpec encoding (API-neutral) — The action is attached to an ancestor resource; Bicep attaches it to the type parsed from the action path, which TypeSpec does not model as a resource. · cause: Action path has resource segments between the decorated resource and the action (proposed: action-path-matches-resource)
  - POST `Microsoft.Devices/provisioningServices/{provisioningServiceName}/keys/{keyName}/listkeys` is an action on `ProvisioningServiceDescription` (`Microsoft.Devices/provisioningServices/{provisioningServiceName}`), but the action path has extra segments `/keys/{keyName}` that are not modeled as a resource.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2025-02-01-preview, 2026-03-01-preview, 2026-06-01-preview, 2026-08-31, 2026-11-01
- **Problem:** Bicep function `listkeys` on `Microsoft.Devices/provisioningServices/keys`: the POST exists in TypeSpec but is an action on `Microsoft.Devices/provisioningServices`.
- **Fix:** Generator mapping: attach Bicep functions to the type parsed from the action's path (`Microsoft.Devices/provisioningServices/keys`, not a Bicep resource), not to the resource whose interface declares the action (`Microsoft.Devices/provisioningServices`).
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Devices/provisioningServices/{provisioningServiceName}/keys/{keyName}/listkeys` — `listKeysForKeyName` ([Microsoft.Devices/DeviceProvisioningServices/ProvisioningServiceDescription.tsp:197](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/deviceprovisioningservices/resource-manager/Microsoft.Devices/DeviceProvisioningServices/ProvisioningServiceDescription.tsp#L197)), resolved as `Microsoft.Devices/provisioningServices`
- **Bicep:** [deviceprovisioningservices/microsoft.devices/2025-02-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/deviceprovisioningservices/microsoft.devices/2025-02-01-preview/types.md) · [deviceprovisioningservices/microsoft.devices/2026-03-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/deviceprovisioningservices/microsoft.devices/2026-03-01-preview/types.md) · [deviceprovisioningservices/microsoft.devices/2026-06-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/deviceprovisioningservices/microsoft.devices/2026-06-01-preview/types.md) · [deviceprovisioningservices/microsoft.devices/2026-08-31](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/deviceprovisioningservices/microsoft.devices/2026-08-31/types.md) · [deviceprovisioningservices/microsoft.devices/2026-11-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/deviceprovisioningservices/microsoft.devices/2026-11-01/types.md)

<a id="version-not-in-typespec"></a>
## Bicep api-versions not in TypeSpec (1)

<a id="version-not-in-typespec-3"></a>
#### 3. Bicep api-versions not in TypeSpec

- **Fix type:** [Bicep api-versions not in TypeSpec](../fix-guide.md#version-not-in-typespec) · size —
- **TypeSpec:** [deviceprovisioningservices/resource-manager/Microsoft.Devices/DeviceProvisioningServices](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/deviceprovisioningservices/resource-manager/Microsoft.Devices/DeviceProvisioningServices) · **Bicep folder:** [deviceprovisioningservices](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/deviceprovisioningservices)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2017-08-21-preview, 2017-11-15, 2018-01-22, 2020-01-01, 2020-03-01, 2020-09-01-preview, 2021-10-15, 2022-02-05, 2022-12-12, 2023-03-01-preview
- **Problem:** 10/15 bicep api-versions have no TypeSpec version: 2017-08-21-preview, 2017-11-15, 2018-01-22, 2020-01-01, 2020-03-01, 2020-09-01-preview, 2021-10-15, 2022-02-05, 2022-12-12, 2023-03-01-preview
- **Fix:** None in TypeSpec: these versions remain swagger-generated (hybrid generation).
