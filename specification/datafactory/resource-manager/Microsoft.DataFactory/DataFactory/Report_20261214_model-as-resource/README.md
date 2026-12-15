# model-as-resource details

- Spec: `specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory`
- Source commit: `27731940fbefb9f976cc56b92e67d51983c471d6`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/model-as-resource`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261214_model-as-resource/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### MAR-01C4D6F4CBD34AB1

**Operation:** [`Microsoft.DataFactory.Factories.privateLinkResourcesGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L383)  
**Location:** [`specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp:383:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L383)  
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

- [`Microsoft.DataFactory/factories`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}`
  - Operations:
    - [`addDataFlow`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L333) — `POST` (action)
    - [`cancel`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L233) — `POST` (action)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L306) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L87) — `PUT` (createOrUpdate)
    - [`dataFlowDebugSessionDelete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L347) — `POST` (action)
    - [`dataFlowDebugSessionQueryByFactory`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L319) — `POST` (action)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L120) — `DELETE` (delete)
    - [`executeCommand`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L361) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L68) — `GET` (read)
    - [`getDataPlaneAccess`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L161) — `POST` (action)
    - [`getFeatureValueByFactory`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L173) — `POST` (action)
    - [`getGitHubAccessToken`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L149) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L138) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L127) — `GET` (list)
    - [`pipelineRunsGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L212) — `GET` (action)
    - [`privateLinkResourcesGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L374) — `GET` (action)
    - [`queryByFactory`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L199) — `POST` (action)
    - [`queryByPipelineRun`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L260) — `POST` (action)
    - [`queryFeatureValuesByFactory`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L186) — `POST` (action)
    - [`triggerRunsQueryByFactory`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L293) — `POST` (action)
    - [`triggersQueryByFactory`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L280) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L108) — `PATCH` (update)

### MAR-9E7FE28B14312F92

**Operation:** [`Microsoft.DataFactory.IntegrationRuntimeResources.integrationRuntimeNodesDelete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L351)  
**Location:** [`specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp:351:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L351)  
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

- [`Microsoft.DataFactory/factories/integrationRuntimes`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/integrationRuntimes/{integrationRuntimeName}`
  - Operations:
    - [`createLinkedIntegrationRuntime`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L279) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L83) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L116) — `DELETE` (delete)
    - [`disableInteractiveQuery`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L428) — `POST` (action)
    - [`enableInteractiveQuery`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L415) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L64) — `GET` (read)
    - [`getConnectionInfo`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L163) — `POST` (action)
    - [`getIpAddress`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L392) — `POST` (action)
    - [`getMonitoringData`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L240) — `POST` (action)
    - [`getStatus`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L137) — `POST` (action)
    - [`integrationRuntimeNodesDelete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L344) — `DELETE` (action)
    - [`integrationRuntimeNodesGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L320) — `GET` (action)
    - [`integrationRuntimeNodesUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L368) — `PATCH` (action)
    - [`integrationRuntimeObjectMetadataGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L306) — `POST` (action)
    - [`listAuthKeys`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L187) — `POST` (action)
    - [`listByFactory`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L126) — `GET` (list)
    - [`listOutboundNetworkDependenciesEndpoints`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L149) — `GET` (action)
    - [`refresh`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L293) — `POST` (action)
    - [`regenerateAuthKey`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L175) — `POST` (action)
    - [`removeLinks`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L266) — `POST` (action)
    - [`start`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L199) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L211) — `POST` (action)
    - [`syncCredentials`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L227) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L103) — `PATCH` (update)
    - [`upgrade`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L253) — `POST` (action)

### MAR-AE5B562FE6F88202

**Operation:** [`Microsoft.DataFactory.IntegrationRuntimeResources.integrationRuntimeNodesUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L375)  
**Location:** [`specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp:375:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L375)  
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

- [`Microsoft.DataFactory/factories/integrationRuntimes`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/integrationRuntimes/{integrationRuntimeName}`
  - Operations:
    - [`createLinkedIntegrationRuntime`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L279) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L83) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L116) — `DELETE` (delete)
    - [`disableInteractiveQuery`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L428) — `POST` (action)
    - [`enableInteractiveQuery`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L415) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L64) — `GET` (read)
    - [`getConnectionInfo`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L163) — `POST` (action)
    - [`getIpAddress`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L392) — `POST` (action)
    - [`getMonitoringData`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L240) — `POST` (action)
    - [`getStatus`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L137) — `POST` (action)
    - [`integrationRuntimeNodesDelete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L344) — `DELETE` (action)
    - [`integrationRuntimeNodesGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L320) — `GET` (action)
    - [`integrationRuntimeNodesUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L368) — `PATCH` (action)
    - [`integrationRuntimeObjectMetadataGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L306) — `POST` (action)
    - [`listAuthKeys`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L187) — `POST` (action)
    - [`listByFactory`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L126) — `GET` (list)
    - [`listOutboundNetworkDependenciesEndpoints`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L149) — `GET` (action)
    - [`refresh`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L293) — `POST` (action)
    - [`regenerateAuthKey`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L175) — `POST` (action)
    - [`removeLinks`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L266) — `POST` (action)
    - [`start`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L199) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L211) — `POST` (action)
    - [`syncCredentials`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L227) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L103) — `PATCH` (update)
    - [`upgrade`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L253) — `POST` (action)
