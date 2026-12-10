# PORO violations: professionalservice › Microsoft.ProfessionalService/ProfessionalService

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [professionalservice › Microsoft.ProfessionalService/ProfessionalService](../specs/professionalservice__resource-manager__Microsoft.ProfessionalService__ProfessionalService.md)

## No change to Bicep types (2)

- [PORO-4ACA1ED76852C0B0](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/professionalservice/resource-manager/Microsoft.ProfessionalService/ProfessionalService/subscriptionLevel.tsp#L79) `provider-operation` POST `/subscriptions/{subscriptionId}/providers/Microsoft.ProfessionalService/validate` — `validatePurchaseBySubscription`
  - POST `validate` is not a list* action; Bicep only exposes list* actions as functions.
- [PORO-4B2C44C7F7F74C03](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/professionalservice/resource-manager/Microsoft.ProfessionalService/ProfessionalService/subscriptionLevel.tsp#L66) `needs-review` POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ProfessionalService/validate` — `validatePurchase`
  - POST `validate` is not a list* action; Bicep only exposes list* actions as functions.

## Type/function not in Bicep (1)

- [PORO-CEA5FD61E3C2A09C](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/professionalservice/resource-manager/Microsoft.ProfessionalService/ProfessionalService/subscriptionLevel.tsp#L97) `provider-operation` GET `/subscriptions/{subscriptionId}/providers/Microsoft.ProfessionalService/operationStatuses/{operationId}` — `getSubscriptionOperationStatus`
  - Bicep has no resource type `Microsoft.ProfessionalService/operationStatuses` in `professionalservice`.
