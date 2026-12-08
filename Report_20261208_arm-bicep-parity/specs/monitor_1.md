# monitor_1

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟠 Resource gaps  
**Spec service:** `monitor`  
**Bicep sources (log.out):** `specification/monitor/resource-manager/Microsoft.Insights/Insights/readme.md`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/monitor/resource-manager/Microsoft.Insights/Insights/ActionGroupsApi` | descendant | 2024-10-01-preview | ok |
| `specification/monitor/resource-manager/Microsoft.Insights/Insights/ActivityLogAlertsApi` | descendant | 2023-01-01-preview | ok |
| `specification/monitor/resource-manager/Microsoft.Insights/Insights/ActivityLogsApi` | descendant | 2015-04-01 | ok |
| `specification/monitor/resource-manager/Microsoft.Insights/Insights/AlertRulesIncidentsApi` | descendant | 2016-03-01 | ok |
| `specification/monitor/resource-manager/Microsoft.Insights/Insights/AutoScaleApi` | descendant | 2022-10-01, 2025-09-01-preview | ok |
| `specification/monitor/resource-manager/Microsoft.Insights/Insights/DataCollectionApi` | descendant | 2024-03-11 | ok |
| `specification/monitor/resource-manager/Microsoft.Insights/Insights/DiagnosticsSettings` | descendant | 2021-05-01-preview | ok |
| `specification/monitor/resource-manager/Microsoft.Insights/Insights/LogProfilesApi` | descendant | 2016-03-01 | ok |
| `specification/monitor/resource-manager/Microsoft.Insights/Insights/MetricAlertApi` | descendant | 2024-03-01-preview, 2026-01-01 | ok |
| `specification/monitor/resource-manager/Microsoft.Insights/Insights/MetricBaselinesApi` | descendant | 2019-03-01 | ok |
| `specification/monitor/resource-manager/Microsoft.Insights/Insights/MetricsApi` | descendant | 2024-02-01 | ok |
| `specification/monitor/resource-manager/Microsoft.Insights/Insights/NetworkSecurityPerimeterApi` | descendant | 2021-10-01 | ok |
| `specification/monitor/resource-manager/Microsoft.Insights/Insights/PrivateLinkScopesApi` | descendant | 2023-06-01-preview | ok |
| `specification/monitor/resource-manager/Microsoft.Insights/Insights/ScheduledQueryRuleApi` | descendant | 2025-01-01-preview | ok |
| `specification/monitor/resource-manager/Microsoft.Insights/Insights/ServiceDiagnosticsSettingsApi` | descendant | 2016-09-01 | ok |
| `specification/monitor/resource-manager/Microsoft.Insights/Insights/TenantActionGroups` | descendant | 2023-05-01-preview | ok |
| `specification/monitor/resource-manager/Microsoft.Insights/Insights/VmInsightsOnboarding` | descendant | 2018-11-27-preview | ok |

## Versions

- Bicep api-versions (47): 2014-04-01, 2015-04-01, 2015-07-01, 2016-03-01, 2016-09-01, 2017-03-01-preview, 2017-04-01, 2017-05-01-preview, 2018-03-01, 2018-04-16, 2018-06-01-preview, 2018-09-01, 2018-11-27-preview, 2019-03-01, 2019-06-01, 2019-10-17-preview, 2019-11-01-preview, 2020-01-01-preview, 2020-05-01-preview, 2020-10-01, 2021-02-01-preview, 2021-04-01, 2021-05-01-preview, 2021-07-01-preview, 2021-08-01, 2021-09-01, 2021-09-01-preview, 2021-10-01, 2022-04-01, 2022-06-01, 2022-06-15, 2022-08-01-preview, 2022-10-01, 2023-01-01, 2023-01-01-preview, 2023-03-11, 2023-03-15-preview, 2023-06-01-preview, 2023-09-01-preview, 2023-12-01, 2024-03-01-preview, 2024-03-11, 2024-10-01-preview, 2025-01-01-preview, 2025-09-01-preview, 2026-01-01, 2026-03-01
- TypeSpec versions (18): 2015-04-01, 2016-03-01, 2016-09-01, 2018-11-27-preview, 2019-03-01, 2021-05-01-preview, 2021-10-01, 2022-10-01, 2023-01-01-preview, 2023-05-01-preview, 2023-06-01-preview, 2024-02-01, 2024-03-01-preview, 2024-03-11, 2024-10-01-preview, 2025-01-01-preview, 2025-09-01-preview, 2026-01-01
- Compared: 2015-04-01, 2016-03-01, 2016-09-01, 2018-11-27-preview, 2019-03-01, 2021-05-01-preview, 2021-10-01, 2022-10-01, 2023-01-01-preview, 2023-06-01-preview, 2024-03-01-preview, 2024-03-11, 2024-10-01-preview, 2025-01-01-preview, 2025-09-01-preview, 2026-01-01

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 26 | 19 | 19 | 7 | 0 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| blocker | [Resource absent from TypeSpec](../issues.md#resourcemissing-in-typespec) | microsoft.insights/actionGroups | 2019-03-01 | bicep resource has no corresponding TypeSpec resource or operation path |
| blocker | [Resource absent from TypeSpec](../issues.md#resourcemissing-in-typespec) | Microsoft.Insights/activityLogAlerts | 2026-01-01 | bicep resource has no corresponding TypeSpec resource or operation path |
| blocker | [Resource absent from TypeSpec](../issues.md#resourcemissing-in-typespec) | Microsoft.Insights/autoscalesettings | 2015-04-01, 2021-05-01-preview | bicep resource has no corresponding TypeSpec resource or operation path |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.Insights/actionGroups/networkSecurityPerimeterConfigurations | 2021-10-01 | bicep resource has operations in TypeSpec (operation GET getNSP dropped by resolveArmResources) but resolveArmResources does not return it as a resource |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.Insights/dataCollectionEndpoints/networkSecurityPerimeterConfigurations | 2021-10-01 | bicep resource has operations in TypeSpec (operation GET getNSP dropped by resolveArmResources) but resolveArmResources does not return it as a resource |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.Insights/scheduledQueryRules/networkSecurityPerimeterConfigurations | 2021-10-01 | bicep resource has operations in TypeSpec (operation GET getNSP dropped by resolveArmResources) but resolveArmResources does not return it as a resource |
| major | [Operation dropped by resolveArmResources](../issues.md#libraryoperation-dropped) | Microsoft.Insights/tenantActionGroups/createNotifications | * | 1 operation(s) not returned by resolveArmResources: POST createNotificationsAtTenantActionGroupResourceLevel |
| major | [Operation dropped by resolveArmResources](../issues.md#libraryoperation-dropped) | microsoft.Insights/tenantActionGroups/notificationStatus | * | 1 operation(s) not returned by resolveArmResources: GET getTestNotificationsAtTenantActionGroupResourceLevel |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Insights/actionGroups/networkSecurityPerimeterConfigurations/reconcile | * | 1 operation(s) not returned by resolveArmResources: POST NetworkSecurityPerimeterConfigurations.reconcileNSP |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Insights/dataCollectionEndpoints/networkSecurityPerimeterConfigurations/reconcile | * | 1 operation(s) not returned by resolveArmResources: POST DataCollectionEndpoints.reconcileNSP |
| major | [Interface operation not associated with any resource](../issues.md#operationunassociated) | Microsoft.Insights/scheduledQueryRules/networkSecurityPerimeterConfigurations/reconcile | * | 1 operation(s) not returned by resolveArmResources: POST ScheduledQueryRule.reconcileNSP |
| minor | [Resource function (list*) not attached](../issues.md#functionmissing) | microsoft.insights/actionGroups | 2019-03-01 | bicep function subscribe on microsoft.insights/actionGroups has no POST action/list in TypeSpec resource operations |
| info | [Bicep api-versions not present in TypeSpec](../issues.md#coveragemissing-versions) |  | * | 31/47 bicep api-versions have no TypeSpec version (2023-03-15-preview, 2023-09-01-preview, 2023-12-01, 2026-03-01, …) |

## Recommendations

- **Resource absent from TypeSpec** — Verify the swagger for that version; add the resource (often a separately-maintained swagger file pulled in by the readme tag).
- **Operations exist but no ARM resource is resolved** — Model as a resource (`@armResourceOperations` interface over TrackedResource/ProxyResource/ExtensionResource with `ArmResourceRead`/`ArmResourceCreateOrReplace*`).
- **Operation dropped by resolveArmResources** — typespec-azure: return interface-less ARM operations in `providerOperations`. Spec workaround: move ops into an `interface` (also satisfies `arm-resource-interface-requires-decorator`, currently suppressed).
- **Interface operation not associated with any resource** — Use ArmResource* templates scoped to the right resource/parent (or `@armResourceOperations(Resource)`), so the path aligns with a resource instance path.
- **Resource function (list*) not attached** — Model `listKeys`-style POSTs as `ArmResourceActionSync` on the resource interface.
