# model-as-resource details

- Spec: `specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory`
- Source commit: `9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/model-as-resource`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261211_model-as-resource/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### MAR-4720619105B6580A

**Operation:** [`Microsoft.DataFactory.Factories.privateLinkResourcesGet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L361)  
**Location:** [`specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp:361:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L361)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/privateLinkResources`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/privateLinkResources`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.DataFactory/factories`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}`
  - Operations:
    - [`addDataFlow`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L315) — `POST` (action)
    - [`cancel`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L221) — `POST` (action)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L290) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L86) — `PUT` (createOrUpdate)
    - [`dataFlowDebugSessionDelete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L328) — `POST` (action)
    - [`dataFlowDebugSessionQueryByFactory`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L302) — `POST` (action)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L117) — `DELETE` (delete)
    - [`executeCommand`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L341) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L68) — `GET` (read)
    - [`getDataPlaneAccess`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L154) — `POST` (action)
    - [`getFeatureValueByFactory`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L165) — `POST` (action)
    - [`getGitHubAccessToken`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L143) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L133) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L123) — `GET` (list)
    - [`pipelineRunsGet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L201) — `GET` (action)
    - [`privateLinkResourcesGet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L353) — `GET` (action)
    - [`queryByFactory`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L189) — `POST` (action)
    - [`queryByPipelineRun`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L247) — `POST` (action)
    - [`queryFeatureValuesByFactory`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L177) — `POST` (action)
    - [`triggerRunsQueryByFactory`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L278) — `POST` (action)
    - [`triggersQueryByFactory`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L266) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L106) — `PATCH` (update)

### MAR-E48B4E57A77474DB

**Operation:** [`Microsoft.DataFactory.IntegrationRuntimeResources.integrationRuntimeNodesDelete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L329)  
**Location:** [`specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp:329:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L329)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/integrationRuntimes/{integrationRuntimeName}/nodes/{nodeName}`  
**Diagnostic (warning, model-as-resource):** This DELETE operation looks like a resource operation. Use @armResourceDelete or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceDelete` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/integrationRuntimes/{integrationRuntimeName}/nodes/{nodeName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `DELETE`.
- The rule recommends `@armResourceDelete` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.DataFactory/factories/integrationRuntimes`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/integrationRuntimes/{integrationRuntimeName}`
  - Operations:
    - [`createLinkedIntegrationRuntime`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L263) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L82) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L113) — `DELETE` (delete)
    - [`disableInteractiveQuery`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L404) — `POST` (action)
    - [`enableInteractiveQuery`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L391) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L64) — `GET` (read)
    - [`getConnectionInfo`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L156) — `POST` (action)
    - [`getIpAddress`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L369) — `POST` (action)
    - [`getMonitoringData`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L227) — `POST` (action)
    - [`getStatus`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L132) — `POST` (action)
    - [`integrationRuntimeNodesDelete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L323) — `DELETE` (action)
    - [`integrationRuntimeNodesGet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L300) — `GET` (action)
    - [`integrationRuntimeNodesUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L346) — `PATCH` (action)
    - [`integrationRuntimeObjectMetadataGet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L287) — `POST` (action)
    - [`listAuthKeys`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L178) — `POST` (action)
    - [`listByFactory`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L122) — `GET` (list)
    - [`listOutboundNetworkDependenciesEndpoints`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L143) — `GET` (action)
    - [`refresh`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L275) — `POST` (action)
    - [`regenerateAuthKey`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L167) — `POST` (action)
    - [`removeLinks`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L251) — `POST` (action)
    - [`start`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L189) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L200) — `POST` (action)
    - [`syncCredentials`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L215) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L101) — `PATCH` (update)
    - [`upgrade`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L239) — `POST` (action)

### MAR-5224401D35FE11A6

**Operation:** [`Microsoft.DataFactory.IntegrationRuntimeResources.integrationRuntimeNodesUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L352)  
**Location:** [`specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp:352:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L352)  
**HTTP:** `PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/integrationRuntimes/{integrationRuntimeName}/nodes/{nodeName}`  
**Diagnostic (warning, model-as-resource):** This PATCH operation looks like a resource operation. Use @armResourceUpdate or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceUpdate` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/integrationRuntimes/{integrationRuntimeName}/nodes/{nodeName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `PATCH`.
- The rule recommends `@armResourceUpdate` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.DataFactory/factories/integrationRuntimes`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/integrationRuntimes/{integrationRuntimeName}`
  - Operations:
    - [`createLinkedIntegrationRuntime`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L263) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L82) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L113) — `DELETE` (delete)
    - [`disableInteractiveQuery`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L404) — `POST` (action)
    - [`enableInteractiveQuery`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L391) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L64) — `GET` (read)
    - [`getConnectionInfo`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L156) — `POST` (action)
    - [`getIpAddress`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L369) — `POST` (action)
    - [`getMonitoringData`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L227) — `POST` (action)
    - [`getStatus`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L132) — `POST` (action)
    - [`integrationRuntimeNodesDelete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L323) — `DELETE` (action)
    - [`integrationRuntimeNodesGet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L300) — `GET` (action)
    - [`integrationRuntimeNodesUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L346) — `PATCH` (action)
    - [`integrationRuntimeObjectMetadataGet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L287) — `POST` (action)
    - [`listAuthKeys`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L178) — `POST` (action)
    - [`listByFactory`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L122) — `GET` (list)
    - [`listOutboundNetworkDependenciesEndpoints`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L143) — `GET` (action)
    - [`refresh`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L275) — `POST` (action)
    - [`regenerateAuthKey`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L167) — `POST` (action)
    - [`removeLinks`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L251) — `POST` (action)
    - [`start`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L189) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L200) — `POST` (action)
    - [`syncCredentials`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L215) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L101) — `PATCH` (update)
    - [`upgrade`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L239) — `POST` (action)
