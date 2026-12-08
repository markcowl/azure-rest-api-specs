# Categorized ARM operation findings

- Spec: `specification/subscription/resource-manager/Microsoft.Subscription/Subscription`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Provider operation (1)

### PORO-9E66A686603AB554 — Provider operation

**Operation:** [`Microsoft.Subscription.SubscriptionOperationOperationGroup.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/subscription/resource-manager/Microsoft.Subscription/Subscription/routes.tsp#L89)  
**HTTP:** `GET /providers/Microsoft.Subscription/subscriptionOperations/{operationId}`  
**Origin:** [Rule diagnostic](README.md#poro-9e66a686603ab554)  
**Diagnostic:** This read operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** If this operation is genuinely provider-scoped, add `@providerOperation` or use a provider operation template.

**Evidence:**

- Tenant provider route; no registered resource instance matched.
- Successful response 200 body: `Microsoft.Subscription.SubscriptionCreationResult` (other).
- Successful response 202 has no body.

## Needs review (1)

### PORO-6886E1D9B14748E1 — Needs review

**Operation:** [`Microsoft.Subscription.SubscriptionOperationGroup.acceptOwnership`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/subscription/resource-manager/Microsoft.Subscription/Subscription/routes.tsp#L57)  
**HTTP:** `POST /providers/Microsoft.Subscription/subscriptions/{subscriptionId}/acceptOwnership`  
**Origin:** [Rule diagnostic](README.md#poro-6886e1d9b14748e1)  
**Diagnostic:** This action operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
