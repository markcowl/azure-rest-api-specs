# PORO violations: resources › Microsoft.Resources/deploymentScripts

[← PORO correlation](../lint-correlation.md)

## No change to Bicep types (2)

- [AUDIT-9162F71A3D0AC527](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/deploymentScripts/DeploymentScript.tsp#L126) `wrong-resource` GET `/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Resources/deploymentScripts/{scriptName}/logs` — `getLogs`
  - GET on a collection path; Bicep types do not use collection operations.
- [AUDIT-9162F71A3D0AC527](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/deploymentScripts/DeploymentScript.tsp#L126) `wrong-operation-decorator` GET `/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Resources/deploymentScripts/{scriptName}/logs` — `getLogs`
  - GET on a collection path; Bicep types do not use collection operations.
