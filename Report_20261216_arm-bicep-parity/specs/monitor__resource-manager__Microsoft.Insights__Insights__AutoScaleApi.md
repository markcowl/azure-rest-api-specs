# monitor › Microsoft.Insights/Insights/AutoScaleApi

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/monitor/resource-manager/Microsoft.Insights/Insights/AutoScaleApi](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/monitor/resource-manager/Microsoft.Insights/Insights/AutoScaleApi)
- **Bicep folders:** `monitor_1`
- **TypeSpec issues:** 0 (0 needing work) · **complexity:** — · **via PORO:** 0 fixed, 0 related, 0 rule gap · **Bicep-specific:** 0
- **Other issues (library, emitter, missing resources; no spec change):** 1

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Version not in the TypeSpec project that defines the resource](#version-not-in-owning-project) | 1 | — |

<a id="version-not-in-owning-project"></a>
## Version not in the TypeSpec project that defines the resource (1)

<a id="version-not-in-owning-project-1"></a>
#### 1. `Microsoft.Insights/autoscalesettings`

- **Fix type:** [Version not in the TypeSpec project that defines the resource](../fix-guide.md#version-not-in-owning-project) · size —
- **TypeSpec:** [monitor/resource-manager/Microsoft.Insights/Insights/AutoScaleApi](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/monitor/resource-manager/Microsoft.Insights/Insights/AutoScaleApi) · [Microsoft.Insights/Insights/AutoScaleApi/AutoscaleSettingResource.tsp:39](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/monitor/resource-manager/Microsoft.Insights/Insights/AutoScaleApi/AutoscaleSettingResource.tsp#L39) · **Bicep folder:** [monitor_1](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/monitor_1)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2015-04-01, 2021-05-01-preview
- **Problem:** `Microsoft.Insights/autoscalesettings` is defined in TypeSpec project `specification/monitor/resource-manager/Microsoft.Insights/Insights/AutoScaleApi`, which does not have 2015-04-01, 2021-05-01-preview; these Bicep versions are compared against another project that shares the folder.
- **Fix:** None in TypeSpec: these versions of this resource remain swagger-generated.
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/autoscalesettings/{autoscaleSettingName}` — `get` ([Microsoft.Insights/Insights/AutoScaleApi/AutoscaleSettingResource.tsp:39](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/monitor/resource-manager/Microsoft.Insights/Insights/AutoScaleApi/AutoscaleSettingResource.tsp#L39)), resolved as `Microsoft.Insights/autoscalesettings`
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/autoscalesettings/{autoscaleSettingName}` — `createOrUpdate` ([Microsoft.Insights/Insights/AutoScaleApi/AutoscaleSettingResource.tsp:50](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/monitor/resource-manager/Microsoft.Insights/Insights/AutoScaleApi/AutoscaleSettingResource.tsp#L50)), resolved as `Microsoft.Insights/autoscalesettings`
  - PATCH `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/autoscalesettings/{autoscaleSettingName}` — `update` ([Microsoft.Insights/Insights/AutoScaleApi/AutoscaleSettingResource.tsp:61](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/monitor/resource-manager/Microsoft.Insights/Insights/AutoScaleApi/AutoscaleSettingResource.tsp#L61)), resolved as `Microsoft.Insights/autoscalesettings`
  - DELETE `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/autoscalesettings/{autoscaleSettingName}` — `delete` ([Microsoft.Insights/Insights/AutoScaleApi/AutoscaleSettingResource.tsp:73](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/monitor/resource-manager/Microsoft.Insights/Insights/AutoScaleApi/AutoscaleSettingResource.tsp#L73)), resolved as `Microsoft.Insights/autoscalesettings`
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/autoscalesettings` — `listByResourceGroup` ([Microsoft.Insights/Insights/AutoScaleApi/AutoscaleSettingResource.tsp:84](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/monitor/resource-manager/Microsoft.Insights/Insights/AutoScaleApi/AutoscaleSettingResource.tsp#L84)), resolved as `Microsoft.Insights/autoscalesettings`
  - GET `/subscriptions/{subscriptionId}/providers/Microsoft.Insights/autoscalesettings` — `listBySubscription` ([Microsoft.Insights/Insights/AutoScaleApi/AutoscaleSettingResource.tsp:95](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/monitor/resource-manager/Microsoft.Insights/Insights/AutoScaleApi/AutoscaleSettingResource.tsp#L95)), resolved as `Microsoft.Insights/autoscalesettings`
- **Bicep:** [monitor_1/microsoft.insights/2015-04-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/monitor_1/microsoft.insights/2015-04-01/types.md) · [monitor_1/microsoft.insights/2021-05-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/monitor_1/microsoft.insights/2021-05-01-preview/types.md)
