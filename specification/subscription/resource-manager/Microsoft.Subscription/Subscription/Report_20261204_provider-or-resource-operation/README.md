# provider-or-resource-operation details

- Spec: `specification/subscription/resource-manager/Microsoft.Subscription/Subscription`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/provider-or-resource-operation`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### PORO-6886E1D9B14748E1

**Operation:** [`Microsoft.Subscription.SubscriptionOperationGroup.acceptOwnership`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/subscription/resource-manager/Microsoft.Subscription/Subscription/routes.tsp#L57)  
**Location:** [`specification/subscription/resource-manager/Microsoft.Subscription/Subscription/routes.tsp:57:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/subscription/resource-manager/Microsoft.Subscription/Subscription/routes.tsp#L57)  
**HTTP:** `POST /providers/Microsoft.Subscription/subscriptions/{subscriptionId}/acceptOwnership`  
**Diagnostic (warning, missing-resource):** This action operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (associate-resource-operation):** Review the operation's intended role. If it is a resource operation, use `@armResourceAction` or a matching template with its exact registered resource model; register that model if necessary. Only if it is genuinely provider-scoped, use `@providerOperation` or a standard provider operation template. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `POST /providers/Microsoft.Subscription/subscriptions/{subscriptionId}/acceptOwnership`.
- The diagnostic describes a resource-shaped `action` operation; this is a route heuristic, not proof of the operation's intended role.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-9E66A686603AB554

**Operation:** [`Microsoft.Subscription.SubscriptionOperationOperationGroup.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/subscription/resource-manager/Microsoft.Subscription/Subscription/routes.tsp#L89)  
**Location:** [`specification/subscription/resource-manager/Microsoft.Subscription/Subscription/routes.tsp:89:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/subscription/resource-manager/Microsoft.Subscription/Subscription/routes.tsp#L89)  
**HTTP:** `GET /providers/Microsoft.Subscription/subscriptionOperations/{operationId}`  
**Diagnostic (warning, missing-resource):** This read operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (associate-resource-operation):** Review the operation's intended role. If it is a resource operation, use `@armResourceRead` or a matching template with its exact registered resource model; register that model if necessary. Only if it is genuinely provider-scoped, use `@providerOperation` or a standard provider operation template. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /providers/Microsoft.Subscription/subscriptionOperations/{operationId}`.
- The diagnostic describes a resource-shaped `read` operation; this is a route heuristic, not proof of the operation's intended role.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.
