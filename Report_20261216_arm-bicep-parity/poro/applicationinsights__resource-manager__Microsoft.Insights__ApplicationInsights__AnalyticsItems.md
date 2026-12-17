# PORO violations: applicationinsights › Microsoft.Insights/ApplicationInsights/AnalyticsItems

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [applicationinsights › Microsoft.Insights/ApplicationInsights/AnalyticsItems](../specs/applicationinsights__resource-manager__Microsoft.Insights__ApplicationInsights__AnalyticsItems.md)

## Type/function not in Bicep (4)

- [PORO-72C8DF953F164CB9](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/AnalyticsItems/routes.tsp#L21) `needs-review` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/microsoft.insights/components/{resourceName}/{scopePath}` — `list`
  - Bicep has no resource type `microsoft.insights/components/{scopePath}` in `applicationinsights`.
- [PORO-460B319339221F2E](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/AnalyticsItems/routes.tsp#L63) `needs-review` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/microsoft.insights/components/{resourceName}/{scopePath}/item` — `get`
  - Bicep has no resource type `microsoft.insights/components/{scopePath}` in `applicationinsights`.
- [PORO-C4B2B175706A9219](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/AnalyticsItems/routes.tsp#L100) `needs-review` PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/microsoft.insights/components/{resourceName}/{scopePath}/item` — `put`
  - Bicep has no resource type `microsoft.insights/components/{scopePath}` in `applicationinsights`.
- [PORO-899429FD4C323EC0](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/AnalyticsItems/routes.tsp#L135) `needs-review` DELETE `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/microsoft.insights/components/{resourceName}/{scopePath}/item` — `delete`
  - Bicep has no resource type `microsoft.insights/components/{scopePath}` in `applicationinsights`.
