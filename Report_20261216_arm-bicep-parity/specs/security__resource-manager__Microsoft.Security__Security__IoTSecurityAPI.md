# security › Microsoft.Security/Security/IoTSecurityAPI

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/security/resource-manager/Microsoft.Security/Security/IoTSecurityAPI](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/IoTSecurityAPI)
- **Bicep folders:** `security`
- **TypeSpec issues:** 0 (0 needing work) · **complexity:** — · **via PORO:** 0 fixed, 0 related, 0 rule gap · **Bicep-specific:** 0
- **Other issues (library, emitter, missing resources; no spec change):** 6

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Version not in the TypeSpec project that defines the resource](#version-not-in-owning-project) | 6 | — |

<a id="version-not-in-owning-project"></a>
## Version not in the TypeSpec project that defines the resource (6)

<a id="version-not-in-owning-project-1"></a>
#### 1. `Microsoft.Security/deviceSecurityGroups`

- **Fix type:** [Version not in the TypeSpec project that defines the resource](../fix-guide.md#version-not-in-owning-project) · size —
- **TypeSpec:** [security/resource-manager/Microsoft.Security/Security/IoTSecurityAPI](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/IoTSecurityAPI) · [Microsoft.Security/Security/IoTSecurityAPI/DeviceSecurityGroup.tsp:61](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/IoTSecurityAPI/DeviceSecurityGroup.tsp#L61) · **Bicep folder:** [security](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2017-08-01-preview
- **Problem:** `Microsoft.Security/deviceSecurityGroups` is defined in TypeSpec project `specification/security/resource-manager/Microsoft.Security/Security/IoTSecurityAPI`, which does not have 2017-08-01-preview; these Bicep versions are compared against another project that shares the folder.
- **Fix:** None in TypeSpec: these versions of this resource remain swagger-generated.
- **TypeSpec operations on this type's paths:**
  - GET `/{resourceId}/providers/Microsoft.Security/deviceSecurityGroups/{deviceSecurityGroupName}` — `get` ([Microsoft.Security/Security/IoTSecurityAPI/DeviceSecurityGroup.tsp:61](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/IoTSecurityAPI/DeviceSecurityGroup.tsp#L61)), resolved as `Microsoft.Security/deviceSecurityGroups`
  - PUT `/{resourceId}/providers/Microsoft.Security/deviceSecurityGroups/{deviceSecurityGroupName}` — `createOrUpdate` ([Microsoft.Security/Security/IoTSecurityAPI/DeviceSecurityGroup.tsp:70](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/IoTSecurityAPI/DeviceSecurityGroup.tsp#L70)), resolved as `Microsoft.Security/deviceSecurityGroups`
  - DELETE `/{resourceId}/providers/Microsoft.Security/deviceSecurityGroups/{deviceSecurityGroupName}` — `delete` ([Microsoft.Security/Security/IoTSecurityAPI/DeviceSecurityGroup.tsp:79](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/IoTSecurityAPI/DeviceSecurityGroup.tsp#L79)), resolved as `Microsoft.Security/deviceSecurityGroups`
  - GET `/{resourceId}/providers/Microsoft.Security/deviceSecurityGroups` — `list` ([Microsoft.Security/Security/IoTSecurityAPI/DeviceSecurityGroup.tsp:88](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/IoTSecurityAPI/DeviceSecurityGroup.tsp#L88)), resolved as `Microsoft.Security/deviceSecurityGroups`
- **Bicep:** [security/microsoft.security/2017-08-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security/microsoft.security/2017-08-01-preview/types.md)

<a id="version-not-in-owning-project-2"></a>
#### 2. `Microsoft.Security/iotSecuritySolutions`

- **Fix type:** [Version not in the TypeSpec project that defines the resource](../fix-guide.md#version-not-in-owning-project) · size —
- **TypeSpec:** [security/resource-manager/Microsoft.Security/Security/IoTSecurityAPI](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/IoTSecurityAPI) · [Microsoft.Security/Security/IoTSecurityAPI/IoTSecuritySolutionModel.tsp:47](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/IoTSecurityAPI/IoTSecuritySolutionModel.tsp#L47) · **Bicep folder:** [security](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2017-08-01-preview
- **Problem:** `Microsoft.Security/iotSecuritySolutions` is defined in TypeSpec project `specification/security/resource-manager/Microsoft.Security/Security/IoTSecurityAPI`, which does not have 2017-08-01-preview; these Bicep versions are compared against another project that shares the folder.
- **Fix:** None in TypeSpec: these versions of this resource remain swagger-generated.
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/iotSecuritySolutions/{solutionName}` — `get` ([Microsoft.Security/Security/IoTSecurityAPI/IoTSecuritySolutionModel.tsp:47](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/IoTSecurityAPI/IoTSecuritySolutionModel.tsp#L47)), resolved as `Microsoft.Security/iotSecuritySolutions`
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/iotSecuritySolutions/{solutionName}` — `createOrUpdate` ([Microsoft.Security/Security/IoTSecurityAPI/IoTSecuritySolutionModel.tsp:54](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/IoTSecurityAPI/IoTSecuritySolutionModel.tsp#L54)), resolved as `Microsoft.Security/iotSecuritySolutions`
  - PATCH `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/iotSecuritySolutions/{solutionName}` — `update` ([Microsoft.Security/Security/IoTSecurityAPI/IoTSecuritySolutionModel.tsp:66](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/IoTSecurityAPI/IoTSecuritySolutionModel.tsp#L66)), resolved as `Microsoft.Security/iotSecuritySolutions`
  - DELETE `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/iotSecuritySolutions/{solutionName}` — `delete` ([Microsoft.Security/Security/IoTSecurityAPI/IoTSecuritySolutionModel.tsp:77](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/IoTSecurityAPI/IoTSecuritySolutionModel.tsp#L77)), resolved as `Microsoft.Security/iotSecuritySolutions`
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/iotSecuritySolutions` — `listByResourceGroup` ([Microsoft.Security/Security/IoTSecurityAPI/IoTSecuritySolutionModel.tsp:84](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/IoTSecurityAPI/IoTSecuritySolutionModel.tsp#L84)), resolved as `Microsoft.Security/iotSecuritySolutions`
  - GET `/subscriptions/{subscriptionId}/providers/Microsoft.Security/iotSecuritySolutions` — `listBySubscription` ([Microsoft.Security/Security/IoTSecurityAPI/IoTSecuritySolutionModel.tsp:102](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/IoTSecurityAPI/IoTSecuritySolutionModel.tsp#L102)), resolved as `Microsoft.Security/iotSecuritySolutions`
- **Bicep:** [security/microsoft.security/2017-08-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security/microsoft.security/2017-08-01-preview/types.md)

<a id="version-not-in-owning-project-3"></a>
#### 3. `Microsoft.Security/iotSecuritySolutions/analyticsModels`

- **Fix type:** [Version not in the TypeSpec project that defines the resource](../fix-guide.md#version-not-in-owning-project) · size —
- **TypeSpec:** [security/resource-manager/Microsoft.Security/Security/IoTSecurityAPI](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/IoTSecurityAPI) · [Microsoft.Security/Security/IoTSecurityAPI/IoTSecuritySolutionAnalyticsModel.tsp:40](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/IoTSecurityAPI/IoTSecuritySolutionAnalyticsModel.tsp#L40) · **Bicep folder:** [security](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2017-08-01-preview
- **Problem:** `Microsoft.Security/iotSecuritySolutions/analyticsModels` is defined in TypeSpec project `specification/security/resource-manager/Microsoft.Security/Security/IoTSecurityAPI`, which does not have 2017-08-01-preview; these Bicep versions are compared against another project that shares the folder.
- **Fix:** None in TypeSpec: these versions of this resource remain swagger-generated.
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/iotSecuritySolutions/{solutionName}/analyticsModels/default` — `get` ([Microsoft.Security/Security/IoTSecurityAPI/IoTSecuritySolutionAnalyticsModel.tsp:40](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/IoTSecurityAPI/IoTSecuritySolutionAnalyticsModel.tsp#L40)), resolved as `Microsoft.Security/iotSecuritySolutions/analyticsModels`
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/iotSecuritySolutions/{solutionName}/analyticsModels` — `list` ([Microsoft.Security/Security/IoTSecurityAPI/IoTSecuritySolutionAnalyticsModel.tsp:47](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/IoTSecurityAPI/IoTSecuritySolutionAnalyticsModel.tsp#L47)), resolved as `Microsoft.Security/iotSecuritySolutions/analyticsModels`
- **Bicep:** [security/microsoft.security/2017-08-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security/microsoft.security/2017-08-01-preview/types.md)

<a id="version-not-in-owning-project-4"></a>
#### 4. `Microsoft.Security/iotSecuritySolutions/analyticsModels/aggregatedAlerts`

- **Fix type:** [Version not in the TypeSpec project that defines the resource](../fix-guide.md#version-not-in-owning-project) · size —
- **TypeSpec:** [security/resource-manager/Microsoft.Security/Security/IoTSecurityAPI](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/IoTSecurityAPI) · [Microsoft.Security/Security/IoTSecurityAPI/IoTSecurityAggregatedAlert.tsp:46](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/IoTSecurityAPI/IoTSecurityAggregatedAlert.tsp#L46) · **Bicep folder:** [security](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2017-08-01-preview
- **Problem:** `Microsoft.Security/iotSecuritySolutions/analyticsModels/aggregatedAlerts` is defined in TypeSpec project `specification/security/resource-manager/Microsoft.Security/Security/IoTSecurityAPI`, which does not have 2017-08-01-preview; these Bicep versions are compared against another project that shares the folder.
- **Fix:** None in TypeSpec: these versions of this resource remain swagger-generated.
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/iotSecuritySolutions/{solutionName}/analyticsModels/default/aggregatedAlerts/{aggregatedAlertName}` — `get` ([Microsoft.Security/Security/IoTSecurityAPI/IoTSecurityAggregatedAlert.tsp:46](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/IoTSecurityAPI/IoTSecurityAggregatedAlert.tsp#L46)), resolved as `Microsoft.Security/iotSecuritySolutions/analyticsModels/aggregatedAlerts`
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/iotSecuritySolutions/{solutionName}/analyticsModels/default/aggregatedAlerts` — `list` ([Microsoft.Security/Security/IoTSecurityAPI/IoTSecurityAggregatedAlert.tsp:53](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/IoTSecurityAPI/IoTSecurityAggregatedAlert.tsp#L53)), resolved as `Microsoft.Security/iotSecuritySolutions/analyticsModels/aggregatedAlerts`
- **Bicep:** [security/microsoft.security/2017-08-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security/microsoft.security/2017-08-01-preview/types.md)

<a id="version-not-in-owning-project-5"></a>
#### 5. `Microsoft.Security/iotSecuritySolutions/analyticsModels/aggregatedAlerts`

- **Fix type:** [Version not in the TypeSpec project that defines the resource](../fix-guide.md#version-not-in-owning-project) · size —
- **TypeSpec:** [security/resource-manager/Microsoft.Security/Security/IoTSecurityAPI](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/IoTSecurityAPI) · [Microsoft.Security/Security/IoTSecurityAPI/IoTSecurityAggregatedAlert.tsp:72](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/IoTSecurityAPI/IoTSecurityAggregatedAlert.tsp#L72) · **Bicep folder:** [security](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2017-08-01-preview
- **Problem:** `Microsoft.Security/iotSecuritySolutions/analyticsModels/aggregatedAlerts` is defined in TypeSpec project `specification/security/resource-manager/Microsoft.Security/Security/IoTSecurityAPI`, which does not have 2017-08-01-preview; these Bicep versions are compared against another project that shares the folder.
- **Fix:** None in TypeSpec: these versions of this resource remain swagger-generated.
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/iotSecuritySolutions/{solutionName}/analyticsModels/default/aggregatedAlerts/{aggregatedAlertName}/dismiss` — `dismiss` ([Microsoft.Security/Security/IoTSecurityAPI/IoTSecurityAggregatedAlert.tsp:72](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/IoTSecurityAPI/IoTSecurityAggregatedAlert.tsp#L72)), resolved as `Microsoft.Security/iotSecuritySolutions/analyticsModels/aggregatedAlerts`
- **Bicep:** [security/microsoft.security/2017-08-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security/microsoft.security/2017-08-01-preview/types.md)

<a id="version-not-in-owning-project-6"></a>
#### 6. `Microsoft.Security/iotSecuritySolutions/analyticsModels/aggregatedRecommendations`

- **Fix type:** [Version not in the TypeSpec project that defines the resource](../fix-guide.md#version-not-in-owning-project) · size —
- **TypeSpec:** [security/resource-manager/Microsoft.Security/Security/IoTSecurityAPI](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/IoTSecurityAPI) · [Microsoft.Security/Security/IoTSecurityAPI/IoTSecurityAggregatedRecommendation.tsp:46](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/IoTSecurityAPI/IoTSecurityAggregatedRecommendation.tsp#L46) · **Bicep folder:** [security](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2017-08-01-preview
- **Problem:** `Microsoft.Security/iotSecuritySolutions/analyticsModels/aggregatedRecommendations` is defined in TypeSpec project `specification/security/resource-manager/Microsoft.Security/Security/IoTSecurityAPI`, which does not have 2017-08-01-preview; these Bicep versions are compared against another project that shares the folder.
- **Fix:** None in TypeSpec: these versions of this resource remain swagger-generated.
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/iotSecuritySolutions/{solutionName}/analyticsModels/default/aggregatedRecommendations/{aggregatedRecommendationName}` — `get` ([Microsoft.Security/Security/IoTSecurityAPI/IoTSecurityAggregatedRecommendation.tsp:46](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/IoTSecurityAPI/IoTSecurityAggregatedRecommendation.tsp#L46)), resolved as `Microsoft.Security/iotSecuritySolutions/analyticsModels/aggregatedRecommendations`
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/iotSecuritySolutions/{solutionName}/analyticsModels/default/aggregatedRecommendations` — `list` ([Microsoft.Security/Security/IoTSecurityAPI/IoTSecurityAggregatedRecommendation.tsp:56](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/IoTSecurityAPI/IoTSecurityAggregatedRecommendation.tsp#L56)), resolved as `Microsoft.Security/iotSecuritySolutions/analyticsModels/aggregatedRecommendations`
- **Bicep:** [security/microsoft.security/2017-08-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security/microsoft.security/2017-08-01-preview/types.md)
