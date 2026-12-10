# PORO violations: security › Microsoft.Security/Security/SecurityConnectorsDevOpsAPI

[← PORO correlation](../lint-correlation.md)

## Type/function not in Bicep (1)

- [PORO-41A39C58C5CF9C30](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/SecurityConnectorsDevOpsAPI/DevOpsConfiguration.tsp#L202) `unregistered-resource` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/securityConnectors/{securityConnectorName}/devops/default/operationResults/{operationResultId}` — `devOpsOperationResultsGet`
  - Bicep has no resource type `Microsoft.Security/securityConnectors/devops/operationResults` in `security`.
