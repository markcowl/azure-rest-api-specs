# PORO violations: security › Microsoft.Security/Security/OperationsAPI

[← PORO correlation](../lint-correlation.md)

## Type/function not in Bicep (2)

- [PORO-C76AA92BD209C956](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/OperationsAPI/routes.tsp#L27) `provider-operation` GET `/subscriptions/{subscriptionId}/providers/Microsoft.Security/locations/{location}/operationResults/{operationId}` — `get`
  - Bicep has no resource type `Microsoft.Security/locations/operationResults` in `security`.
- [PORO-97E714550521B1FC](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/OperationsAPI/routes.tsp#L59) `provider-operation` GET `/subscriptions/{subscriptionId}/providers/Microsoft.Security/locations/{location}/operationStatuses/{operationId}` — `get`
  - Bicep has no resource type `Microsoft.Security/locations/operationStatuses` in `security`.
