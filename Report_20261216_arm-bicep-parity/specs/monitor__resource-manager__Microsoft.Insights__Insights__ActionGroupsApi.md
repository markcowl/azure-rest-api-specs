# monitor › Microsoft.Insights/Insights/ActionGroupsApi

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/monitor/resource-manager/Microsoft.Insights/Insights/ActionGroupsApi](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/monitor/resource-manager/Microsoft.Insights/Insights/ActionGroupsApi)
- **Bicep folders:** `monitor_1`
- **TypeSpec issues:** 0 (0 needing work) · **complexity:** — · **via PORO:** 0 fixed, 0 related, 0 rule gap · **Bicep-specific:** 0
- **Other issues (library, emitter, missing resources; no spec change):** 3

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Bicep api-versions not in TypeSpec](#version-not-in-typespec) | 1 | — |
| [Version not in the TypeSpec project that defines the resource](#version-not-in-owning-project) | 2 | — |

<a id="version-not-in-typespec"></a>
## Bicep api-versions not in TypeSpec (1)

<a id="version-not-in-typespec-1"></a>
#### 1. Bicep api-versions not in TypeSpec

- **Fix type:** [Bicep api-versions not in TypeSpec](../fix-guide.md#version-not-in-typespec) · size —
- **TypeSpec:** [monitor/resource-manager/Microsoft.Insights/Insights/ActionGroupsApi](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/monitor/resource-manager/Microsoft.Insights/Insights/ActionGroupsApi) · **Bicep folder:** [monitor_1](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/monitor_1)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2014-04-01, 2015-07-01, 2017-03-01-preview, 2017-04-01, 2017-05-01-preview, 2018-03-01, 2018-04-16, 2018-06-01-preview, 2018-09-01, 2019-06-01, 2019-10-17-preview, 2019-11-01-preview, 2020-01-01-preview, 2020-05-01-preview, 2020-10-01, 2021-02-01-preview, 2021-04-01, 2021-07-01-preview, 2021-08-01, 2021-09-01, 2021-09-01-preview, 2022-04-01, 2022-06-01, 2022-06-15, 2022-08-01-preview, 2023-01-01, 2023-03-11, 2023-03-15-preview, 2023-09-01-preview, 2023-12-01, 2026-03-01
- **Problem:** 31/47 bicep api-versions have no TypeSpec version: 2014-04-01, 2015-07-01, 2017-03-01-preview, 2017-04-01, 2017-05-01-preview, 2018-03-01, 2018-04-16, 2018-06-01-preview, 2018-09-01, 2019-06-01, 2019-10-17-preview, 2019-11-01-preview, 2020-01-01-preview, 2020-05-01-preview, 2020-10-01, 2021-02-01-preview, 2021-04-01, 2021-07-01-preview, 2021-08-01, 2021-09-01, 2021-09-01-preview, 2022-04-01, 2022-06-01, 2022-06-15, 2022-08-01-preview, 2023-01-01, 2023-03-11, 2023-03-15-preview, 2023-09-01-preview, 2023-12-01, 2026-03-01
- **Fix:** None in TypeSpec: these versions remain swagger-generated (hybrid generation).

<a id="version-not-in-owning-project"></a>
## Version not in the TypeSpec project that defines the resource (2)

<a id="version-not-in-owning-project-2"></a>
#### 2. `microsoft.insights/actionGroups`

- **Fix type:** [Version not in the TypeSpec project that defines the resource](../fix-guide.md#version-not-in-owning-project) · size —
- **TypeSpec:** [monitor/resource-manager/Microsoft.Insights/Insights/ActionGroupsApi](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/monitor/resource-manager/Microsoft.Insights/Insights/ActionGroupsApi) · [Microsoft.Insights/Insights/ActionGroupsApi/ActionGroupResource.tsp:67](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/monitor/resource-manager/Microsoft.Insights/Insights/ActionGroupsApi/ActionGroupResource.tsp#L67) · **Bicep folder:** [monitor_1](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/monitor_1)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2019-03-01
- **Problem:** `microsoft.insights/actionGroups` is defined in TypeSpec project `specification/monitor/resource-manager/Microsoft.Insights/Insights/ActionGroupsApi`, which does not have 2019-03-01; these Bicep versions are compared against another project that shares the folder.
- **Fix:** None in TypeSpec: these versions of this resource remain swagger-generated.
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/actionGroups/{actionGroupName}` — `get` ([Microsoft.Insights/Insights/ActionGroupsApi/ActionGroupResource.tsp:67](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/monitor/resource-manager/Microsoft.Insights/Insights/ActionGroupsApi/ActionGroupResource.tsp#L67)), resolved as `Microsoft.Insights/actionGroups`
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/actionGroups/{actionGroupName}` — `createOrUpdate` ([Microsoft.Insights/Insights/ActionGroupsApi/ActionGroupResource.tsp:77](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/monitor/resource-manager/Microsoft.Insights/Insights/ActionGroupsApi/ActionGroupResource.tsp#L77)), resolved as `Microsoft.Insights/actionGroups`
  - PATCH `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/actionGroups/{actionGroupName}` — `update` ([Microsoft.Insights/Insights/ActionGroupsApi/ActionGroupResource.tsp:88](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/monitor/resource-manager/Microsoft.Insights/Insights/ActionGroupsApi/ActionGroupResource.tsp#L88)), resolved as `Microsoft.Insights/actionGroups`
  - DELETE `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/actionGroups/{actionGroupName}` — `delete` ([Microsoft.Insights/Insights/ActionGroupsApi/ActionGroupResource.tsp:99](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/monitor/resource-manager/Microsoft.Insights/Insights/ActionGroupsApi/ActionGroupResource.tsp#L99)), resolved as `Microsoft.Insights/actionGroups`
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/actionGroups` — `listByResourceGroup` ([Microsoft.Insights/Insights/ActionGroupsApi/ActionGroupResource.tsp:109](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/monitor/resource-manager/Microsoft.Insights/Insights/ActionGroupsApi/ActionGroupResource.tsp#L109)), resolved as `Microsoft.Insights/actionGroups`
  - GET `/subscriptions/{subscriptionId}/providers/Microsoft.Insights/actionGroups` — `listBySubscriptionId` ([Microsoft.Insights/Insights/ActionGroupsApi/ActionGroupResource.tsp:119](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/monitor/resource-manager/Microsoft.Insights/Insights/ActionGroupsApi/ActionGroupResource.tsp#L119)), resolved as `Microsoft.Insights/actionGroups`
- **Bicep:** [monitor_1/microsoft.insights/2019-03-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/monitor_1/microsoft.insights/2019-03-01/types.md)

<a id="version-not-in-owning-project-3"></a>
#### 3. `microsoft.insights/actionGroups`

- **Fix type:** [Version not in the TypeSpec project that defines the resource](../fix-guide.md#version-not-in-owning-project) · size —
- **TypeSpec:** [monitor/resource-manager/Microsoft.Insights/Insights/ActionGroupsApi](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/monitor/resource-manager/Microsoft.Insights/Insights/ActionGroupsApi) · [Microsoft.Insights/Insights/ActionGroupsApi/ActionGroupResource.tsp:161](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/monitor/resource-manager/Microsoft.Insights/Insights/ActionGroupsApi/ActionGroupResource.tsp#L161) · **Bicep folder:** [monitor_1](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/monitor_1)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2019-03-01
- **Problem:** `microsoft.insights/actionGroups` is defined in TypeSpec project `specification/monitor/resource-manager/Microsoft.Insights/Insights/ActionGroupsApi`, which does not have 2019-03-01; these Bicep versions are compared against another project that shares the folder.
- **Fix:** None in TypeSpec: these versions of this resource remain swagger-generated.
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/actionGroups/{actionGroupName}/subscribe` — `enableReceiver` ([Microsoft.Insights/Insights/ActionGroupsApi/ActionGroupResource.tsp:161](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/monitor/resource-manager/Microsoft.Insights/Insights/ActionGroupsApi/ActionGroupResource.tsp#L161)), resolved as `Microsoft.Insights/actionGroups`
- **Bicep:** [monitor_1/microsoft.insights/2019-03-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/monitor_1/microsoft.insights/2019-03-01/types.md)
