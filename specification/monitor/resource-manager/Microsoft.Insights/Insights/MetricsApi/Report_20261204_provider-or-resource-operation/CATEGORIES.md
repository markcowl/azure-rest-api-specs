# Categorized ARM operation findings

- Spec: `specification/monitor/resource-manager/Microsoft.Insights/Insights/MetricsApi`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Needs review (1)

### PORO-EA1565EB99422463 — Needs review

**Operation:** [`MetricsApi.MetricNamespacesOperationGroup.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/monitor/resource-manager/Microsoft.Insights/Insights/MetricsApi/routes.tsp#L87)  
**HTTP:** `GET /{resourceUri}/providers/microsoft.insights/metricNamespaces`  
**Origin:** [Rule diagnostic](README.md#poro-ea1565eb99422463)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `MetricsApi.MetricNamespaceCollection` (resource-list).
