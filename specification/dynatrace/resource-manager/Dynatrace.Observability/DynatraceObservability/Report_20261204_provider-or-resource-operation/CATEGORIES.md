# Categorized ARM operation findings

- Spec: `specification/dynatrace/resource-manager/Dynatrace.Observability/DynatraceObservability`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Provider operation (1)

### PORO-45DB20C0F24AEC33 — Provider operation

**Operation:** [`Dynatrace.Observability.CreationSupportedOperationGroup.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/dynatrace/resource-manager/Dynatrace.Observability/DynatraceObservability/routes.tsp#L49)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Dynatrace.Observability/subscriptionStatuses/{dynatraceEnvironmentId}`  
**Origin:** [Rule diagnostic](README.md#poro-45db20c0f24aec33)  
**Diagnostic:** This read operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** If this operation is genuinely provider-scoped, add `@providerOperation` or use a provider operation template.

**Evidence:**

- Subscription provider route; no registered resource instance matched.
- Successful response 200 body: `Dynatrace.Observability.CreateResourceSupportedResponse` (other).
