# monitor › Microsoft.Insights/Insights/ActivityLogAlertsApi

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/monitor/resource-manager/Microsoft.Insights/Insights/ActivityLogAlertsApi](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/monitor/resource-manager/Microsoft.Insights/Insights/ActivityLogAlertsApi)
- **Bicep folders:** `monitor_1`
- **TypeSpec issues:** 0 (0 needing work) · **complexity:** — · **via PORO:** 0 fixed, 0 related, 0 rule gap · **Bicep-specific:** 0
- **Other issues (library, emitter, missing resources; no spec change):** 1

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Version not in the TypeSpec project that defines the resource](#version-not-in-owning-project) | 1 | — |

<a id="version-not-in-owning-project"></a>
## Version not in the TypeSpec project that defines the resource (1)

<a id="version-not-in-owning-project-1"></a>
#### 1. `Microsoft.Insights/activityLogAlerts`

- **Fix type:** [Version not in the TypeSpec project that defines the resource](../fix-guide.md#version-not-in-owning-project) · size —
- **TypeSpec:** [monitor/resource-manager/Microsoft.Insights/Insights/ActivityLogAlertsApi](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/monitor/resource-manager/Microsoft.Insights/Insights/ActivityLogAlertsApi) · [Microsoft.Insights/Insights/ActivityLogAlertsApi/ActivityLogAlertResource.tsp:41](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/monitor/resource-manager/Microsoft.Insights/Insights/ActivityLogAlertsApi/ActivityLogAlertResource.tsp#L41) · **Bicep folder:** [monitor_1](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/monitor_1)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2026-01-01
- **Problem:** `Microsoft.Insights/activityLogAlerts` is defined in TypeSpec project `specification/monitor/resource-manager/Microsoft.Insights/Insights/ActivityLogAlertsApi`, which does not have 2026-01-01; these Bicep versions are compared against another project that shares the folder.
- **Fix:** None in TypeSpec: these versions of this resource remain swagger-generated.
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/activityLogAlerts/{activityLogAlertName}` — `get` ([Microsoft.Insights/Insights/ActivityLogAlertsApi/ActivityLogAlertResource.tsp:41](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/monitor/resource-manager/Microsoft.Insights/Insights/ActivityLogAlertsApi/ActivityLogAlertResource.tsp#L41)), resolved as `Microsoft.Insights/activityLogAlerts`
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/activityLogAlerts/{activityLogAlertName}` — `createOrUpdate` ([Microsoft.Insights/Insights/ActivityLogAlertsApi/ActivityLogAlertResource.tsp:49](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/monitor/resource-manager/Microsoft.Insights/Insights/ActivityLogAlertsApi/ActivityLogAlertResource.tsp#L49)), resolved as `Microsoft.Insights/activityLogAlerts`
  - PATCH `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/activityLogAlerts/{activityLogAlertName}` — `update` ([Microsoft.Insights/Insights/ActivityLogAlertsApi/ActivityLogAlertResource.tsp:58](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/monitor/resource-manager/Microsoft.Insights/Insights/ActivityLogAlertsApi/ActivityLogAlertResource.tsp#L58)), resolved as `Microsoft.Insights/activityLogAlerts`
  - DELETE `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/activityLogAlerts/{activityLogAlertName}` — `delete` ([Microsoft.Insights/Insights/ActivityLogAlertsApi/ActivityLogAlertResource.tsp:67](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/monitor/resource-manager/Microsoft.Insights/Insights/ActivityLogAlertsApi/ActivityLogAlertResource.tsp#L67)), resolved as `Microsoft.Insights/activityLogAlerts`
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/activityLogAlerts` — `listByResourceGroup` ([Microsoft.Insights/Insights/ActivityLogAlertsApi/ActivityLogAlertResource.tsp:75](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/monitor/resource-manager/Microsoft.Insights/Insights/ActivityLogAlertsApi/ActivityLogAlertResource.tsp#L75)), resolved as `Microsoft.Insights/activityLogAlerts`
  - GET `/subscriptions/{subscriptionId}/providers/Microsoft.Insights/activityLogAlerts` — `listBySubscriptionId` ([Microsoft.Insights/Insights/ActivityLogAlertsApi/ActivityLogAlertResource.tsp:84](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/monitor/resource-manager/Microsoft.Insights/Insights/ActivityLogAlertsApi/ActivityLogAlertResource.tsp#L84)), resolved as `Microsoft.Insights/activityLogAlerts`
- **Bicep:** [monitor_1/microsoft.insights/2026-01-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/monitor_1/microsoft.insights/2026-01-01/types.md)
