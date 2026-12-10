# PORO violations: datadog › Microsoft.Datadog/Datadog

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [datadog › Microsoft.Datadog/Datadog](../specs/datadog__resource-manager__Microsoft.Datadog__Datadog.md)

## No change to Bicep types (2)

- [AUDIT-0BE3A402BC87F245](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/datadog/resource-manager/Microsoft.Datadog/Datadog/DatadogMonitorResource.tsp#L52) `wrong-operation-decorator` PATCH `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Datadog/monitors/{monitorName}` — `update`
  - Bicep's `Microsoft.Datadog/monitors` already matches TypeSpec for the compared versions (this PATCH is not needed to derive it, or the versions differ).
- [AUDIT-C009A0682DFBC6CD](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/datadog/resource-manager/Microsoft.Datadog/Datadog/MonitoredSubscriptionProperties.tsp#L54) `wrong-operation-decorator` PATCH `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Datadog/monitors/{monitorName}/monitoredSubscriptions/{configurationName}` — `update`
  - Bicep's `Microsoft.Datadog/monitors/monitoredSubscriptions` already matches TypeSpec for the compared versions (this PATCH is not needed to derive it, or the versions differ).
