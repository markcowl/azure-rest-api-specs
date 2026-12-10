# iothub › Microsoft.Devices/IoTHub

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/iothub/resource-manager/Microsoft.Devices/IoTHub](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/iothub/resource-manager/Microsoft.Devices/IoTHub)
- **Bicep folders:** `iothub`
- **TypeSpec issues:** 3 (3 needing work) · **complexity:** 🟡 moderate · **via PORO:** 0 fixed, 0 related, 0 rule gap · **Bicep-specific:** 3

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Action attached to an ancestor resource (path has an unmodeled resource)](#generator-function-owner) | 3 | 🟡 moderate |

<a id="generator-function-owner"></a>
## Action attached to an ancestor resource (path has an unmodeled resource) (3)

<a id="generator-function-owner-1"></a>
#### 1. `Microsoft.Devices/IotHubs/IotHubKeys`

- **Fix type:** [Action attached to an ancestor resource (path has an unmodeled resource)](../fix-guide.md#generator-function-owner) · size 🟡 moderate
- **Verdict:** TypeSpec encoding (API-neutral) — The action is attached to an ancestor resource; Bicep attaches it to the type parsed from the action path, which TypeSpec does not model as a resource. · cause: Operation attached to a resource whose instance path does not prefix the operation path (PORO `wrong-resource` (#5842, #6198))
  - POST `Microsoft.Devices/IotHubs/{resourceName}/IotHubKeys/{keyName}/listkeys` is attached to `IotHubDescription`, whose instance path `Microsoft.Devices/IotHubs/{resourceName}/jobs/{jobId}` does not prefix the operation path.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2026-03-01-preview, 2026-05-01-preview, 2026-10-01-preview, 2026-11-01
- **Problem:** Bicep function `listkeys` on `Microsoft.Devices/IotHubs/IotHubKeys`: the POST exists in TypeSpec but is an action on `Microsoft.Devices/IotHubs`.
- **Fix:** Generator mapping: attach Bicep functions to the type parsed from the action's path (`Microsoft.Devices/IotHubs/IotHubKeys`, not a Bicep resource), not to the resource whose interface declares the action (`Microsoft.Devices/IotHubs`).
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Devices/IotHubs/{resourceName}/IotHubKeys/{keyName}/listkeys` — `getKeysForKeyName` ([Microsoft.Devices/IoTHub/IotHubDescription.tsp:273](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L273)), resolved as `Microsoft.Devices/IotHubs`
- **Bicep:** [iothub/microsoft.devices/2026-03-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/iothub/microsoft.devices/2026-03-01-preview/types.md) · [iothub/microsoft.devices/2026-05-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/iothub/microsoft.devices/2026-05-01-preview/types.md) · [iothub/microsoft.devices/2026-10-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/iothub/microsoft.devices/2026-10-01-preview/types.md) · [iothub/microsoft.devices/2026-11-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/iothub/microsoft.devices/2026-11-01/types.md)

<a id="generator-function-owner-2"></a>
#### 2. `Microsoft.Devices/IotHubs/routing`

- **Fix type:** [Action attached to an ancestor resource (path has an unmodeled resource)](../fix-guide.md#generator-function-owner) · size 🟡 moderate
- **Verdict:** TypeSpec encoding (API-neutral) — The action is attached to an ancestor resource; Bicep attaches it to the type parsed from the action path, which TypeSpec does not model as a resource. · cause: Operation has no ARM operation decorator (PORO `no-operation-decorator` (#5842))
  - POST `Microsoft.Devices/IotHubs/{iotHubName}/routing/routes/$testall` (`testAllRoutes`) has no ARM operation decorator (only `@armOperationRoute`) although its interface is `@armResourceOperations`.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2026-03-01-preview, 2026-05-01-preview, 2026-10-01-preview, 2026-11-01
- **Problem:** Bicep function `$testall` on `Microsoft.Devices/IotHubs/routing`: the POST exists in TypeSpec but is an action on `Microsoft.Devices/IotHubs`.
- **Fix:** Generator mapping: attach Bicep functions to the type parsed from the action's path (`Microsoft.Devices/IotHubs/routing`, not a Bicep resource), not to the resource whose interface declares the action (`Microsoft.Devices/IotHubs`).
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Devices/IotHubs/{iotHubName}/routing/routes/$testall` — `testAllRoutes` ([Microsoft.Devices/IoTHub/IotHubDescription.tsp:233](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L233)), resolved as `Microsoft.Devices/IotHubs`
- **Bicep:** [iothub/microsoft.devices/2026-03-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/iothub/microsoft.devices/2026-03-01-preview/types.md) · [iothub/microsoft.devices/2026-05-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/iothub/microsoft.devices/2026-05-01-preview/types.md) · [iothub/microsoft.devices/2026-10-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/iothub/microsoft.devices/2026-10-01-preview/types.md) · [iothub/microsoft.devices/2026-11-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/iothub/microsoft.devices/2026-11-01/types.md)

<a id="generator-function-owner-3"></a>
#### 3. `Microsoft.Devices/IotHubs/routing`

- **Fix type:** [Action attached to an ancestor resource (path has an unmodeled resource)](../fix-guide.md#generator-function-owner) · size 🟡 moderate
- **Verdict:** TypeSpec encoding (API-neutral) — The action is attached to an ancestor resource; Bicep attaches it to the type parsed from the action path, which TypeSpec does not model as a resource. · cause: Operation has no ARM operation decorator (PORO `no-operation-decorator` (#5842))
  - POST `Microsoft.Devices/IotHubs/{iotHubName}/routing/routes/$testnew` (`testRoute`) has no ARM operation decorator (only `@armOperationRoute`) although its interface is `@armResourceOperations`.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2026-03-01-preview, 2026-05-01-preview, 2026-10-01-preview, 2026-11-01
- **Problem:** Bicep function `$testnew` on `Microsoft.Devices/IotHubs/routing`: the POST exists in TypeSpec but is an action on `Microsoft.Devices/IotHubs`.
- **Fix:** Generator mapping: attach Bicep functions to the type parsed from the action's path (`Microsoft.Devices/IotHubs/routing`, not a Bicep resource), not to the resource whose interface declares the action (`Microsoft.Devices/IotHubs`).
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Devices/IotHubs/{iotHubName}/routing/routes/$testnew` — `testRoute` ([Microsoft.Devices/IoTHub/IotHubDescription.tsp:246](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L246)), resolved as `Microsoft.Devices/IotHubs`
- **Bicep:** [iothub/microsoft.devices/2026-03-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/iothub/microsoft.devices/2026-03-01-preview/types.md) · [iothub/microsoft.devices/2026-05-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/iothub/microsoft.devices/2026-05-01-preview/types.md) · [iothub/microsoft.devices/2026-10-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/iothub/microsoft.devices/2026-10-01-preview/types.md) · [iothub/microsoft.devices/2026-11-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/iothub/microsoft.devices/2026-11-01/types.md)
