# Categorized ARM operation findings

- Spec: `specification/professionalservice/resource-manager/Microsoft.ProfessionalService/ProfessionalService`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Provider operation (2)

### PORO-4ACA1ED76852C0B0 — Provider operation

**Operation:** [`Microsoft.ProfessionalService.ProfessionalServiceSubscriptionLevelGlobal.validatePurchaseBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/professionalservice/resource-manager/Microsoft.ProfessionalService/ProfessionalService/subscriptionLevel.tsp#L79)  
**HTTP:** `POST /subscriptions/{subscriptionId}/providers/Microsoft.ProfessionalService/validate`  
**Origin:** [Rule diagnostic](README.md#poro-4aca1ed76852c0b0)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** If this operation is genuinely provider-scoped, add `@providerOperation` or use a provider operation template.

**Evidence:**

- Subscription provider route; no registered resource instance matched.
- Successful response 200 body: `Microsoft.ProfessionalService.ResourceValidationResult` (other).

### PORO-CEA5FD61E3C2A09C — Provider operation

**Operation:** [`Microsoft.ProfessionalService.ProfessionalServiceOperationStatuses.getSubscriptionOperationStatus`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/professionalservice/resource-manager/Microsoft.ProfessionalService/ProfessionalService/subscriptionLevel.tsp#L97)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.ProfessionalService/operationStatuses/{operationId}`  
**Origin:** [Rule diagnostic](README.md#poro-cea5fd61e3c2a09c)  
**Diagnostic:** This read operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** If this operation is genuinely provider-scoped, add `@providerOperation` or use a provider operation template.

**Evidence:**

- Subscription provider route; no registered resource instance matched.
- Successful response 200 body: `Azure.ResourceManager.CommonTypes.OperationStatusResult` (other).

## Needs review (1)

### PORO-4B2C44C7F7F74C03 — Needs review

**Operation:** [`Microsoft.ProfessionalService.ProfessionalServiceSubscriptionLevelGlobal.validatePurchase`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/professionalservice/resource-manager/Microsoft.ProfessionalService/ProfessionalService/subscriptionLevel.tsp#L66)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ProfessionalService/validate`  
**Origin:** [Rule diagnostic](README.md#poro-4b2c44c7f7f74c03)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
