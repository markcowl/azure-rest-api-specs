# provider-or-resource-operation details

- Spec: `specification/advisor/resource-manager/Microsoft.Advisor/Advisor`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/provider-or-resource-operation`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### PORO-F8C092E2C4C645E6

**Operation:** [`Microsoft.Advisor.ConfigurationsOperationGroup.createInSubscription`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/advisor/resource-manager/Microsoft.Advisor/Advisor/routes.tsp#L39)  
**Location:** [`specification/advisor/resource-manager/Microsoft.Advisor/Advisor/routes.tsp:39:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/advisor/resource-manager/Microsoft.Advisor/Advisor/routes.tsp#L39)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/providers/Microsoft.Advisor/configurations/{configurationName}`  
**Diagnostic (warning, missing-resource):** This createOrUpdate operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (associate-resource-operation):** Review the operation's intended role. If it is a resource operation, use `@armResourceCreateOrUpdate` or a matching template with its exact registered resource model; register that model if necessary. Only if it is genuinely provider-scoped, use `@providerOperation` or a standard provider operation template. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `PUT /subscriptions/{subscriptionId}/providers/Microsoft.Advisor/configurations/{configurationName}`.
- The diagnostic describes a resource-shaped `createOrUpdate` operation; this is a route heuristic, not proof of the operation's intended role.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-CF5002511E6514C9

**Operation:** [`Microsoft.Advisor.ConfigurationsOperationGroup.listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/advisor/resource-manager/Microsoft.Advisor/Advisor/routes.tsp#L64)  
**Location:** [`specification/advisor/resource-manager/Microsoft.Advisor/Advisor/routes.tsp:64:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/advisor/resource-manager/Microsoft.Advisor/Advisor/routes.tsp#L64)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Advisor/configurations`  
**Diagnostic (warning, unclassified):** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (review-operation-classification):** Review the operation's intended role. Use `@providerOperation` or a standard provider template only for a genuine provider operation. If it belongs to a resource, use `@armResourceRead` or `@armResourceList` or a matching template with its registered model. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Advisor/configurations`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-6541D71D331958F2

**Operation:** [`Microsoft.Advisor.ConfigurationsOperationGroup.createInResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/advisor/resource-manager/Microsoft.Advisor/Advisor/routes.tsp#L82)  
**Location:** [`specification/advisor/resource-manager/Microsoft.Advisor/Advisor/routes.tsp:82:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/advisor/resource-manager/Microsoft.Advisor/Advisor/routes.tsp#L82)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Advisor/configurations/{configurationName}`  
**Diagnostic (warning, missing-resource):** This createOrUpdate operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (associate-resource-operation):** Review the operation's intended role. If it is a resource operation, use `@armResourceCreateOrUpdate` or a matching template with its exact registered resource model; register that model if necessary. Only if it is genuinely provider-scoped, use `@providerOperation` or a standard provider operation template. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Advisor/configurations/{configurationName}`.
- The diagnostic describes a resource-shaped `createOrUpdate` operation; this is a route heuristic, not proof of the operation's intended role.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-92030DA610C346EE

**Operation:** [`Microsoft.Advisor.RecommendationsOperationGroup.getGenerateStatus`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/advisor/resource-manager/Microsoft.Advisor/Advisor/routes.tsp#L135)  
**Location:** [`specification/advisor/resource-manager/Microsoft.Advisor/Advisor/routes.tsp:135:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/advisor/resource-manager/Microsoft.Advisor/Advisor/routes.tsp#L135)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Advisor/generateRecommendations/{operationId}`  
**Diagnostic (warning, missing-resource):** This read operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (associate-resource-operation):** Review the operation's intended role. If it is a resource operation, use `@armResourceRead` or a matching template with its exact registered resource model; register that model if necessary. Only if it is genuinely provider-scoped, use `@providerOperation` or a standard provider operation template. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.Advisor/generateRecommendations/{operationId}`.
- The diagnostic describes a resource-shaped `read` operation; this is a route heuristic, not proof of the operation's intended role.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.
