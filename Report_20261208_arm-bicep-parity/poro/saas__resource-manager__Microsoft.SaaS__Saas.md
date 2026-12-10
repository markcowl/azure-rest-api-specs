# PORO violations: saas › Microsoft.SaaS/Saas

[← PORO correlation](../lint-correlation.md)

## No change to Bicep types (2)

- [PORO-B9CAD3602299DCA9](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/saas/resource-manager/Microsoft.SaaS/Saas/subscriptionLevel.tsp#L80) `provider-operation` POST `/subscriptions/{subscriptionId}/providers/Microsoft.SaaS/validate` — `validatePurchaseBySubscription`
  - POST `validate` is not a list* action; Bicep only exposes list* actions as functions.
- [PORO-D878DD8DF86682F9](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/saas/resource-manager/Microsoft.SaaS/Saas/subscriptionLevel.tsp#L67) `needs-review` POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SaaS/validate` — `validatePurchase`
  - POST `validate` is not a list* action; Bicep only exposes list* actions as functions.

## Type/function not in Bicep (2)

- [PORO-FCD4F965B203E17C](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/saas/resource-manager/Microsoft.SaaS/Saas/tenantLevel.tsp#L64) `provider-operation` GET `/providers/Microsoft.SaaS/operationStatuses/{operationId}` — `getTenantOperationStatus`
  - Bicep has no resource type `Microsoft.SaaS/operationStatuses` in `saas`.
- [PORO-3BDD4A9FBD379EA1](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/saas/resource-manager/Microsoft.SaaS/Saas/tenantLevel.tsp#L74) `provider-operation` GET `/subscriptions/{subscriptionId}/providers/Microsoft.SaaS/operationStatuses/{operationId}` — `getSubscriptionOperationStatus`
  - Bicep has no resource type `Microsoft.SaaS/operationStatuses` in `saas`.
