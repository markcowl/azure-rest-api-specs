# PORO violations: datadog › Microsoft.Datadog/Datadog

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [datadog › Microsoft.Datadog/Datadog](../specs/datadog__resource-manager__Microsoft.Datadog__Datadog.md)

## No change to Bicep types (2)

- [AUDIT-B437EDE2F08CBD33](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/datadog/resource-manager/Microsoft.Datadog/Datadog/DatadogMonitorResource.tsp#L52) `wrong-operation-decorator` PATCH `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Datadog/monitors/{monitorName}` — `update`
  - Bicep's `Microsoft.Datadog/monitors` already matches TypeSpec for the compared versions (this PATCH is not needed to derive it, or the versions differ).
- [AUDIT-302EF99D451D477D](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/datadog/resource-manager/Microsoft.Datadog/Datadog/MonitoredSubscriptionProperties.tsp#L54) `wrong-operation-decorator` PATCH `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Datadog/monitors/{monitorName}/monitoredSubscriptions/{configurationName}` — `update`
  - Bicep's `Microsoft.Datadog/monitors/monitoredSubscriptions` already matches TypeSpec for the compared versions (this PATCH is not needed to derive it, or the versions differ).
