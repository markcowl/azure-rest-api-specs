# PORO violations: security › Microsoft.Security/Security/GovernanceAPI

[← PORO correlation](../lint-correlation.md)

## Type/function not in Bicep (1)

- [PORO-33C25EB389B0CC80](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/GovernanceAPI/GovernanceRule.tsp#L129) `unregistered-resource` GET `/{scope}/providers/Microsoft.Security/governanceRules/{ruleId}/operationResults/{operationId}` — `operationResults`
  - Bicep has no resource type `Microsoft.Security/governanceRules/operationResults` in `security`.
