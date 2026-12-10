# appcomplianceautomation › Microsoft.AppComplianceAutomation/AppComplianceAutomation

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/appcomplianceautomation/resource-manager/Microsoft.AppComplianceAutomation/AppComplianceAutomation](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/appcomplianceautomation/resource-manager/Microsoft.AppComplianceAutomation/AppComplianceAutomation)
- **Bicep folders:** `appcomplianceautomation_0`, `appcomplianceautomation_1`
- **TypeSpec issues:** 6 (6 needing work) · **complexity:** 🟢 simple · **via PORO:** 6 fixed, 0 related, 0 rule gap · **Bicep-specific:** 0
- **Other issues (library, emitter, missing resources; no spec change):** 1

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [list* function not a resource action](#list-function) | 6 | 🟢 simple |
| [Bicep api-versions not in TypeSpec](#version-not-in-typespec) | 1 | — |

<a id="list-function"></a>
## list* function not a resource action (6)

<a id="list-function-1"></a>
#### 1. `Microsoft.AppComplianceAutomation`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · size 🟢 simple
- **TypeSpec:** [appcomplianceautomation/resource-manager/Microsoft.AppComplianceAutomation/AppComplianceAutomation](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/appcomplianceautomation/resource-manager/Microsoft.AppComplianceAutomation/AppComplianceAutomation) · [Microsoft.AppComplianceAutomation/AppComplianceAutomation/routes.tsp:50](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/appcomplianceautomation/resource-manager/Microsoft.AppComplianceAutomation/AppComplianceAutomation/routes.tsp#L50) · **Bicep folder:** [appcomplianceautomation_0](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/appcomplianceautomation_0)
- **Verdict:** TypeSpec encoding (API-neutral) — Operation's resource model is not a registered ARM resource · cause: Operation's resource model is not a registered ARM resource (PORO `unregistered-resource` (#5842))
  - POST `Microsoft.AppComplianceAutomation/checkNameAvailability` names `ProxyResource` as its resource, which is not a registered ARM resource in this project.
- **PORO:** ✅ fixed by resolving a PORO violation
- **Bicep api-versions:** 2024-06-27
- **Problem:** Bicep function `checkNameAvailability` on `Microsoft.AppComplianceAutomation`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Declare the POST as a provider action (`ArmProviderActionSync<>`) so resolveArmResources reports it.
- **provider-or-resource-operation:** **Yes** — Yes: resolving it by declaring `checkNameAvailability` as a provider action (`ArmProviderActionSync<>` / `@armProviderAction`) yields provider function `checkNameAvailability`.
  - [PORO-80BF8706DAA56ADD](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/appcomplianceautomation/resource-manager/Microsoft.AppComplianceAutomation/AppComplianceAutomation/routes.tsp#L50) `unregistered-resource` on POST `checkNameAvailability`
- **TypeSpec operations on this type's paths:**
  - POST `/providers/Microsoft.AppComplianceAutomation/checkNameAvailability` — `checkNameAvailability` ([Microsoft.AppComplianceAutomation/AppComplianceAutomation/routes.tsp:50](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/appcomplianceautomation/resource-manager/Microsoft.AppComplianceAutomation/AppComplianceAutomation/routes.tsp#L50)), resolved as **not in resolver output**
- **Bicep:** [appcomplianceautomation_0/microsoft.appcomplianceautomation/2024-06-27](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/appcomplianceautomation_0/microsoft.appcomplianceautomation/2024-06-27/types.md)

<a id="list-function-2"></a>
#### 2. `Microsoft.AppComplianceAutomation`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · size 🟢 simple
- **TypeSpec:** [appcomplianceautomation/resource-manager/Microsoft.AppComplianceAutomation/AppComplianceAutomation](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/appcomplianceautomation/resource-manager/Microsoft.AppComplianceAutomation/AppComplianceAutomation) · [Microsoft.AppComplianceAutomation/AppComplianceAutomation/routes.tsp:56](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/appcomplianceautomation/resource-manager/Microsoft.AppComplianceAutomation/AppComplianceAutomation/routes.tsp#L56) · **Bicep folder:** [appcomplianceautomation_0](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/appcomplianceautomation_0)
- **Verdict:** TypeSpec encoding (API-neutral) — Operation's resource model is not a registered ARM resource · cause: Operation's resource model is not a registered ARM resource (PORO `unregistered-resource` (#5842))
  - POST `Microsoft.AppComplianceAutomation/getCollectionCount` names `ProxyResource` as its resource, which is not a registered ARM resource in this project.
- **PORO:** ✅ fixed by resolving a PORO violation
- **Bicep api-versions:** 2024-06-27
- **Problem:** Bicep function `getCollectionCount` on `Microsoft.AppComplianceAutomation`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Declare the POST as a provider action (`ArmProviderActionSync<>`) so resolveArmResources reports it.
- **provider-or-resource-operation:** **Yes** — Yes: resolving it by declaring `getCollectionCount` as a provider action (`ArmProviderActionSync<>` / `@armProviderAction`) yields provider function `getCollectionCount`.
  - [PORO-4FE22579C7D55033](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/appcomplianceautomation/resource-manager/Microsoft.AppComplianceAutomation/AppComplianceAutomation/routes.tsp#L56) `unregistered-resource` on POST `getCollectionCount`
- **TypeSpec operations on this type's paths:**
  - POST `/providers/Microsoft.AppComplianceAutomation/getCollectionCount` — `getCollectionCount` ([Microsoft.AppComplianceAutomation/AppComplianceAutomation/routes.tsp:56](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/appcomplianceautomation/resource-manager/Microsoft.AppComplianceAutomation/AppComplianceAutomation/routes.tsp#L56)), resolved as **not in resolver output**
- **Bicep:** [appcomplianceautomation_0/microsoft.appcomplianceautomation/2024-06-27](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/appcomplianceautomation_0/microsoft.appcomplianceautomation/2024-06-27/types.md)

<a id="list-function-3"></a>
#### 3. `Microsoft.AppComplianceAutomation`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · size 🟢 simple
- **TypeSpec:** [appcomplianceautomation/resource-manager/Microsoft.AppComplianceAutomation/AppComplianceAutomation](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/appcomplianceautomation/resource-manager/Microsoft.AppComplianceAutomation/AppComplianceAutomation) · [Microsoft.AppComplianceAutomation/AppComplianceAutomation/routes.tsp:62](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/appcomplianceautomation/resource-manager/Microsoft.AppComplianceAutomation/AppComplianceAutomation/routes.tsp#L62) · **Bicep folder:** [appcomplianceautomation_0](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/appcomplianceautomation_0)
- **Verdict:** TypeSpec encoding (API-neutral) — Operation's resource model is not a registered ARM resource · cause: Operation's resource model is not a registered ARM resource (PORO `unregistered-resource` (#5842))
  - POST `Microsoft.AppComplianceAutomation/getOverviewStatus` names `ProxyResource` as its resource, which is not a registered ARM resource in this project.
- **PORO:** ✅ fixed by resolving a PORO violation
- **Bicep api-versions:** 2024-06-27
- **Problem:** Bicep function `getOverviewStatus` on `Microsoft.AppComplianceAutomation`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Declare the POST as a provider action (`ArmProviderActionSync<>`) so resolveArmResources reports it.
- **provider-or-resource-operation:** **Yes** — Yes: resolving it by declaring `getOverviewStatus` as a provider action (`ArmProviderActionSync<>` / `@armProviderAction`) yields provider function `getOverviewStatus`.
  - [PORO-3D01DD099D28DA80](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/appcomplianceautomation/resource-manager/Microsoft.AppComplianceAutomation/AppComplianceAutomation/routes.tsp#L62) `unregistered-resource` on POST `getOverviewStatus`
- **TypeSpec operations on this type's paths:**
  - POST `/providers/Microsoft.AppComplianceAutomation/getOverviewStatus` — `getOverviewStatus` ([Microsoft.AppComplianceAutomation/AppComplianceAutomation/routes.tsp:62](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/appcomplianceautomation/resource-manager/Microsoft.AppComplianceAutomation/AppComplianceAutomation/routes.tsp#L62)), resolved as **not in resolver output**
- **Bicep:** [appcomplianceautomation_0/microsoft.appcomplianceautomation/2024-06-27](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/appcomplianceautomation_0/microsoft.appcomplianceautomation/2024-06-27/types.md)

<a id="list-function-4"></a>
#### 4. `Microsoft.AppComplianceAutomation`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · size 🟢 simple
- **TypeSpec:** [appcomplianceautomation/resource-manager/Microsoft.AppComplianceAutomation/AppComplianceAutomation](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/appcomplianceautomation/resource-manager/Microsoft.AppComplianceAutomation/AppComplianceAutomation) · [Microsoft.AppComplianceAutomation/AppComplianceAutomation/routes.tsp:77](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/appcomplianceautomation/resource-manager/Microsoft.AppComplianceAutomation/AppComplianceAutomation/routes.tsp#L77) · **Bicep folder:** [appcomplianceautomation_0](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/appcomplianceautomation_0)
- **Verdict:** TypeSpec encoding (API-neutral) — Operation's resource model is not a registered ARM resource · cause: Operation's resource model is not a registered ARM resource (PORO `unregistered-resource` (#5842))
  - POST `Microsoft.AppComplianceAutomation/listInUseStorageAccounts` names `ProxyResource` as its resource, which is not a registered ARM resource in this project.
- **PORO:** ✅ fixed by resolving a PORO violation
- **Bicep api-versions:** 2024-06-27
- **Problem:** Bicep function `listInUseStorageAccounts` on `Microsoft.AppComplianceAutomation`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Declare the POST as a provider action (`ArmProviderActionSync<>`) so resolveArmResources reports it.
- **provider-or-resource-operation:** **Yes** — Yes: resolving it by declaring `listInUseStorageAccounts` as a provider action (`ArmProviderActionSync<>` / `@armProviderAction`) yields provider function `listInUseStorageAccounts`.
  - [PORO-6941046F891E2A9A](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/appcomplianceautomation/resource-manager/Microsoft.AppComplianceAutomation/AppComplianceAutomation/routes.tsp#L77) `unregistered-resource` on POST `listInUseStorageAccounts`
- **TypeSpec operations on this type's paths:**
  - POST `/providers/Microsoft.AppComplianceAutomation/listInUseStorageAccounts` — `listInUseStorageAccounts` ([Microsoft.AppComplianceAutomation/AppComplianceAutomation/routes.tsp:77](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/appcomplianceautomation/resource-manager/Microsoft.AppComplianceAutomation/AppComplianceAutomation/routes.tsp#L77)), resolved as **not in resolver output**
- **Bicep:** [appcomplianceautomation_0/microsoft.appcomplianceautomation/2024-06-27](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/appcomplianceautomation_0/microsoft.appcomplianceautomation/2024-06-27/types.md)

<a id="list-function-5"></a>
#### 5. `Microsoft.AppComplianceAutomation`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · size 🟢 simple
- **TypeSpec:** [appcomplianceautomation/resource-manager/Microsoft.AppComplianceAutomation/AppComplianceAutomation](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/appcomplianceautomation/resource-manager/Microsoft.AppComplianceAutomation/AppComplianceAutomation) · [Microsoft.AppComplianceAutomation/AppComplianceAutomation/routes.tsp:68](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/appcomplianceautomation/resource-manager/Microsoft.AppComplianceAutomation/AppComplianceAutomation/routes.tsp#L68) · **Bicep folder:** [appcomplianceautomation_0](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/appcomplianceautomation_0)
- **Verdict:** TypeSpec encoding (API-neutral) — Operation's resource model is not a registered ARM resource · cause: Operation's resource model is not a registered ARM resource (PORO `unregistered-resource` (#5842))
  - POST `Microsoft.AppComplianceAutomation/onboard` names `ProxyResource` as its resource, which is not a registered ARM resource in this project.
- **PORO:** ✅ fixed by resolving a PORO violation
- **Bicep api-versions:** 2024-06-27
- **Problem:** Bicep function `onboard` on `Microsoft.AppComplianceAutomation`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Declare the POST as a provider action (`ArmProviderActionSync<>`) so resolveArmResources reports it.
- **provider-or-resource-operation:** **Yes** — Yes: resolving it by declaring `onboard` as a provider action (`ArmProviderActionSync<>` / `@armProviderAction`) yields provider function `onboard`.
  - [PORO-A257E10A9CAB9353](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/appcomplianceautomation/resource-manager/Microsoft.AppComplianceAutomation/AppComplianceAutomation/routes.tsp#L68) `unregistered-resource` on POST `onboard`
- **TypeSpec operations on this type's paths:**
  - POST `/providers/Microsoft.AppComplianceAutomation/onboard` — `onboard` ([Microsoft.AppComplianceAutomation/AppComplianceAutomation/routes.tsp:68](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/appcomplianceautomation/resource-manager/Microsoft.AppComplianceAutomation/AppComplianceAutomation/routes.tsp#L68)), resolved as **not in resolver output**
- **Bicep:** [appcomplianceautomation_0/microsoft.appcomplianceautomation/2024-06-27](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/appcomplianceautomation_0/microsoft.appcomplianceautomation/2024-06-27/types.md)

<a id="list-function-6"></a>
#### 6. `Microsoft.AppComplianceAutomation`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · size 🟢 simple
- **TypeSpec:** [appcomplianceautomation/resource-manager/Microsoft.AppComplianceAutomation/AppComplianceAutomation](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/appcomplianceautomation/resource-manager/Microsoft.AppComplianceAutomation/AppComplianceAutomation) · [Microsoft.AppComplianceAutomation/AppComplianceAutomation/routes.tsp:71](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/appcomplianceautomation/resource-manager/Microsoft.AppComplianceAutomation/AppComplianceAutomation/routes.tsp#L71) · **Bicep folder:** [appcomplianceautomation_0](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/appcomplianceautomation_0)
- **Verdict:** TypeSpec encoding (API-neutral) — Operation's resource model is not a registered ARM resource · cause: Operation's resource model is not a registered ARM resource (PORO `unregistered-resource` (#5842))
  - POST `Microsoft.AppComplianceAutomation/triggerEvaluation` names `ProxyResource` as its resource, which is not a registered ARM resource in this project.
- **PORO:** ✅ fixed by resolving a PORO violation
- **Bicep api-versions:** 2024-06-27
- **Problem:** Bicep function `triggerEvaluation` on `Microsoft.AppComplianceAutomation`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Declare the POST as a provider action (`ArmProviderActionSync<>`) so resolveArmResources reports it.
- **provider-or-resource-operation:** **Yes** — Yes: resolving it by declaring `triggerEvaluation` as a provider action (`ArmProviderActionSync<>` / `@armProviderAction`) yields provider function `triggerEvaluation`.
  - [PORO-188235F684F54391](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/appcomplianceautomation/resource-manager/Microsoft.AppComplianceAutomation/AppComplianceAutomation/routes.tsp#L71) `unregistered-resource` on POST `triggerEvaluation`
- **TypeSpec operations on this type's paths:**
  - POST `/providers/Microsoft.AppComplianceAutomation/triggerEvaluation` — `triggerEvaluation` ([Microsoft.AppComplianceAutomation/AppComplianceAutomation/routes.tsp:71](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/appcomplianceautomation/resource-manager/Microsoft.AppComplianceAutomation/AppComplianceAutomation/routes.tsp#L71)), resolved as **not in resolver output**
- **Bicep:** [appcomplianceautomation_0/microsoft.appcomplianceautomation/2024-06-27](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/appcomplianceautomation_0/microsoft.appcomplianceautomation/2024-06-27/types.md)

<a id="version-not-in-typespec"></a>
## Bicep api-versions not in TypeSpec (1)

<a id="version-not-in-typespec-7"></a>
#### 7. Bicep api-versions not in TypeSpec

- **Fix type:** [Bicep api-versions not in TypeSpec](../fix-guide.md#version-not-in-typespec) · size —
- **TypeSpec:** [appcomplianceautomation/resource-manager/Microsoft.AppComplianceAutomation/AppComplianceAutomation](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/appcomplianceautomation/resource-manager/Microsoft.AppComplianceAutomation/AppComplianceAutomation) · **Bicep folder:** [appcomplianceautomation_0](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/appcomplianceautomation_0)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2022-11-16-preview
- **Problem:** 1/2 bicep api-versions have no TypeSpec version: 2022-11-16-preview
- **Fix:** None in TypeSpec: these versions remain swagger-generated (hybrid generation).
