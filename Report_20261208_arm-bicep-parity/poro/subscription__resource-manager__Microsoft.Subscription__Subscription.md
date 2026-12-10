# PORO violations: subscription › Microsoft.Subscription/Subscription

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [subscription › Microsoft.Subscription/Subscription](../specs/subscription__resource-manager__Microsoft.Subscription__Subscription.md)

## No change to Bicep types (2)

- [PORO-9E66A686603AB554](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/subscription/resource-manager/Microsoft.Subscription/Subscription/routes.tsp#L89) `provider-operation` GET `/providers/Microsoft.Subscription/subscriptionOperations/{operationId}` — `get`
  - Bicep's `Microsoft.Subscription/subscriptionOperations` already matches TypeSpec for the compared versions (this GET is not needed to derive it, or the versions differ).
- [PORO-6886E1D9B14748E1](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/subscription/resource-manager/Microsoft.Subscription/Subscription/routes.tsp#L57) `needs-review` POST `/providers/Microsoft.Subscription/subscriptions/{subscriptionId}/acceptOwnership` — `acceptOwnership`
  - POST `acceptOwnership` is not a list* action; Bicep only exposes list* actions as functions.
