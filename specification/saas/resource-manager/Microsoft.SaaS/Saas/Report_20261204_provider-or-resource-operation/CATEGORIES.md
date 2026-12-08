# Categorized ARM operation findings

- Spec: `specification/saas/resource-manager/Microsoft.SaaS/Saas`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Provider operation (3)

### PORO-B9CAD3602299DCA9 — Provider operation

**Operation:** [`Microsoft.SaaS.SaasSubscriptionLevelGlobal.validatePurchaseBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/saas/resource-manager/Microsoft.SaaS/Saas/subscriptionLevel.tsp#L80)  
**HTTP:** `POST /subscriptions/{subscriptionId}/providers/Microsoft.SaaS/validate`  
**Origin:** [Rule diagnostic](README.md#poro-b9cad3602299dca9)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** If this operation is genuinely provider-scoped, add `@providerOperation` or use a provider operation template.

**Evidence:**

- Subscription provider route; no registered resource instance matched.
- Successful response 200 body: `Microsoft.SaaS.ResourceValidationResult` (other).

### PORO-FCD4F965B203E17C — Provider operation

**Operation:** [`Microsoft.SaaS.SaasOperationStatuses.getTenantOperationStatus`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/saas/resource-manager/Microsoft.SaaS/Saas/tenantLevel.tsp#L64)  
**HTTP:** `GET /providers/Microsoft.SaaS/operationStatuses/{operationId}`  
**Origin:** [Rule diagnostic](README.md#poro-fcd4f965b203e17c)  
**Diagnostic:** This read operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** If this operation is genuinely provider-scoped, add `@providerOperation` or use a provider operation template.

**Evidence:**

- Tenant provider route; no registered resource instance matched.
- Successful response 200 body: `Azure.ResourceManager.CommonTypes.OperationStatusResult` (other).

### PORO-3BDD4A9FBD379EA1 — Provider operation

**Operation:** [`Microsoft.SaaS.SaasOperationStatuses.getSubscriptionOperationStatus`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/saas/resource-manager/Microsoft.SaaS/Saas/tenantLevel.tsp#L74)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.SaaS/operationStatuses/{operationId}`  
**Origin:** [Rule diagnostic](README.md#poro-3bdd4a9fbd379ea1)  
**Diagnostic:** This read operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** If this operation is genuinely provider-scoped, add `@providerOperation` or use a provider operation template.

**Evidence:**

- Subscription provider route; no registered resource instance matched.
- Successful response 200 body: `Azure.ResourceManager.CommonTypes.OperationStatusResult` (other).

## Needs review (1)

### PORO-D878DD8DF86682F9 — Needs review

**Operation:** [`Microsoft.SaaS.SaasSubscriptionLevelGlobal.validatePurchase`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/saas/resource-manager/Microsoft.SaaS/Saas/subscriptionLevel.tsp#L67)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SaaS/validate`  
**Origin:** [Rule diagnostic](README.md#poro-d878dd8df86682f9)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
