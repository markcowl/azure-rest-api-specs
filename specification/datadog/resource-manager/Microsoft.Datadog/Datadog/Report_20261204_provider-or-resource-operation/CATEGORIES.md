# Categorized ARM operation findings

- Spec: `specification/datadog/resource-manager/Microsoft.Datadog/Datadog`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Wrong operation decorator (2)

### AUDIT-21CC5351023781AE — Wrong operation decorator

**Operation:** [`Microsoft.Datadog.DatadogMonitorResources.update`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/datadog/resource-manager/Microsoft.Datadog/Datadog/DatadogMonitorResource.tsp#L52)  
**HTTP:** `PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Datadog/monitors/{monitorName}`  
**Origin:** Supplementary potential finding; not emitted by the rule  
**Recommended fix:** Review the intended semantics and use `@armResourceUpdate` or the corresponding template for `DatadogMonitorResource` rather than the current `createOrUpdate` classification.

**Evidence:**

- Currently associated resource: `DatadogMonitorResource` (`Microsoft.Datadog/monitors`).
- Matching registered resource: `DatadogMonitorResource` (`Microsoft.Datadog/monitors`); https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/datadog/resource-manager/Microsoft.Datadog/Datadog/DatadogMonitorResource.tsp#L16
- Current operation category: `createOrUpdate`; route suggests `update`.

### AUDIT-1FBAC9706DD5682E — Wrong operation decorator

**Operation:** [`Microsoft.Datadog.MonitoredSubscriptions.update`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/datadog/resource-manager/Microsoft.Datadog/Datadog/MonitoredSubscriptionProperties.tsp#L54)  
**HTTP:** `PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Datadog/monitors/{monitorName}/monitoredSubscriptions/{configurationName}`  
**Origin:** Supplementary potential finding; not emitted by the rule  
**Recommended fix:** Review the intended semantics and use `@armResourceUpdate` or the corresponding template for `MonitoredSubscriptionProperties` rather than the current `createOrUpdate` classification.

**Evidence:**

- Currently associated resource: `MonitoredSubscriptionProperties` (`Microsoft.Datadog/monitors/monitoredSubscriptions`).
- Matching registered resource: `MonitoredSubscriptionProperties` (`Microsoft.Datadog/monitors/monitoredSubscriptions`); https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/datadog/resource-manager/Microsoft.Datadog/Datadog/MonitoredSubscriptionProperties.tsp#L14
- Current operation category: `createOrUpdate`; route suggests `update`.
