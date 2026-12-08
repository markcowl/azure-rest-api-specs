# Categorized ARM operation findings

- Spec: `specification/advisor/resource-manager/Microsoft.Advisor/Advisor`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Unregistered resource (3)

### PORO-F8C092E2C4C645E6 — Unregistered resource

**Operation:** [`Microsoft.Advisor.ConfigurationsOperationGroup.createInSubscription`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/advisor/resource-manager/Microsoft.Advisor/Advisor/routes.tsp#L39)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/providers/Microsoft.Advisor/configurations/{configurationName}`  
**Origin:** [Rule diagnostic](README.md#poro-f8c092e2c4c645e6)  
**Diagnostic:** This createOrUpdate operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** If `Microsoft.Advisor.ConfigData` is the resource for this route, register it with the appropriate ARM resource registration decorator or resource template, and associate this operation with it using the appropriate resource operation decorator or template.

**Evidence:**

- The successful response uses ARM resource model `Microsoft.Advisor.ConfigData`, which is not registered.
- Successful response 200 body: `Microsoft.Advisor.ConfigData` (resource).

### PORO-CF5002511E6514C9 — Unregistered resource

**Operation:** [`Microsoft.Advisor.ConfigurationsOperationGroup.listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/advisor/resource-manager/Microsoft.Advisor/Advisor/routes.tsp#L64)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Advisor/configurations`  
**Origin:** [Rule diagnostic](README.md#poro-cf5002511e6514c9)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** If `Microsoft.Advisor.ConfigData` is the resource for this route, register it with the appropriate ARM resource registration decorator or resource template, and associate this operation with it using the appropriate resource operation decorator or template.

**Evidence:**

- The successful response uses ARM resource model `Microsoft.Advisor.ConfigData`, which is not registered.
- Successful response 200 body: `Microsoft.Advisor.ConfigurationListResult` (resource-list).

### PORO-6541D71D331958F2 — Unregistered resource

**Operation:** [`Microsoft.Advisor.ConfigurationsOperationGroup.createInResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/advisor/resource-manager/Microsoft.Advisor/Advisor/routes.tsp#L82)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Advisor/configurations/{configurationName}`  
**Origin:** [Rule diagnostic](README.md#poro-6541d71d331958f2)  
**Diagnostic:** This createOrUpdate operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** If `Microsoft.Advisor.ConfigData` is the resource for this route, register it with the appropriate ARM resource registration decorator or resource template, and associate this operation with it using the appropriate resource operation decorator or template.

**Evidence:**

- The successful response uses ARM resource model `Microsoft.Advisor.ConfigData`, which is not registered.
- Successful response 200 body: `Microsoft.Advisor.ConfigData` (resource).

## Provider operation (1)

### PORO-92030DA610C346EE — Provider operation

**Operation:** [`Microsoft.Advisor.RecommendationsOperationGroup.getGenerateStatus`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/advisor/resource-manager/Microsoft.Advisor/Advisor/routes.tsp#L135)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Advisor/generateRecommendations/{operationId}`  
**Origin:** [Rule diagnostic](README.md#poro-92030da610c346ee)  
**Diagnostic:** This read operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** If this operation is genuinely provider-scoped, add `@providerOperation` or use a provider operation template.

**Evidence:**

- Subscription provider route; no registered resource instance matched.
- Successful response 202 has no body.
- Successful response 204 has no body.
