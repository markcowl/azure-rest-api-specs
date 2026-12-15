# model-as-resource details

- Spec: `specification/resources/resource-manager/Microsoft.Resources/deploymentScripts`
- Source commit: `27731940fbefb9f976cc56b92e67d51983c471d6`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/model-as-resource`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261214_model-as-resource/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### MAR-2FAFAF720E7E539E

**Operation:** [`DeploymentScriptsClient.DeploymentScripts.getLogs`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/resources/resource-manager/Microsoft.Resources/deploymentScripts/DeploymentScript.tsp#L137)  
**Location:** [`specification/resources/resource-manager/Microsoft.Resources/deploymentScripts/DeploymentScript.tsp:137:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/resources/resource-manager/Microsoft.Resources/deploymentScripts/DeploymentScript.tsp#L137)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Resources/deploymentScripts/{scriptName}/logs`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Resources/deploymentScripts/{scriptName}/logs`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Resources/deploymentScripts`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/resources/resource-manager/Microsoft.Resources/deploymentScripts/DeploymentScript.tsp#L33)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Resources/deploymentScripts/{scriptName}`
  - Operations:
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/resources/resource-manager/Microsoft.Resources/deploymentScripts/DeploymentScript.tsp#L72) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/resources/resource-manager/Microsoft.Resources/deploymentScripts/DeploymentScript.tsp#L104) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/resources/resource-manager/Microsoft.Resources/deploymentScripts/DeploymentScript.tsp#L95) — `GET` (read)
    - [`getLogs`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/resources/resource-manager/Microsoft.Resources/deploymentScripts/DeploymentScript.tsp#L131) — `GET` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/resources/resource-manager/Microsoft.Resources/deploymentScripts/DeploymentScript.tsp#L113) — `GET` (list)
    - [`listBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/resources/resource-manager/Microsoft.Resources/deploymentScripts/DeploymentScript.tsp#L123) — `GET` (list)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/resources/resource-manager/Microsoft.Resources/deploymentScripts/DeploymentScript.tsp#L83) — `PATCH` (update)
