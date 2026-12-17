# security › Microsoft.Security/Security/AlertsAPI

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI)
- **Bicep folders:** `security`
- **TypeSpec issues:** 0 (0 needing work) · **complexity:** — · **via PORO:** 0 fixed, 0 related, 0 rule gap · **Bicep-specific:** 0
- **Other issues (library, emitter, missing resources; no spec change):** 9

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Bicep api-versions not in TypeSpec](#version-not-in-typespec) | 1 | — |
| [Version not in the TypeSpec project that defines the resource](#version-not-in-owning-project) | 4 | — |
| [Resource not in TypeSpec (still only in hand-written swagger)](#add-resource) | 4 | — |

<a id="version-not-in-typespec"></a>
## Bicep api-versions not in TypeSpec (1)

<a id="version-not-in-typespec-1"></a>
#### 1. Bicep api-versions not in TypeSpec

- **Fix type:** [Bicep api-versions not in TypeSpec](../fix-guide.md#version-not-in-typespec) · size —
- **TypeSpec:** [security/resource-manager/Microsoft.Security/Security/AlertsAPI](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI) · **Bicep folder:** [security](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2018-06-01, 2020-01-01-preview, 2021-01-01, 2021-05-01-preview, 2021-06-01, 2021-07-01, 2021-07-01-preview, 2021-11-01, 2021-12-01-preview, 2022-03-01, 2022-05-01-preview, 2022-08-01-preview, 2022-11-20-preview, 2022-12-01-preview, 2023-01-01, 2023-02-01-preview, 2023-03-01-preview, 2023-09-01-preview, 2023-10-01-preview, 2024-03-01-preview, 2024-04-01, 2024-05-15-preview, 2024-07-01-preview, 2024-10-01-preview, 2025-01-01, 2025-02-01-preview, 2025-03-01, 2025-06-01, 2025-07-01-preview
- **Problem:** 29/65 bicep api-versions have no TypeSpec version: 2018-06-01, 2020-01-01-preview, 2021-01-01, 2021-05-01-preview, 2021-06-01, 2021-07-01, 2021-07-01-preview, 2021-11-01, 2021-12-01-preview, 2022-03-01, 2022-05-01-preview, 2022-08-01-preview, 2022-11-20-preview, 2022-12-01-preview, 2023-01-01, 2023-02-01-preview, 2023-03-01-preview, 2023-09-01-preview, 2023-10-01-preview, 2024-03-01-preview, 2024-04-01, 2024-05-15-preview, 2024-07-01-preview, 2024-10-01-preview, 2025-01-01, 2025-02-01-preview, 2025-03-01, 2025-06-01, 2025-07-01-preview
- **Fix:** None in TypeSpec: these versions remain swagger-generated (hybrid generation).

<a id="version-not-in-owning-project"></a>
## Version not in the TypeSpec project that defines the resource (4)

<a id="version-not-in-owning-project-2"></a>
#### 2. `Microsoft.Security/locations/alerts`

- **Fix type:** [Version not in the TypeSpec project that defines the resource](../fix-guide.md#version-not-in-owning-project) · size —
- **TypeSpec:** [security/resource-manager/Microsoft.Security/Security/AlertsAPI](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI) · [Microsoft.Security/Security/AlertsAPI/Alert.tsp:61](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI/Alert.tsp#L61) · **Bicep folder:** [security](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2015-06-01-preview, 2019-01-01, 2020-01-01
- **Problem:** `Microsoft.Security/locations/alerts` is defined in TypeSpec project `specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI`, which does not have 2015-06-01-preview, 2019-01-01, 2020-01-01; these Bicep versions are compared against another project that shares the folder.
- **Fix:** None in TypeSpec: these versions of this resource remain swagger-generated.
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/providers/Microsoft.Security/locations/{ascLocation}/alerts/{alertName}` — `getSubscriptionLevel` ([Microsoft.Security/Security/AlertsAPI/Alert.tsp:61](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI/Alert.tsp#L61)), resolved as `Microsoft.Security/locations/alerts`
  - GET `/subscriptions/{subscriptionId}/providers/Microsoft.Security/locations/{ascLocation}/alerts` — `listSubscriptionLevelByRegion` ([Microsoft.Security/Security/AlertsAPI/Alert.tsp:68](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI/Alert.tsp#L68)), resolved as `Microsoft.Security/locations/alerts`
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/locations/{ascLocation}/alerts/{alertName}` — `getResourceGroupLevel` ([Microsoft.Security/Security/AlertsAPI/Alert.tsp:155](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI/Alert.tsp#L155)), resolved as `Microsoft.Security/locations/alerts`
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/locations/{ascLocation}/alerts` — `listResourceGroupLevelByRegion` ([Microsoft.Security/Security/AlertsAPI/Alert.tsp:164](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI/Alert.tsp#L164)), resolved as `Microsoft.Security/locations/alerts`
- **Bicep:** [security/microsoft.security/2015-06-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security/microsoft.security/2015-06-01-preview/types.md) · [security/microsoft.security/2019-01-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security/microsoft.security/2019-01-01/types.md) · [security/microsoft.security/2020-01-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security/microsoft.security/2020-01-01/types.md)

<a id="version-not-in-owning-project-3"></a>
#### 3. `Microsoft.Security/locations/alerts`

- **Fix type:** [Version not in the TypeSpec project that defines the resource](../fix-guide.md#version-not-in-owning-project) · size —
- **TypeSpec:** [security/resource-manager/Microsoft.Security/Security/AlertsAPI](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI) · [Microsoft.Security/Security/AlertsAPI/Alert.tsp:80](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI/Alert.tsp#L80) · **Bicep folder:** [security](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2015-06-01-preview, 2019-01-01, 2020-01-01
- **Problem:** `Microsoft.Security/locations/alerts` is defined in TypeSpec project `specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI`, which does not have 2015-06-01-preview, 2019-01-01, 2020-01-01; these Bicep versions are compared against another project that shares the folder.
- **Fix:** None in TypeSpec: these versions of this resource remain swagger-generated.
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/providers/Microsoft.Security/locations/{ascLocation}/alerts/{alertName}/dismiss` — `updateSubscriptionLevelStateToDismiss` ([Microsoft.Security/Security/AlertsAPI/Alert.tsp:80](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI/Alert.tsp#L80)), resolved as `Microsoft.Security/locations/alerts`
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/locations/{ascLocation}/alerts/{alertName}/dismiss` — `updateResourceGroupLevelStateToDismiss` ([Microsoft.Security/Security/AlertsAPI/Alert.tsp:188](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI/Alert.tsp#L188)), resolved as `Microsoft.Security/locations/alerts`
- **Bicep:** [security/microsoft.security/2015-06-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security/microsoft.security/2015-06-01-preview/types.md) · [security/microsoft.security/2019-01-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security/microsoft.security/2019-01-01/types.md) · [security/microsoft.security/2020-01-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security/microsoft.security/2020-01-01/types.md)

<a id="version-not-in-owning-project-4"></a>
#### 4. `Microsoft.Security/locations/alerts`

- **Fix type:** [Version not in the TypeSpec project that defines the resource](../fix-guide.md#version-not-in-owning-project) · size —
- **TypeSpec:** [security/resource-manager/Microsoft.Security/Security/AlertsAPI](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI) · **Bicep folder:** [security](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2015-06-01-preview, 2019-01-01
- **Problem:** `Microsoft.Security/locations/alerts` is defined in TypeSpec project `specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI`, which does not have 2015-06-01-preview, 2019-01-01; these Bicep versions are compared against another project that shares the folder.
- **Fix:** None in TypeSpec: these versions of this resource remain swagger-generated.
- **Bicep:** [security/microsoft.security/2015-06-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security/microsoft.security/2015-06-01-preview/types.md) · [security/microsoft.security/2019-01-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security/microsoft.security/2019-01-01/types.md)

<a id="version-not-in-owning-project-5"></a>
#### 5. `Microsoft.Security/locations/alerts`

- **Fix type:** [Version not in the TypeSpec project that defines the resource](../fix-guide.md#version-not-in-owning-project) · size —
- **TypeSpec:** [security/resource-manager/Microsoft.Security/Security/AlertsAPI](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI) · [Microsoft.Security/Security/AlertsAPI/Alert.tsp:93](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI/Alert.tsp#L93) · **Bicep folder:** [security](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2020-01-01
- **Problem:** `Microsoft.Security/locations/alerts` is defined in TypeSpec project `specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI`, which does not have 2020-01-01; these Bicep versions are compared against another project that shares the folder.
- **Fix:** None in TypeSpec: these versions of this resource remain swagger-generated.
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/providers/Microsoft.Security/locations/{ascLocation}/alerts/{alertName}/resolve` — `updateSubscriptionLevelStateToResolve` ([Microsoft.Security/Security/AlertsAPI/Alert.tsp:93](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI/Alert.tsp#L93)), resolved as `Microsoft.Security/locations/alerts`
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/locations/{ascLocation}/alerts/{alertName}/resolve` — `updateResourceGroupLevelStateToResolve` ([Microsoft.Security/Security/AlertsAPI/Alert.tsp:175](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI/Alert.tsp#L175)), resolved as `Microsoft.Security/locations/alerts`
- **Sources:** [Microsoft.Security/Security/AlertsAPI/Alert.tsp:100](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI/Alert.tsp#L100) · [Microsoft.Security/Security/AlertsAPI/Alert.tsp:195](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI/Alert.tsp#L195)
- **Bicep:** [security/microsoft.security/2020-01-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security/microsoft.security/2020-01-01/types.md)

<a id="add-resource"></a>
## Resource not in TypeSpec (still only in hand-written swagger) (4)

<a id="add-resource-6"></a>
#### 6. `Microsoft.Security/iotSecuritySolutions/iotAlerts`

- **Fix type:** [Resource not in TypeSpec (still only in hand-written swagger)](../fix-guide.md#add-resource) · size —
- **TypeSpec:** [security/resource-manager/Microsoft.Security/Security/AlertsAPI](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI) · [Microsoft.Security/Security/stable/2019-08-01/iotAlerts.json](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/stable/2019-08-01/iotAlerts.json) · **Bicep folder:** [security](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security)
- **Verdict:** API not in TypeSpec — The resource is only in hand-written swagger. · **needs consultation:** Resources not in TypeSpec (service team; likely next api-version)
- **Bicep api-versions:** 2019-08-01
- **Problem:** `Microsoft.Security/iotSecuritySolutions/iotAlerts` is defined only in hand-written swagger (specification/security/resource-manager/Microsoft.Security/Security/stable/2019-08-01/iotAlerts.json) that Bicep includes for 2019-08-01; the TypeSpec project does not declare it.
- **Fix:** Add the resource to the TypeSpec project (model + `@armResourceOperations` interface, with `@added` for the first version), converting from the listed swagger; then remove that swagger from the readme tag.
- **Sources:** [Microsoft.Security/Security/stable/2019-08-01/iotAlerts.json](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/stable/2019-08-01/iotAlerts.json)
- **Bicep:** [security/microsoft.security/2019-08-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security/microsoft.security/2019-08-01/types.md)

<a id="add-resource-7"></a>
#### 7. `Microsoft.Security/iotSecuritySolutions/iotAlertTypes`

- **Fix type:** [Resource not in TypeSpec (still only in hand-written swagger)](../fix-guide.md#add-resource) · size —
- **TypeSpec:** [security/resource-manager/Microsoft.Security/Security/AlertsAPI](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI) · [Microsoft.Security/Security/stable/2019-08-01/iotAlertTypes.json](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/stable/2019-08-01/iotAlertTypes.json) · **Bicep folder:** [security](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security)
- **Verdict:** API not in TypeSpec — The resource is only in hand-written swagger. · **needs consultation:** Resources not in TypeSpec (service team; likely next api-version)
- **Bicep api-versions:** 2019-08-01
- **Problem:** `Microsoft.Security/iotSecuritySolutions/iotAlertTypes` is defined only in hand-written swagger (specification/security/resource-manager/Microsoft.Security/Security/stable/2019-08-01/iotAlertTypes.json) that Bicep includes for 2019-08-01; the TypeSpec project does not declare it.
- **Fix:** Add the resource to the TypeSpec project (model + `@armResourceOperations` interface, with `@added` for the first version), converting from the listed swagger; then remove that swagger from the readme tag.
- **Sources:** [Microsoft.Security/Security/stable/2019-08-01/iotAlertTypes.json](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/stable/2019-08-01/iotAlertTypes.json)
- **Bicep:** [security/microsoft.security/2019-08-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security/microsoft.security/2019-08-01/types.md)

<a id="add-resource-8"></a>
#### 8. `Microsoft.Security/iotSecuritySolutions/iotRecommendations`

- **Fix type:** [Resource not in TypeSpec (still only in hand-written swagger)](../fix-guide.md#add-resource) · size —
- **TypeSpec:** [security/resource-manager/Microsoft.Security/Security/AlertsAPI](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI) · [Microsoft.Security/Security/stable/2019-08-01/iotRecommendations.json](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/stable/2019-08-01/iotRecommendations.json) · **Bicep folder:** [security](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security)
- **Verdict:** API not in TypeSpec — The resource is only in hand-written swagger. · **needs consultation:** Resources not in TypeSpec (service team; likely next api-version)
- **Bicep api-versions:** 2019-08-01
- **Problem:** `Microsoft.Security/iotSecuritySolutions/iotRecommendations` is defined only in hand-written swagger (specification/security/resource-manager/Microsoft.Security/Security/stable/2019-08-01/iotRecommendations.json) that Bicep includes for 2019-08-01; the TypeSpec project does not declare it.
- **Fix:** Add the resource to the TypeSpec project (model + `@armResourceOperations` interface, with `@added` for the first version), converting from the listed swagger; then remove that swagger from the readme tag.
- **Sources:** [Microsoft.Security/Security/stable/2019-08-01/iotRecommendations.json](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/stable/2019-08-01/iotRecommendations.json)
- **Bicep:** [security/microsoft.security/2019-08-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security/microsoft.security/2019-08-01/types.md)

<a id="add-resource-9"></a>
#### 9. `Microsoft.Security/iotSecuritySolutions/iotRecommendationTypes`

- **Fix type:** [Resource not in TypeSpec (still only in hand-written swagger)](../fix-guide.md#add-resource) · size —
- **TypeSpec:** [security/resource-manager/Microsoft.Security/Security/AlertsAPI](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI) · [Microsoft.Security/Security/stable/2019-08-01/iotRecommendationTypes.json](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/stable/2019-08-01/iotRecommendationTypes.json) · **Bicep folder:** [security](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security)
- **Verdict:** API not in TypeSpec — The resource is only in hand-written swagger. · **needs consultation:** Resources not in TypeSpec (service team; likely next api-version)
- **Bicep api-versions:** 2019-08-01
- **Problem:** `Microsoft.Security/iotSecuritySolutions/iotRecommendationTypes` is defined only in hand-written swagger (specification/security/resource-manager/Microsoft.Security/Security/stable/2019-08-01/iotRecommendationTypes.json) that Bicep includes for 2019-08-01; the TypeSpec project does not declare it.
- **Fix:** Add the resource to the TypeSpec project (model + `@armResourceOperations` interface, with `@added` for the first version), converting from the listed swagger; then remove that swagger from the readme tag.
- **Sources:** [Microsoft.Security/Security/stable/2019-08-01/iotRecommendationTypes.json](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/stable/2019-08-01/iotRecommendationTypes.json)
- **Bicep:** [security/microsoft.security/2019-08-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security/microsoft.security/2019-08-01/types.md)
