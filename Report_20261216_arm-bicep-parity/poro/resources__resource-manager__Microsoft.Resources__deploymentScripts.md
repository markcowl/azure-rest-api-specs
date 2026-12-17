# PORO violations: resources › Microsoft.Resources/deploymentScripts

[← PORO correlation](../lint-correlation.md)

## No change to Bicep types (2)

- [AUDIT-5CB08A7B4E1E5BDB](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/resources/resource-manager/Microsoft.Resources/deploymentScripts/DeploymentScript.tsp#L131) `wrong-resource` GET `/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Resources/deploymentScripts/{scriptName}/logs` — `getLogs`
  - GET on a collection path; Bicep types do not use collection operations.
- [AUDIT-5CB08A7B4E1E5BDB](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/resources/resource-manager/Microsoft.Resources/deploymentScripts/DeploymentScript.tsp#L131) `wrong-operation-decorator` GET `/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Resources/deploymentScripts/{scriptName}/logs` — `getLogs`
  - GET on a collection path; Bicep types do not use collection operations.
