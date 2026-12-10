# iothub › Microsoft.Devices/IoTHub

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/iothub/resource-manager/Microsoft.Devices/IoTHub](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/iothub/resource-manager/Microsoft.Devices/IoTHub)
- **Bicep folders:** `iothub`
- **TypeSpec issues:** 3 (3 needing work) · **complexity:** 🟡 moderate · **via PORO:** 0 fixed, 0 related, 0 rule gap · **Bicep-specific:** 3
- **Other issues (library, emitter, missing resources; no spec change):** 2

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [TypeSpec-only resources removed by a clear filter rule](#generator-filter) | 1 | — |
| [Action attached to an ancestor resource (path has an unmodeled resource)](#generator-function-owner) | 3 | 🟡 moderate |
| [Bicep api-versions not in TypeSpec](#version-not-in-typespec) | 1 | — |

<a id="generator-filter"></a>
## TypeSpec-only resources removed by a clear filter rule (1)

<a id="generator-filter-1"></a>
#### 1. `Microsoft.Devices/IotHubs/jobs`

- **Fix type:** [TypeSpec-only resources removed by a clear filter rule](../fix-guide.md#generator-filter) · size —
- **TypeSpec:** [iothub/resource-manager/Microsoft.Devices/IoTHub](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/iothub/resource-manager/Microsoft.Devices/IoTHub) · [Microsoft.Devices/IoTHub/IotHubDescription.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L13) · **Bicep folder:** [iothub](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/iothub)
- **Verdict:** Bicep emitter mapping (metadata sufficient) — Bicep emitter mapping or filter rule; the metadata is sufficient.
- **Bicep api-versions:** 2026-03-01-preview, 2026-05-01-preview, 2026-10-01-preview, 2026-11-01
- **Problem:** typespec-only resource (Tracked; ops: read)
- **Fix:** Filter: Bicep emits a GET-only type only when the GET response schema is an ARM resource (x-ms-azure-resource). Operation-status / utility GETs modeled as resources should be excluded (or remodeled as non-resource operations).
- **Sources:** [Microsoft.Devices/IoTHub/IotHubDescription.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L13)

<a id="generator-function-owner"></a>
## Action attached to an ancestor resource (path has an unmodeled resource) (3)

<a id="generator-function-owner-2"></a>
#### 2. `Microsoft.Devices/IotHubs/IotHubKeys`

- **Fix type:** [Action attached to an ancestor resource (path has an unmodeled resource)](../fix-guide.md#generator-function-owner) · size 🟡 moderate
- **TypeSpec:** [iothub/resource-manager/Microsoft.Devices/IoTHub](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/iothub/resource-manager/Microsoft.Devices/IoTHub) · [Microsoft.Devices/IoTHub/IotHubDescription.tsp:273](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L273) · **Bicep folder:** [iothub](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/iothub)
- **Verdict:** TypeSpec encoding (API-neutral) — The action is attached to an ancestor resource; Bicep attaches it to the type parsed from the action path, which TypeSpec does not model as a resource. · cause: Action path has resource segments between the decorated resource and the action (proposed: action-path-matches-resource)
  - POST `Microsoft.Devices/IotHubs/{resourceName}/IotHubKeys/{keyName}/listkeys` is an action on `IotHubDescription` (`Microsoft.Devices/IotHubs/{resourceName}`), but the action path has extra segments `/IotHubKeys/{keyName}` that are not modeled as a resource.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2026-03-01-preview, 2026-05-01-preview, 2026-10-01-preview, 2026-11-01
- **Problem:** Bicep function `listkeys` on `Microsoft.Devices/IotHubs/IotHubKeys`: the POST exists in TypeSpec but is an action on `Microsoft.Devices/IotHubs`.
- **Fix:** Generator mapping: attach Bicep functions to the type parsed from the action's path (`Microsoft.Devices/IotHubs/IotHubKeys`, not a Bicep resource), not to the resource whose interface declares the action (`Microsoft.Devices/IotHubs`).
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Devices/IotHubs/{resourceName}/IotHubKeys/{keyName}/listkeys` — `getKeysForKeyName` ([Microsoft.Devices/IoTHub/IotHubDescription.tsp:273](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L273)), resolved as `Microsoft.Devices/IotHubs`
- **Bicep:** [iothub/microsoft.devices/2026-03-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/iothub/microsoft.devices/2026-03-01-preview/types.md) · [iothub/microsoft.devices/2026-05-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/iothub/microsoft.devices/2026-05-01-preview/types.md) · [iothub/microsoft.devices/2026-10-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/iothub/microsoft.devices/2026-10-01-preview/types.md) · [iothub/microsoft.devices/2026-11-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/iothub/microsoft.devices/2026-11-01/types.md)

<a id="generator-function-owner-3"></a>
#### 3. `Microsoft.Devices/IotHubs/routing`

- **Fix type:** [Action attached to an ancestor resource (path has an unmodeled resource)](../fix-guide.md#generator-function-owner) · size 🟡 moderate
- **TypeSpec:** [iothub/resource-manager/Microsoft.Devices/IoTHub](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/iothub/resource-manager/Microsoft.Devices/IoTHub) · [Microsoft.Devices/IoTHub/IotHubDescription.tsp:233](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L233) · **Bicep folder:** [iothub](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/iothub)
- **Verdict:** TypeSpec encoding (API-neutral) — The action is attached to an ancestor resource; Bicep attaches it to the type parsed from the action path, which TypeSpec does not model as a resource. · cause: Action path has resource segments between the decorated resource and the action (proposed: action-path-matches-resource)
  - POST `Microsoft.Devices/IotHubs/{iotHubName}/routing/routes/$testall` is an action on `IotHubDescription` (`Microsoft.Devices/IotHubs/{resourceName}`), but the action path has extra segments `/routing/routes` that are not modeled as a resource.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2026-03-01-preview, 2026-05-01-preview, 2026-10-01-preview, 2026-11-01
- **Problem:** Bicep function `$testall` on `Microsoft.Devices/IotHubs/routing`: the POST exists in TypeSpec but is an action on `Microsoft.Devices/IotHubs`.
- **Fix:** Generator mapping: attach Bicep functions to the type parsed from the action's path (`Microsoft.Devices/IotHubs/routing`, not a Bicep resource), not to the resource whose interface declares the action (`Microsoft.Devices/IotHubs`).
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Devices/IotHubs/{iotHubName}/routing/routes/$testall` — `testAllRoutes` ([Microsoft.Devices/IoTHub/IotHubDescription.tsp:233](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L233)), resolved as `Microsoft.Devices/IotHubs`
- **Bicep:** [iothub/microsoft.devices/2026-03-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/iothub/microsoft.devices/2026-03-01-preview/types.md) · [iothub/microsoft.devices/2026-05-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/iothub/microsoft.devices/2026-05-01-preview/types.md) · [iothub/microsoft.devices/2026-10-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/iothub/microsoft.devices/2026-10-01-preview/types.md) · [iothub/microsoft.devices/2026-11-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/iothub/microsoft.devices/2026-11-01/types.md)

<a id="generator-function-owner-4"></a>
#### 4. `Microsoft.Devices/IotHubs/routing`

- **Fix type:** [Action attached to an ancestor resource (path has an unmodeled resource)](../fix-guide.md#generator-function-owner) · size 🟡 moderate
- **TypeSpec:** [iothub/resource-manager/Microsoft.Devices/IoTHub](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/iothub/resource-manager/Microsoft.Devices/IoTHub) · [Microsoft.Devices/IoTHub/IotHubDescription.tsp:246](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L246) · **Bicep folder:** [iothub](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/iothub)
- **Verdict:** TypeSpec encoding (API-neutral) — The action is attached to an ancestor resource; Bicep attaches it to the type parsed from the action path, which TypeSpec does not model as a resource. · cause: Action path has resource segments between the decorated resource and the action (proposed: action-path-matches-resource)
  - POST `Microsoft.Devices/IotHubs/{iotHubName}/routing/routes/$testnew` is an action on `IotHubDescription` (`Microsoft.Devices/IotHubs/{resourceName}`), but the action path has extra segments `/routing/routes` that are not modeled as a resource.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2026-03-01-preview, 2026-05-01-preview, 2026-10-01-preview, 2026-11-01
- **Problem:** Bicep function `$testnew` on `Microsoft.Devices/IotHubs/routing`: the POST exists in TypeSpec but is an action on `Microsoft.Devices/IotHubs`.
- **Fix:** Generator mapping: attach Bicep functions to the type parsed from the action's path (`Microsoft.Devices/IotHubs/routing`, not a Bicep resource), not to the resource whose interface declares the action (`Microsoft.Devices/IotHubs`).
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Devices/IotHubs/{iotHubName}/routing/routes/$testnew` — `testRoute` ([Microsoft.Devices/IoTHub/IotHubDescription.tsp:246](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L246)), resolved as `Microsoft.Devices/IotHubs`
- **Bicep:** [iothub/microsoft.devices/2026-03-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/iothub/microsoft.devices/2026-03-01-preview/types.md) · [iothub/microsoft.devices/2026-05-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/iothub/microsoft.devices/2026-05-01-preview/types.md) · [iothub/microsoft.devices/2026-10-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/iothub/microsoft.devices/2026-10-01-preview/types.md) · [iothub/microsoft.devices/2026-11-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/iothub/microsoft.devices/2026-11-01/types.md)

<a id="version-not-in-typespec"></a>
## Bicep api-versions not in TypeSpec (1)

<a id="version-not-in-typespec-5"></a>
#### 5. Bicep api-versions not in TypeSpec

- **Fix type:** [Bicep api-versions not in TypeSpec](../fix-guide.md#version-not-in-typespec) · size —
- **TypeSpec:** [iothub/resource-manager/Microsoft.Devices/IoTHub](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/iothub/resource-manager/Microsoft.Devices/IoTHub) · **Bicep folder:** [iothub](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/iothub)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2016-02-03, 2017-01-19, 2017-07-01, 2018-01-22, 2018-04-01, 2018-12-01-preview, 2019-03-22, 2019-03-22-preview, 2019-07-01-preview, 2019-11-04, 2020-03-01, 2020-04-01, 2020-06-15, 2020-07-10-preview, 2020-08-01, 2020-08-31, 2020-08-31-preview, 2021-02-01-preview, 2021-03-03-preview, 2021-03-31, 2021-07-01, 2021-07-01-preview, 2021-07-02, 2021-07-02-preview, 2022-04-30-preview, 2022-11-15-preview, 2023-06-30, 2023-06-30-preview, 2025-08-01-preview
- **Problem:** 29/33 bicep api-versions have no TypeSpec version: 2016-02-03, 2017-01-19, 2017-07-01, 2018-01-22, 2018-04-01, 2018-12-01-preview, 2019-03-22, 2019-03-22-preview, 2019-07-01-preview, 2019-11-04, 2020-03-01, 2020-04-01, 2020-06-15, 2020-07-10-preview, 2020-08-01, 2020-08-31, 2020-08-31-preview, 2021-02-01-preview, 2021-03-03-preview, 2021-03-31, 2021-07-01, 2021-07-01-preview, 2021-07-02, 2021-07-02-preview, 2022-04-30-preview, 2022-11-15-preview, 2023-06-30, 2023-06-30-preview, 2025-08-01-preview
- **Fix:** None in TypeSpec: these versions remain swagger-generated (hybrid generation).
