# provider-or-resource-operation details

- Spec: `specification/saas/resource-manager/Microsoft.SaaS/Saas`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/provider-or-resource-operation`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### PORO-D878DD8DF86682F9

**Operation:** [`Microsoft.SaaS.SaasSubscriptionLevelGlobal.validatePurchase`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/saas/resource-manager/Microsoft.SaaS/Saas/subscriptionLevel.tsp#L67)  
**Location:** [`specification/saas/resource-manager/Microsoft.SaaS/Saas/subscriptionLevel.tsp:67:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/saas/resource-manager/Microsoft.SaaS/Saas/subscriptionLevel.tsp#L67)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SaaS/validate`  
**Diagnostic (warning, unclassified):** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (review-operation-classification):** Review the operation's intended role. Use `@providerOperation` or a standard provider template only for a genuine provider operation. If it belongs to a resource, use `@armResourceAction` or a matching template with its registered model. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SaaS/validate`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-B9CAD3602299DCA9

**Operation:** [`Microsoft.SaaS.SaasSubscriptionLevelGlobal.validatePurchaseBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/saas/resource-manager/Microsoft.SaaS/Saas/subscriptionLevel.tsp#L80)  
**Location:** [`specification/saas/resource-manager/Microsoft.SaaS/Saas/subscriptionLevel.tsp:80:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/saas/resource-manager/Microsoft.SaaS/Saas/subscriptionLevel.tsp#L80)  
**HTTP:** `POST /subscriptions/{subscriptionId}/providers/Microsoft.SaaS/validate`  
**Diagnostic (warning, unclassified):** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (review-operation-classification):** Review the operation's intended role. Use `@providerOperation` or a standard provider template only for a genuine provider operation. If it belongs to a resource, use `@armResourceAction` or a matching template with its registered model. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `POST /subscriptions/{subscriptionId}/providers/Microsoft.SaaS/validate`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-FCD4F965B203E17C

**Operation:** [`Microsoft.SaaS.SaasOperationStatuses.getTenantOperationStatus`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/saas/resource-manager/Microsoft.SaaS/Saas/tenantLevel.tsp#L64)  
**Location:** [`specification/saas/resource-manager/Microsoft.SaaS/Saas/tenantLevel.tsp:64:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/saas/resource-manager/Microsoft.SaaS/Saas/tenantLevel.tsp#L64)  
**HTTP:** `GET /providers/Microsoft.SaaS/operationStatuses/{operationId}`  
**Diagnostic (warning, missing-resource):** This read operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (associate-resource-operation):** Review the operation's intended role. If it is a resource operation, use `@armResourceRead` or a matching template with its exact registered resource model; register that model if necessary. Only if it is genuinely provider-scoped, use `@providerOperation` or a standard provider operation template. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /providers/Microsoft.SaaS/operationStatuses/{operationId}`.
- The diagnostic describes a resource-shaped `read` operation; this is a route heuristic, not proof of the operation's intended role.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-3BDD4A9FBD379EA1

**Operation:** [`Microsoft.SaaS.SaasOperationStatuses.getSubscriptionOperationStatus`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/saas/resource-manager/Microsoft.SaaS/Saas/tenantLevel.tsp#L74)  
**Location:** [`specification/saas/resource-manager/Microsoft.SaaS/Saas/tenantLevel.tsp:74:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/saas/resource-manager/Microsoft.SaaS/Saas/tenantLevel.tsp#L74)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.SaaS/operationStatuses/{operationId}`  
**Diagnostic (warning, missing-resource):** This read operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (associate-resource-operation):** Review the operation's intended role. If it is a resource operation, use `@armResourceRead` or a matching template with its exact registered resource model; register that model if necessary. Only if it is genuinely provider-scoped, use `@providerOperation` or a standard provider operation template. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.SaaS/operationStatuses/{operationId}`.
- The diagnostic describes a resource-shaped `read` operation; this is a route heuristic, not proof of the operation's intended role.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.
