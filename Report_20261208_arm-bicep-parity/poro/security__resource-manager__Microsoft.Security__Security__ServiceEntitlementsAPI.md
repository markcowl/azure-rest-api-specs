# PORO violations: security › Microsoft.Security/Security/ServiceEntitlementsAPI

[← PORO correlation](../lint-correlation.md)

## Type/function not in Bicep (1)

- [PORO-C32DD069EE375630](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/ServiceEntitlementsAPI/ServiceEntitlement.tsp#L56) `needs-review` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/serviceEntitlements/{serviceEntitlementName}/operationResults/{operationId}` — `getOperationResult`
  - Bicep has no resource type `Microsoft.Security/serviceEntitlements/operationResults` in `security`.
