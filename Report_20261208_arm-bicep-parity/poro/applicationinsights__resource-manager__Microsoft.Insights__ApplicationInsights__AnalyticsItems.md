# PORO violations: applicationinsights › Microsoft.Insights/ApplicationInsights/AnalyticsItems

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [applicationinsights › Microsoft.Insights/ApplicationInsights/AnalyticsItems](../specs/applicationinsights__resource-manager__Microsoft.Insights__ApplicationInsights__AnalyticsItems.md)

## Type/function not in Bicep (4)

- [PORO-8FBEED805915D7F5](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/AnalyticsItems/routes.tsp#L20) `needs-review` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/microsoft.insights/components/{resourceName}/{scopePath}` — `list`
  - Bicep has no resource type `microsoft.insights/components/{scopePath}` in `applicationinsights`.
- [PORO-1760344641B9A5AB](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/AnalyticsItems/routes.tsp#L61) `needs-review` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/microsoft.insights/components/{resourceName}/{scopePath}/item` — `get`
  - Bicep has no resource type `microsoft.insights/components/{scopePath}` in `applicationinsights`.
- [PORO-82810F2DB676A6F8](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/AnalyticsItems/routes.tsp#L95) `needs-review` PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/microsoft.insights/components/{resourceName}/{scopePath}/item` — `put`
  - Bicep has no resource type `microsoft.insights/components/{scopePath}` in `applicationinsights`.
- [PORO-D27560E2581B46D8](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/AnalyticsItems/routes.tsp#L129) `needs-review` DELETE `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/microsoft.insights/components/{resourceName}/{scopePath}/item` — `delete`
  - Bicep has no resource type `microsoft.insights/components/{scopePath}` in `applicationinsights`.
