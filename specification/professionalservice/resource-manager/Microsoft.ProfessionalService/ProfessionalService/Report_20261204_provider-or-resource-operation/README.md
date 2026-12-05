# provider-or-resource-operation details

- Spec: `specification/professionalservice/resource-manager/Microsoft.ProfessionalService/ProfessionalService`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/provider-or-resource-operation`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### PORO-4B2C44C7F7F74C03

**Operation:** [`Microsoft.ProfessionalService.ProfessionalServiceSubscriptionLevelGlobal.validatePurchase`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/professionalservice/resource-manager/Microsoft.ProfessionalService/ProfessionalService/subscriptionLevel.tsp#L66)  
**Location:** [`specification/professionalservice/resource-manager/Microsoft.ProfessionalService/ProfessionalService/subscriptionLevel.tsp:66:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/professionalservice/resource-manager/Microsoft.ProfessionalService/ProfessionalService/subscriptionLevel.tsp#L66)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ProfessionalService/validate`  
**Diagnostic (warning, unclassified):** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (review-operation-classification):** Review the operation's intended role. Use `@providerOperation` or a standard provider template only for a genuine provider operation. If it belongs to a resource, use `@armResourceAction` or a matching template with its registered model. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ProfessionalService/validate`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-4ACA1ED76852C0B0

**Operation:** [`Microsoft.ProfessionalService.ProfessionalServiceSubscriptionLevelGlobal.validatePurchaseBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/professionalservice/resource-manager/Microsoft.ProfessionalService/ProfessionalService/subscriptionLevel.tsp#L79)  
**Location:** [`specification/professionalservice/resource-manager/Microsoft.ProfessionalService/ProfessionalService/subscriptionLevel.tsp:79:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/professionalservice/resource-manager/Microsoft.ProfessionalService/ProfessionalService/subscriptionLevel.tsp#L79)  
**HTTP:** `POST /subscriptions/{subscriptionId}/providers/Microsoft.ProfessionalService/validate`  
**Diagnostic (warning, unclassified):** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (review-operation-classification):** Review the operation's intended role. Use `@providerOperation` or a standard provider template only for a genuine provider operation. If it belongs to a resource, use `@armResourceAction` or a matching template with its registered model. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `POST /subscriptions/{subscriptionId}/providers/Microsoft.ProfessionalService/validate`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-CEA5FD61E3C2A09C

**Operation:** [`Microsoft.ProfessionalService.ProfessionalServiceOperationStatuses.getSubscriptionOperationStatus`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/professionalservice/resource-manager/Microsoft.ProfessionalService/ProfessionalService/subscriptionLevel.tsp#L97)  
**Location:** [`specification/professionalservice/resource-manager/Microsoft.ProfessionalService/ProfessionalService/subscriptionLevel.tsp:97:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/professionalservice/resource-manager/Microsoft.ProfessionalService/ProfessionalService/subscriptionLevel.tsp#L97)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.ProfessionalService/operationStatuses/{operationId}`  
**Diagnostic (warning, missing-resource):** This read operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (associate-resource-operation):** Review the operation's intended role. If it is a resource operation, use `@armResourceRead` or a matching template with its exact registered resource model; register that model if necessary. Only if it is genuinely provider-scoped, use `@providerOperation` or a standard provider operation template. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.ProfessionalService/operationStatuses/{operationId}`.
- The diagnostic describes a resource-shaped `read` operation; this is a route heuristic, not proof of the operation's intended role.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.
