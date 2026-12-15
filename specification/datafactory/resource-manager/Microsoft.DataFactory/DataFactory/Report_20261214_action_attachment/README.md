# arm-resource-action-attachment details

- Spec: `specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory`
- Source commit: `7efda05c149aa3e70039cc4550335f58c321e763`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/arm-resource-action-attachment`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261214_action_attachment/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### ARAA-0EBDE053B4E97637

**Operation:** [`Microsoft.DataFactory.Factories.cancel`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L239)  
**Location:** [`specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp:239:3`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L239)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/pipelineruns/{runId}/cancel`  
**Diagnostic (warning, ancestor-resource-action):** The action should be attached to the appropriate resource. The operation path contains the resource segment 'pipelineruns/{runId}' beyond the instance path of resource 'Factory'. Correct the path, or attach the action operation to the appropriate resource, creating intermediate resources if necessary.  
**Correlation:** `matched`  
**Recommendation (reattach-resource-action):** The action should be attached to the appropriate resource, using the last child type/{name} segment `pipelineruns/{runId}` in the operation path. If the route is correct, attach the action to that child resource and register intermediate resources if necessary; if the extra segments are accidental, correct the route instead. Preserve the intended wire contract. The suggested remediation has not been validated.

**Bicep parity:** Matches the Bicep [“Action attached to an ancestor resource (extra resource segments in the route)”](https://github.com/markcowl/azure-rest-api-specs/blob/ca201401d16ab59a0049b49d113d2b6930abe6e6/Report_20261208_arm-bicep-parity/poro-gaps.md#registered-ancestor) candidate.

- Candidate: BPC-D21E245D292B946A; Bicep issue [`Microsoft.DataFactory/factories/pipelineruns`](https://github.com/markcowl/azure-rest-api-specs/blob/ca201401d16ab59a0049b49d113d2b6930abe6e6/Report_20261208_arm-bicep-parity/specs/datafactory__resource-manager__Microsoft.DataFactory__DataFactory.md) — Bicep function `cancel` on `Microsoft.DataFactory/factories/pipelineruns`: the POST exists in TypeSpec but is an action on `Microsoft.DataFactory/factories`.
- Bicep analysis: POST `Microsoft.DataFactory/factories/{factoryName}/pipelineruns/{runId}/cancel` is an action on `Factory` (`Microsoft.DataFactory/factories/{factoryName}`), but the action path has extra segments `/pipelineruns/{runId}` that are not modeled as a resource.
- Owner agreement (`agrees`): The rule reports this operation, and its terminal segment `pipelineruns/{runId}` names the same owner type as the Bicep issue (`Microsoft.DataFactory/factories/pipelineruns`).
- [Source at Bicep specs commit `7008c2cc8b`](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L221)

**Evidence:**

- The semantic operation resolves to `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/pipelineruns/{runId}/cancel`.
- The diagnostic names the referenced model `Factory`.
- 1 resolved resource record(s) contain the exact semantic operation.
- Current registered owner(s): `Microsoft.DataFactory/factories` at `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}`.

**Correlated resource records and operations:**

- [`Microsoft.DataFactory/factories`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}`
  - Operations:
    - [`addDataFlow`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L333) — `POST` (action)
    - [`cancel`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L233) — `POST` (action)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L306) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L87) — `PUT` (createOrUpdate)
    - [`dataFlowDebugSessionDelete`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L347) — `POST` (action)
    - [`dataFlowDebugSessionQueryByFactory`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L319) — `POST` (action)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L120) — `DELETE` (delete)
    - [`executeCommand`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L361) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L68) — `GET` (read)
    - [`getDataPlaneAccess`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L161) — `POST` (action)
    - [`getFeatureValueByFactory`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L173) — `POST` (action)
    - [`getGitHubAccessToken`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L149) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L138) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L127) — `GET` (list)
    - [`pipelineRunsGet`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L212) — `GET` (action)
    - [`privateLinkResourcesGet`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L374) — `GET` (action)
    - [`queryByFactory`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L199) — `POST` (action)
    - [`queryByPipelineRun`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L260) — `POST` (action)
    - [`queryFeatureValuesByFactory`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L186) — `POST` (action)
    - [`triggerRunsQueryByFactory`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L293) — `POST` (action)
    - [`triggersQueryByFactory`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L280) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L108) — `PATCH` (update)

### ARAA-AFADAD6C72A7E416

**Operation:** [`Microsoft.DataFactory.Factories.queryByPipelineRun`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L266)  
**Location:** [`specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp:266:3`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L266)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/pipelineruns/{runId}/queryActivityruns`  
**Diagnostic (warning, ancestor-resource-action):** The action should be attached to the appropriate resource. The operation path contains the resource segment 'pipelineruns/{runId}' beyond the instance path of resource 'Factory'. Correct the path, or attach the action operation to the appropriate resource, creating intermediate resources if necessary.  
**Correlation:** `matched`  
**Recommendation (reattach-resource-action):** The action should be attached to the appropriate resource, using the last child type/{name} segment `pipelineruns/{runId}` in the operation path. If the route is correct, attach the action to that child resource and register intermediate resources if necessary; if the extra segments are accidental, correct the route instead. Preserve the intended wire contract. The suggested remediation has not been validated.

**Bicep parity:** Matches the Bicep [“Action attached to an ancestor resource (extra resource segments in the route)”](https://github.com/markcowl/azure-rest-api-specs/blob/ca201401d16ab59a0049b49d113d2b6930abe6e6/Report_20261208_arm-bicep-parity/poro-gaps.md#registered-ancestor) candidate.

- Candidate: BPC-E574A5953514245D; Bicep issue [`Microsoft.DataFactory/factories/pipelineruns`](https://github.com/markcowl/azure-rest-api-specs/blob/ca201401d16ab59a0049b49d113d2b6930abe6e6/Report_20261208_arm-bicep-parity/specs/datafactory__resource-manager__Microsoft.DataFactory__DataFactory.md) — Bicep function `queryActivityruns` on `Microsoft.DataFactory/factories/pipelineruns`: the POST exists in TypeSpec but is an action on `Microsoft.DataFactory/factories`.
- Bicep analysis: POST `Microsoft.DataFactory/factories/{factoryName}/pipelineruns/{runId}/queryActivityruns` is an action on `Factory` (`Microsoft.DataFactory/factories/{factoryName}`), but the action path has extra segments `/pipelineruns/{runId}` that are not modeled as a resource.
- Owner agreement (`agrees`): The rule reports this operation, and its terminal segment `pipelineruns/{runId}` names the same owner type as the Bicep issue (`Microsoft.DataFactory/factories/pipelineruns`).
- [Source at Bicep specs commit `7008c2cc8b`](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L247)

**Evidence:**

- The semantic operation resolves to `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/pipelineruns/{runId}/queryActivityruns`.
- The diagnostic names the referenced model `Factory`.
- 1 resolved resource record(s) contain the exact semantic operation.
- Current registered owner(s): `Microsoft.DataFactory/factories` at `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}`.

**Correlated resource records and operations:**

- [`Microsoft.DataFactory/factories`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}`
  - Operations:
    - [`addDataFlow`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L333) — `POST` (action)
    - [`cancel`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L233) — `POST` (action)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L306) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L87) — `PUT` (createOrUpdate)
    - [`dataFlowDebugSessionDelete`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L347) — `POST` (action)
    - [`dataFlowDebugSessionQueryByFactory`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L319) — `POST` (action)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L120) — `DELETE` (delete)
    - [`executeCommand`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L361) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L68) — `GET` (read)
    - [`getDataPlaneAccess`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L161) — `POST` (action)
    - [`getFeatureValueByFactory`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L173) — `POST` (action)
    - [`getGitHubAccessToken`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L149) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L138) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L127) — `GET` (list)
    - [`pipelineRunsGet`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L212) — `GET` (action)
    - [`privateLinkResourcesGet`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L374) — `GET` (action)
    - [`queryByFactory`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L199) — `POST` (action)
    - [`queryByPipelineRun`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L260) — `POST` (action)
    - [`queryFeatureValuesByFactory`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L186) — `POST` (action)
    - [`triggerRunsQueryByFactory`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L293) — `POST` (action)
    - [`triggersQueryByFactory`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L280) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/Factory.tsp#L108) — `PATCH` (update)

### ARAA-80543761B71C0531

**Operation:** [`Microsoft.DataFactory.IntegrationRuntimeResources.getIpAddress`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L398)  
**Location:** [`specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp:398:3`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L398)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/integrationRuntimes/{integrationRuntimeName}/nodes/{nodeName}/ipAddress`  
**Diagnostic (warning, ancestor-resource-action):** The action should be attached to the appropriate resource. The operation path contains the resource segment 'nodes/{nodeName}' beyond the instance path of resource 'IntegrationRuntimeResource'. Correct the path, or attach the action operation to the appropriate resource, creating intermediate resources if necessary.  
**Correlation:** `matched`  
**Recommendation (reattach-resource-action):** The action should be attached to the appropriate resource, using the last child type/{name} segment `nodes/{nodeName}` in the operation path. If the route is correct, attach the action to that child resource and register intermediate resources if necessary; if the extra segments are accidental, correct the route instead. Preserve the intended wire contract. The suggested remediation has not been validated.

**Bicep parity:** Matches the Bicep [“Action attached to an ancestor resource (extra resource segments in the route)”](https://github.com/markcowl/azure-rest-api-specs/blob/ca201401d16ab59a0049b49d113d2b6930abe6e6/Report_20261208_arm-bicep-parity/poro-gaps.md#registered-ancestor) candidate.

- Candidate: BPC-DCDD516C38B4647E; Bicep issue [`Microsoft.DataFactory/factories/integrationRuntimes/nodes`](https://github.com/markcowl/azure-rest-api-specs/blob/ca201401d16ab59a0049b49d113d2b6930abe6e6/Report_20261208_arm-bicep-parity/specs/datafactory__resource-manager__Microsoft.DataFactory__DataFactory.md) — Bicep function `ipAddress` on `Microsoft.DataFactory/factories/integrationRuntimes/nodes`: the POST exists in TypeSpec but is an action on `Microsoft.DataFactory/factories/integrationRuntimes`.
- Bicep analysis: POST `Microsoft.DataFactory/factories/{factoryName}/integrationRuntimes/{integrationRuntimeName}/nodes/{nodeName}/ipAddress` is an action on `IntegrationRuntimeResource` (`Microsoft.DataFactory/factories/{factoryName}/integrationRuntimes/{integrationRuntimeName}`), but the action path has extra segments `/nodes/{nodeName}` that are not modeled as a resource.
- Owner agreement (`agrees`): The rule reports this operation, and its terminal segment `nodes/{nodeName}` names the same owner type as the Bicep issue (`Microsoft.DataFactory/factories/integrationRuntimes/nodes`).
- [Source at Bicep specs commit `7008c2cc8b`](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L366)

**Evidence:**

- The semantic operation resolves to `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/integrationRuntimes/{integrationRuntimeName}/nodes/{nodeName}/ipAddress`.
- The diagnostic names the referenced model `IntegrationRuntimeResource`.
- 1 resolved resource record(s) contain the exact semantic operation.
- Current registered owner(s): `Microsoft.DataFactory/factories/integrationRuntimes` at `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/integrationRuntimes/{integrationRuntimeName}`.

**Correlated resource records and operations:**

- [`Microsoft.DataFactory/factories/integrationRuntimes`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/integrationRuntimes/{integrationRuntimeName}`
  - Operations:
    - [`createLinkedIntegrationRuntime`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L279) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L83) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L116) — `DELETE` (delete)
    - [`disableInteractiveQuery`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L428) — `POST` (action)
    - [`enableInteractiveQuery`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L415) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L64) — `GET` (read)
    - [`getConnectionInfo`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L163) — `POST` (action)
    - [`getIpAddress`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L392) — `POST` (action)
    - [`getMonitoringData`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L240) — `POST` (action)
    - [`getStatus`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L137) — `POST` (action)
    - [`integrationRuntimeNodesDelete`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L344) — `DELETE` (action)
    - [`integrationRuntimeNodesGet`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L320) — `GET` (action)
    - [`integrationRuntimeNodesUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L368) — `PATCH` (action)
    - [`integrationRuntimeObjectMetadataGet`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L306) — `POST` (action)
    - [`listAuthKeys`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L187) — `POST` (action)
    - [`listByFactory`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L126) — `GET` (list)
    - [`listOutboundNetworkDependenciesEndpoints`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L149) — `GET` (action)
    - [`refresh`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L293) — `POST` (action)
    - [`regenerateAuthKey`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L175) — `POST` (action)
    - [`removeLinks`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L266) — `POST` (action)
    - [`start`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L199) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L211) — `POST` (action)
    - [`syncCredentials`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L227) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L103) — `PATCH` (update)
    - [`upgrade`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L253) — `POST` (action)

### ARAA-7757D27247C7DF45

**Operation:** [`Microsoft.DataFactory.TriggerResources.rerun`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/TriggerResource.tsp#L188)  
**Location:** [`specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/TriggerResource.tsp:188:3`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/TriggerResource.tsp#L188)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/triggers/{triggerName}/triggerRuns/{runId}/rerun`  
**Diagnostic (warning, ancestor-resource-action):** The action should be attached to the appropriate resource. The operation path contains the resource segment 'triggerRuns/{runId}' beyond the instance path of resource 'TriggerResource'. Correct the path, or attach the action operation to the appropriate resource, creating intermediate resources if necessary.  
**Correlation:** `matched`  
**Recommendation (reattach-resource-action):** The action should be attached to the appropriate resource, using the last child type/{name} segment `triggerRuns/{runId}` in the operation path. If the route is correct, attach the action to that child resource and register intermediate resources if necessary; if the extra segments are accidental, correct the route instead. Preserve the intended wire contract. The suggested remediation has not been validated.

**Bicep parity:** Matches the Bicep [“Action attached to an ancestor resource (extra resource segments in the route)”](https://github.com/markcowl/azure-rest-api-specs/blob/ca201401d16ab59a0049b49d113d2b6930abe6e6/Report_20261208_arm-bicep-parity/poro-gaps.md#registered-ancestor) candidate.

- Candidate: BPC-1B38C890FDDCEF0C; Bicep issue [`Microsoft.DataFactory/factories/triggers/triggerRuns`](https://github.com/markcowl/azure-rest-api-specs/blob/ca201401d16ab59a0049b49d113d2b6930abe6e6/Report_20261208_arm-bicep-parity/specs/datafactory__resource-manager__Microsoft.DataFactory__DataFactory.md) — Bicep function `rerun` on `Microsoft.DataFactory/factories/triggers/triggerRuns`: the POST exists in TypeSpec but is an action on `Microsoft.DataFactory/factories/triggers`.
- Bicep analysis: POST `Microsoft.DataFactory/factories/{factoryName}/triggers/{triggerName}/triggerRuns/{runId}/rerun` is an action on `TriggerResource` (`Microsoft.DataFactory/factories/{factoryName}/triggers/{triggerName}`), but the action path has extra segments `/triggerRuns/{runId}` that are not modeled as a resource.
- Owner agreement (`agrees`): The rule reports this operation, and its terminal segment `triggerRuns/{runId}` names the same owner type as the Bicep issue (`Microsoft.DataFactory/factories/triggers/triggerRuns`).
- [Source at Bicep specs commit `7008c2cc8b`](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/TriggerResource.tsp#L173)

**Evidence:**

- The semantic operation resolves to `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/triggers/{triggerName}/triggerRuns/{runId}/rerun`.
- The diagnostic names the referenced model `TriggerResource`.
- 1 resolved resource record(s) contain the exact semantic operation.
- Current registered owner(s): `Microsoft.DataFactory/factories/triggers` at `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/triggers/{triggerName}`.

**Correlated resource records and operations:**

- [`Microsoft.DataFactory/factories/triggers`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/TriggerResource.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/triggers/{triggerName}`
  - Operations:
    - [`cancel`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/TriggerResource.tsp#L202) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/TriggerResource.tsp#L80) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/TriggerResource.tsp#L100) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/TriggerResource.tsp#L61) — `GET` (read)
    - [`getEventSubscriptionStatus`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/TriggerResource.tsp#L130) — `POST` (action)
    - [`listByFactory`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/TriggerResource.tsp#L107) — `GET` (list)
    - [`rerun`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/TriggerResource.tsp#L182) — `POST` (action)
    - [`start`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/TriggerResource.tsp#L154) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/TriggerResource.tsp#L168) — `POST` (action)
    - [`subscribeToEvents`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/TriggerResource.tsp#L118) — `POST` (action)
    - [`unsubscribeFromEvents`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/TriggerResource.tsp#L142) — `POST` (action)

### ARAA-D8D8241B84617158

**Operation:** [`Microsoft.DataFactory.TriggerResources.cancel`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/TriggerResource.tsp#L208)  
**Location:** [`specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/TriggerResource.tsp:208:3`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/TriggerResource.tsp#L208)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/triggers/{triggerName}/triggerRuns/{runId}/cancel`  
**Diagnostic (warning, ancestor-resource-action):** The action should be attached to the appropriate resource. The operation path contains the resource segment 'triggerRuns/{runId}' beyond the instance path of resource 'TriggerResource'. Correct the path, or attach the action operation to the appropriate resource, creating intermediate resources if necessary.  
**Correlation:** `matched`  
**Recommendation (reattach-resource-action):** The action should be attached to the appropriate resource, using the last child type/{name} segment `triggerRuns/{runId}` in the operation path. If the route is correct, attach the action to that child resource and register intermediate resources if necessary; if the extra segments are accidental, correct the route instead. Preserve the intended wire contract. The suggested remediation has not been validated.

**Bicep parity:** Matches the Bicep [“Action attached to an ancestor resource (extra resource segments in the route)”](https://github.com/markcowl/azure-rest-api-specs/blob/ca201401d16ab59a0049b49d113d2b6930abe6e6/Report_20261208_arm-bicep-parity/poro-gaps.md#registered-ancestor) candidate.

- Candidate: BPC-51A5D1751E30C19E; Bicep issue [`Microsoft.DataFactory/factories/triggers/triggerRuns`](https://github.com/markcowl/azure-rest-api-specs/blob/ca201401d16ab59a0049b49d113d2b6930abe6e6/Report_20261208_arm-bicep-parity/specs/datafactory__resource-manager__Microsoft.DataFactory__DataFactory.md) — Bicep function `cancel` on `Microsoft.DataFactory/factories/triggers/triggerRuns`: the POST exists in TypeSpec but is an action on `Microsoft.DataFactory/factories/triggers`.
- Bicep analysis: POST `Microsoft.DataFactory/factories/{factoryName}/triggers/{triggerName}/triggerRuns/{runId}/cancel` is an action on `TriggerResource` (`Microsoft.DataFactory/factories/{factoryName}/triggers/{triggerName}`), but the action path has extra segments `/triggerRuns/{runId}` that are not modeled as a resource.
- Owner agreement (`agrees`): The rule reports this operation, and its terminal segment `triggerRuns/{runId}` names the same owner type as the Bicep issue (`Microsoft.DataFactory/factories/triggers/triggerRuns`).
- [Source at Bicep specs commit `7008c2cc8b`](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/TriggerResource.tsp#L192)

**Evidence:**

- The semantic operation resolves to `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/triggers/{triggerName}/triggerRuns/{runId}/cancel`.
- The diagnostic names the referenced model `TriggerResource`.
- 1 resolved resource record(s) contain the exact semantic operation.
- Current registered owner(s): `Microsoft.DataFactory/factories/triggers` at `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/triggers/{triggerName}`.

**Correlated resource records and operations:**

- [`Microsoft.DataFactory/factories/triggers`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/TriggerResource.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/triggers/{triggerName}`
  - Operations:
    - [`cancel`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/TriggerResource.tsp#L202) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/TriggerResource.tsp#L80) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/TriggerResource.tsp#L100) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/TriggerResource.tsp#L61) — `GET` (read)
    - [`getEventSubscriptionStatus`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/TriggerResource.tsp#L130) — `POST` (action)
    - [`listByFactory`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/TriggerResource.tsp#L107) — `GET` (list)
    - [`rerun`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/TriggerResource.tsp#L182) — `POST` (action)
    - [`start`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/TriggerResource.tsp#L154) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/TriggerResource.tsp#L168) — `POST` (action)
    - [`subscribeToEvents`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/TriggerResource.tsp#L118) — `POST` (action)
    - [`unsubscribeFromEvents`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/TriggerResource.tsp#L142) — `POST` (action)
