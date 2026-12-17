# PORO violations: security › Microsoft.Security/Security/GovernanceAPI

[← PORO correlation](../lint-correlation.md)

## Type/function not in Bicep (1)

- [PORO-ABCC9FE184866A5B](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/GovernanceAPI/GovernanceRule.tsp#L135) `unregistered-resource` GET `/{scope}/providers/Microsoft.Security/governanceRules/{ruleId}/operationResults/{operationId}` — `operationResults`
  - Bicep has no resource type `Microsoft.Security/governanceRules/operationResults` in `security`.
