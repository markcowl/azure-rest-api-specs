# appconfiguration › Microsoft.AppConfiguration/AppConfiguration

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration)
- **Bicep folders:** `appconfiguration`
- **TypeSpec issues:** 3 (2 needing work) · **complexity:** 🟢 simple · **via PORO:** 3 fixed, 0 related, 0 rule gap · **Bicep-specific:** 0
- **Other issues (library, emitter, missing resources; no spec change):** 1

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Register an unregistered resource](#register-resource) | 2 | 🟢 simple |
| [Resource action fixed by registering its resource (no extra work)](#fixed-by-registration) | 1 | — |
| [Bicep api-versions not in TypeSpec](#version-not-in-typespec) | 1 | — |

<a id="register-resource"></a>
## Register an unregistered resource (2)

<a id="register-resource-1"></a>
#### 1. `Microsoft.AppConfiguration/configurationStores/networkSecurityPerimeterConfigurations`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · size 🟢 simple
- **TypeSpec:** [appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration) · [Microsoft.AppConfiguration/AppConfiguration/NetworkSecurityPerimeterConfigurations.tsp:32](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration/NetworkSecurityPerimeterConfigurations.tsp#L32) · **Bicep folder:** [appconfiguration](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/appconfiguration)
- **Verdict:** TypeSpec encoding (API-neutral) — API-neutral resource registration / model association (see the fix). · cause: Resource registration (see the fix type) (PORO `unregistered-resource` (#5842))
- **PORO:** ✅ fixed by resolving a PORO violation
- **Bicep api-versions:** 2025-08-01-preview
- **Problem:** TypeSpec declares GET `get` for `Microsoft.AppConfiguration/configurationStores/networkSecurityPerimeterConfigurations`, but as not attached to any resource; resolveArmResources returns no resource of this type.
- **Fix:** Register the response model as an ARM resource and declare these operations with ARM resource operation templates on its interface; the model already declares `@segment("networkSecurityPerimeterConfigurations")` ✓ (see registration details).
- **Registration details:**
  - Resource model: `Microsoft.AppConfiguration.NetworkSecurityPerimeterConfiguration` ([Microsoft.AppConfiguration/AppConfiguration/NetworkSecurityPerimeterConfigurations.tsp:16](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration/NetworkSecurityPerimeterConfigurations.tsp#L16))
  - Base: ProxyResource; resource-group scoped
  - Type segment: the model already declares `networkSecurityPerimeterConfigurations`, which matches Bicep ✓
  - Key: the model already declares `networkSecurityPerimeterConfigurationName`, matching the path parameter ✓
  - Parent: model already declares `@parentResource(ConfigurationStore)` (`Microsoft.AppConfiguration/configurationStores`) ✓
  - Bicep scopes: readable ResourceGroup; writable None
- **provider-or-resource-operation:** **Yes** — Yes, if resolved by registering the resource; the model already declares `@segment("networkSecurityPerimeterConfigurations")` ✓.
  - [PORO-7C5EA4DFEAC862B8](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration/NetworkSecurityPerimeterConfigurations.tsp#L37) `unregistered-resource` on GET `listByConfigurationStore`
  - [PORO-8A27655B03F51D03](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration/NetworkSecurityPerimeterConfigurations.tsp#L32) `unregistered-resource` on GET `get`
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppConfiguration/configurationStores/{configStoreName}/networkSecurityPerimeterConfigurations/{networkSecurityPerimeterConfigurationName}` — `get` ([Microsoft.AppConfiguration/AppConfiguration/NetworkSecurityPerimeterConfigurations.tsp:32](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration/NetworkSecurityPerimeterConfigurations.tsp#L32)), resolved as **not in resolver output**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppConfiguration/configurationStores/{configStoreName}/networkSecurityPerimeterConfigurations` — `listByConfigurationStore` ([Microsoft.AppConfiguration/AppConfiguration/NetworkSecurityPerimeterConfigurations.tsp:37](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration/NetworkSecurityPerimeterConfigurations.tsp#L37)), resolved as **not in resolver output**
- **Bicep:** [appconfiguration/microsoft.appconfiguration/2025-08-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/appconfiguration/microsoft.appconfiguration/2025-08-01-preview/types.md)

<a id="register-resource-2"></a>
#### 2. `Microsoft.AppConfiguration/configurationStores/snapshots`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · size 🟢 simple
- **TypeSpec:** [appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration) · [Microsoft.AppConfiguration/AppConfiguration/Snapshot.tsp:40](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration/Snapshot.tsp#L40) · **Bicep folder:** [appconfiguration](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/appconfiguration)
- **Verdict:** TypeSpec encoding (API-neutral) — API-neutral resource registration / model association (see the fix). · cause: Resource registration (see the fix type) (PORO `unregistered-resource` (#5842))
- **PORO:** ✅ fixed by resolving a PORO violation
- **Bicep api-versions:** 2025-02-01-preview, 2025-06-01-preview, 2025-08-01-preview
- **Problem:** TypeSpec declares GET `get`, PUT `create` for `Microsoft.AppConfiguration/configurationStores/snapshots`, but as not attached to any resource; resolveArmResources returns no resource of this type.
- **Fix:** Register the response model as an ARM resource and declare these operations with ARM resource operation templates on its interface; the model already declares `@segment("snapshots")` ✓ (see registration details).
- **Registration details:**
  - Resource model: `Microsoft.AppConfiguration.Snapshot` ([Microsoft.AppConfiguration/AppConfiguration/Snapshot.tsp:22](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration/Snapshot.tsp#L22))
  - Base: ProxyResource; resource-group scoped
  - Type segment: the model already declares `snapshots`, which matches Bicep ✓
  - Key: the model already declares `snapshotName`, matching the path parameter ✓
  - Parent: model already declares `@parentResource(ConfigurationStore)` (`Microsoft.AppConfiguration/configurationStores`) ✓
  - Bicep scopes: readable ResourceGroup; writable ResourceGroup
- **provider-or-resource-operation:** **Yes** — Yes, if resolved by registering the resource; the model already declares `@segment("snapshots")` ✓.
  - [PORO-4AC0D5733669A61D](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration/Snapshot.tsp#L40) `unregistered-resource` on GET `get`
  - [PORO-9E3BE175B909EE79](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration/Snapshot.tsp#L45) `unregistered-resource` on PUT `create`
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppConfiguration/configurationStores/{configStoreName}/snapshots/{snapshotName}` — `get` ([Microsoft.AppConfiguration/AppConfiguration/Snapshot.tsp:40](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration/Snapshot.tsp#L40)), resolved as **not in resolver output**
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppConfiguration/configurationStores/{configStoreName}/snapshots/{snapshotName}` — `create` ([Microsoft.AppConfiguration/AppConfiguration/Snapshot.tsp:45](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration/Snapshot.tsp#L45)), resolved as **not in resolver output**
- **Bicep:** [appconfiguration/microsoft.appconfiguration/2025-02-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/appconfiguration/microsoft.appconfiguration/2025-02-01-preview/types.md) · [appconfiguration/microsoft.appconfiguration/2025-06-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/appconfiguration/microsoft.appconfiguration/2025-06-01-preview/types.md) · [appconfiguration/microsoft.appconfiguration/2025-08-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/appconfiguration/microsoft.appconfiguration/2025-08-01-preview/types.md)

<a id="fixed-by-registration"></a>
## Resource action fixed by registering its resource (no extra work) (1)

<a id="fixed-by-registration-3"></a>
#### 3. `Microsoft.AppConfiguration/configurationStores/networkSecurityPerimeterConfigurations`

- **Fix type:** [Resource action fixed by registering its resource (no extra work)](../fix-guide.md#fixed-by-registration) · size —
- **TypeSpec:** [appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration) · [Microsoft.AppConfiguration/AppConfiguration/NetworkSecurityPerimeterConfigurations.tsp:42](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration/NetworkSecurityPerimeterConfigurations.tsp#L42) · **Bicep folder:** [appconfiguration](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/appconfiguration)
- **Verdict:** No work — Fixed by the resource's register-resource issue.
  - Fixed by the register-resource issue for `Microsoft.AppConfiguration/configurationStores/networkSecurityPerimeterConfigurations`: the POST(s) already sit on the same interface as its GET/PUT, so once that interface is the `@armResourceOperations` interface of the registered model they become resource actions (use `ArmResourceActionSync<>` if they are plain operations).
- **PORO:** ✅ fixed by resolving a PORO violation
- **Bicep api-versions:** 2025-08-01-preview
- **Problem:** Bicep function `reconcile` on `Microsoft.AppConfiguration/configurationStores/networkSecurityPerimeterConfigurations`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Fixed by the register-resource issue for `Microsoft.AppConfiguration/configurationStores/networkSecurityPerimeterConfigurations`: the POST(s) already sit on the same interface as its GET/PUT, so once that interface is the `@armResourceOperations` interface of the registered model they become resource actions (use `ArmResourceActionSync<>` if they are plain operations).
- **provider-or-resource-operation:** **Yes** — Yes: resolving it by declaring `reconcile` as a resource action on `Microsoft.AppConfiguration/configurationStores/networkSecurityPerimeterConfigurations` (`ArmResourceActionSync<>`; the action name defaults to the operation name, so keep `@action("reconcile")` if they differ) - this also requires registering `Microsoft.AppConfiguration/configurationStores/networkSecurityPerimeterConfigurations` (see the register-resource issue) yields function `reconcile`.
  - [PORO-0157BCEB6679B831](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration/NetworkSecurityPerimeterConfigurations.tsp#L42) `unregistered-resource` on POST `reconcile`
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppConfiguration/configurationStores/{configStoreName}/networkSecurityPerimeterConfigurations/{networkSecurityPerimeterConfigurationName}/reconcile` — `reconcile` ([Microsoft.AppConfiguration/AppConfiguration/NetworkSecurityPerimeterConfigurations.tsp:42](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration/NetworkSecurityPerimeterConfigurations.tsp#L42)), resolved as **not in resolver output**
- **Bicep:** [appconfiguration/microsoft.appconfiguration/2025-08-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/appconfiguration/microsoft.appconfiguration/2025-08-01-preview/types.md)

<a id="version-not-in-typespec"></a>
## Bicep api-versions not in TypeSpec (1)

<a id="version-not-in-typespec-4"></a>
#### 4. Bicep api-versions not in TypeSpec

- **Fix type:** [Bicep api-versions not in TypeSpec](../fix-guide.md#version-not-in-typespec) · size —
- **TypeSpec:** [appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/appconfiguration/resource-manager/Microsoft.AppConfiguration/AppConfiguration) · **Bicep folder:** [appconfiguration](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/appconfiguration)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2019-02-01-preview, 2019-10-01, 2019-11-01-preview, 2020-06-01, 2020-07-01-preview, 2021-03-01-preview, 2021-10-01-preview, 2022-03-01-preview, 2022-05-01, 2023-03-01, 2023-08-01-preview, 2023-09-01-preview, 2024-05-01, 2024-06-01, 2024-06-15-preview
- **Problem:** 15/18 bicep api-versions have no TypeSpec version: 2019-02-01-preview, 2019-10-01, 2019-11-01-preview, 2020-06-01, 2020-07-01-preview, 2021-03-01-preview, 2021-10-01-preview, 2022-03-01-preview, 2022-05-01, 2023-03-01, 2023-08-01-preview, 2023-09-01-preview, 2024-05-01, 2024-06-01, 2024-06-15-preview
- **Fix:** None in TypeSpec: these versions remain swagger-generated (hybrid generation).
