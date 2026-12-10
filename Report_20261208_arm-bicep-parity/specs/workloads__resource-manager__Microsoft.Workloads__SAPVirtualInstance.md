# workloads › Microsoft.Workloads/SAPVirtualInstance

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/workloads/resource-manager/Microsoft.Workloads/SAPVirtualInstance](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/workloads/resource-manager/Microsoft.Workloads/SAPVirtualInstance)
- **Bicep folders:** `workloads_3`, `workloads_5`
- **TypeSpec issues:** 4 (4 needing work) · **complexity:** 🟢 simple · **via PORO:** 0 fixed, 4 related, 0 rule gap · **Bicep-specific:** 0
- **Other issues (library, emitter, missing resources; no spec change):** 1

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [list* function not a resource action](#list-function) | 4 | 🟢 simple |
| [Bicep api-versions not in TypeSpec](#version-not-in-typespec) | 1 | — |

<a id="list-function"></a>
## list* function not a resource action (4)

<a id="list-function-1"></a>
#### 1. `Microsoft.Workloads/locations/sapVirtualInstanceMetadata`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · size 🟢 simple
- **TypeSpec:** [workloads/resource-manager/Microsoft.Workloads/SAPVirtualInstance](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/workloads/resource-manager/Microsoft.Workloads/SAPVirtualInstance) · [Microsoft.Workloads/SAPVirtualInstance/SAPVirtualInstance.tsp:134](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/workloads/resource-manager/Microsoft.Workloads/SAPVirtualInstance/SAPVirtualInstance.tsp#L134) · **Bicep folder:** [workloads_3](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/workloads_3)
- **Verdict:** TypeSpec encoding (API-neutral) — Operation's resource model is not a registered ARM resource · cause: Operation's resource model is not a registered ARM resource (PORO `unregistered-resource` (#5842))
  - POST `Microsoft.Workloads/locations/{location}/sapVirtualInstanceMetadata/default/getAvailabilityZoneDetails` names `SubscriptionLocationResource` as its resource, which is not a registered ARM resource in this project.
- **PORO:** ❔ related PORO violation, effect unknown
- **Bicep api-versions:** 2024-09-01
- **Problem:** Bicep function `getAvailabilityZoneDetails` on `Microsoft.Workloads/locations/sapVirtualInstanceMetadata`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Declare the POST on `Microsoft.Workloads/locations/sapVirtualInstanceMetadata`'s `@armResourceOperations` interface with `ArmResourceActionSync<>` (or `@armResourceAction`) so it becomes a resource action.
- **provider-or-resource-operation:** **Unknown** — Unknown: `Microsoft.Workloads/locations/sapVirtualInstanceMetadata` is not a Bicep resource in these versions, so even as a resource action on `Microsoft.Workloads/locations/sapVirtualInstanceMetadata` the generator would need the generator-function-owner rule (attach functions by path type) to emit `getAvailabilityZoneDetails`.
  - [PORO-B4CAC7F4F1C0FB9F](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/workloads/resource-manager/Microsoft.Workloads/SAPVirtualInstance/SAPVirtualInstance.tsp#L134) `unregistered-resource` on POST `getAvailabilityZoneDetails`
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/providers/Microsoft.Workloads/locations/{location}/sapVirtualInstanceMetadata/default/getAvailabilityZoneDetails` — `getAvailabilityZoneDetails` ([Microsoft.Workloads/SAPVirtualInstance/SAPVirtualInstance.tsp:134](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/workloads/resource-manager/Microsoft.Workloads/SAPVirtualInstance/SAPVirtualInstance.tsp#L134)), resolved as **not in resolver output**
- **Bicep:** [workloads_3/microsoft.workloads/2024-09-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/workloads_3/microsoft.workloads/2024-09-01/types.md)

<a id="list-function-2"></a>
#### 2. `Microsoft.Workloads/locations/sapVirtualInstanceMetadata`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · size 🟢 simple
- **TypeSpec:** [workloads/resource-manager/Microsoft.Workloads/SAPVirtualInstance](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/workloads/resource-manager/Microsoft.Workloads/SAPVirtualInstance) · [Microsoft.Workloads/SAPVirtualInstance/SAPVirtualInstance.tsp:116](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/workloads/resource-manager/Microsoft.Workloads/SAPVirtualInstance/SAPVirtualInstance.tsp#L116) · **Bicep folder:** [workloads_3](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/workloads_3)
- **Verdict:** TypeSpec encoding (API-neutral) — Operation's resource model is not a registered ARM resource · cause: Operation's resource model is not a registered ARM resource (PORO `unregistered-resource` (#5842))
  - POST `Microsoft.Workloads/locations/{location}/sapVirtualInstanceMetadata/default/getDiskConfigurations` names `SubscriptionLocationResource` as its resource, which is not a registered ARM resource in this project.
- **PORO:** ❔ related PORO violation, effect unknown
- **Bicep api-versions:** 2024-09-01
- **Problem:** Bicep function `getDiskConfigurations` on `Microsoft.Workloads/locations/sapVirtualInstanceMetadata`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Declare the POST on `Microsoft.Workloads/locations/sapVirtualInstanceMetadata`'s `@armResourceOperations` interface with `ArmResourceActionSync<>` (or `@armResourceAction`) so it becomes a resource action.
- **provider-or-resource-operation:** **Unknown** — Unknown: `Microsoft.Workloads/locations/sapVirtualInstanceMetadata` is not a Bicep resource in these versions, so even as a resource action on `Microsoft.Workloads/locations/sapVirtualInstanceMetadata` the generator would need the generator-function-owner rule (attach functions by path type) to emit `getDiskConfigurations`.
  - [PORO-8AD2B878ACEA0B8F](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/workloads/resource-manager/Microsoft.Workloads/SAPVirtualInstance/SAPVirtualInstance.tsp#L116) `unregistered-resource` on POST `getDiskConfigurations`
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/providers/Microsoft.Workloads/locations/{location}/sapVirtualInstanceMetadata/default/getDiskConfigurations` — `getDiskConfigurations` ([Microsoft.Workloads/SAPVirtualInstance/SAPVirtualInstance.tsp:116](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/workloads/resource-manager/Microsoft.Workloads/SAPVirtualInstance/SAPVirtualInstance.tsp#L116)), resolved as **not in resolver output**
- **Bicep:** [workloads_3/microsoft.workloads/2024-09-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/workloads_3/microsoft.workloads/2024-09-01/types.md)

<a id="list-function-3"></a>
#### 3. `Microsoft.Workloads/locations/sapVirtualInstanceMetadata`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · size 🟢 simple
- **TypeSpec:** [workloads/resource-manager/Microsoft.Workloads/SAPVirtualInstance](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/workloads/resource-manager/Microsoft.Workloads/SAPVirtualInstance) · [Microsoft.Workloads/SAPVirtualInstance/SAPVirtualInstance.tsp:98](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/workloads/resource-manager/Microsoft.Workloads/SAPVirtualInstance/SAPVirtualInstance.tsp#L98) · **Bicep folder:** [workloads_3](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/workloads_3)
- **Verdict:** TypeSpec encoding (API-neutral) — Operation's resource model is not a registered ARM resource · cause: Operation's resource model is not a registered ARM resource (PORO `unregistered-resource` (#5842))
  - POST `Microsoft.Workloads/locations/{location}/sapVirtualInstanceMetadata/default/getSapSupportedSku` names `SubscriptionLocationResource` as its resource, which is not a registered ARM resource in this project.
- **PORO:** ❔ related PORO violation, effect unknown
- **Bicep api-versions:** 2024-09-01
- **Problem:** Bicep function `getSapSupportedSku` on `Microsoft.Workloads/locations/sapVirtualInstanceMetadata`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Declare the POST on `Microsoft.Workloads/locations/sapVirtualInstanceMetadata`'s `@armResourceOperations` interface with `ArmResourceActionSync<>` (or `@armResourceAction`) so it becomes a resource action.
- **provider-or-resource-operation:** **Unknown** — Unknown: `Microsoft.Workloads/locations/sapVirtualInstanceMetadata` is not a Bicep resource in these versions, so even as a resource action on `Microsoft.Workloads/locations/sapVirtualInstanceMetadata` the generator would need the generator-function-owner rule (attach functions by path type) to emit `getSapSupportedSku`.
  - [PORO-058136EE43E664DE](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/workloads/resource-manager/Microsoft.Workloads/SAPVirtualInstance/SAPVirtualInstance.tsp#L98) `unregistered-resource` on POST `getSapSupportedSku`
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/providers/Microsoft.Workloads/locations/{location}/sapVirtualInstanceMetadata/default/getSapSupportedSku` — `getSapSupportedSku` ([Microsoft.Workloads/SAPVirtualInstance/SAPVirtualInstance.tsp:98](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/workloads/resource-manager/Microsoft.Workloads/SAPVirtualInstance/SAPVirtualInstance.tsp#L98)), resolved as **not in resolver output**
- **Bicep:** [workloads_3/microsoft.workloads/2024-09-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/workloads_3/microsoft.workloads/2024-09-01/types.md)

<a id="list-function-4"></a>
#### 4. `Microsoft.Workloads/locations/sapVirtualInstanceMetadata`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · size 🟢 simple
- **TypeSpec:** [workloads/resource-manager/Microsoft.Workloads/SAPVirtualInstance](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/workloads/resource-manager/Microsoft.Workloads/SAPVirtualInstance) · [Microsoft.Workloads/SAPVirtualInstance/SAPVirtualInstance.tsp:80](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/workloads/resource-manager/Microsoft.Workloads/SAPVirtualInstance/SAPVirtualInstance.tsp#L80) · **Bicep folder:** [workloads_3](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/workloads_3)
- **Verdict:** TypeSpec encoding (API-neutral) — Operation's resource model is not a registered ARM resource · cause: Operation's resource model is not a registered ARM resource (PORO `unregistered-resource` (#5842))
  - POST `Microsoft.Workloads/locations/{location}/sapVirtualInstanceMetadata/default/getSizingRecommendations` names `SubscriptionLocationResource` as its resource, which is not a registered ARM resource in this project.
- **PORO:** ❔ related PORO violation, effect unknown
- **Bicep api-versions:** 2024-09-01
- **Problem:** Bicep function `getSizingRecommendations` on `Microsoft.Workloads/locations/sapVirtualInstanceMetadata`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Declare the POST on `Microsoft.Workloads/locations/sapVirtualInstanceMetadata`'s `@armResourceOperations` interface with `ArmResourceActionSync<>` (or `@armResourceAction`) so it becomes a resource action.
- **provider-or-resource-operation:** **Unknown** — Unknown: `Microsoft.Workloads/locations/sapVirtualInstanceMetadata` is not a Bicep resource in these versions, so even as a resource action on `Microsoft.Workloads/locations/sapVirtualInstanceMetadata` the generator would need the generator-function-owner rule (attach functions by path type) to emit `getSizingRecommendations`.
  - [PORO-E3F63EA2F1315836](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/workloads/resource-manager/Microsoft.Workloads/SAPVirtualInstance/SAPVirtualInstance.tsp#L80) `unregistered-resource` on POST `getSizingRecommendations`
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/providers/Microsoft.Workloads/locations/{location}/sapVirtualInstanceMetadata/default/getSizingRecommendations` — `getSizingRecommendations` ([Microsoft.Workloads/SAPVirtualInstance/SAPVirtualInstance.tsp:80](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/workloads/resource-manager/Microsoft.Workloads/SAPVirtualInstance/SAPVirtualInstance.tsp#L80)), resolved as **not in resolver output**
- **Bicep:** [workloads_3/microsoft.workloads/2024-09-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/workloads_3/microsoft.workloads/2024-09-01/types.md)

<a id="version-not-in-typespec"></a>
## Bicep api-versions not in TypeSpec (1)

<a id="version-not-in-typespec-5"></a>
#### 5. Bicep api-versions not in TypeSpec

- **Fix type:** [Bicep api-versions not in TypeSpec](../fix-guide.md#version-not-in-typespec) · size —
- **TypeSpec:** [workloads/resource-manager/Microsoft.Workloads/SAPVirtualInstance](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/workloads/resource-manager/Microsoft.Workloads/SAPVirtualInstance) · **Bicep folder:** [workloads_3](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/workloads_3)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2023-10-01-preview
- **Problem:** 1/2 bicep api-versions have no TypeSpec version: 2023-10-01-preview
- **Fix:** None in TypeSpec: these versions remain swagger-generated (hybrid generation).
