# use-operation-decorator details

- Spec: `specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory`
- Source commit: `4cc015901d05fa33f72a4c24f0fcd6b1ba441e64`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/use-operation-decorator`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261211_use-operation-decorator/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### UOD-E3FCAFAF5F0764D4

**Operation:** [`Microsoft.DataFactory.IntegrationRuntimeResources.integrationRuntimeNodesDelete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L329)  
**Location:** [`specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp:329:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L329)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/integrationRuntimes/{integrationRuntimeName}/nodes/{nodeName}`  
**Diagnostic (warning, invalid-operation-type):** Resource DELETE operation decorator @legacyResourceOperation must use operationType "delete".  
**Correlation:** `matched`  
**Recommendation (correct-generic-operation-type):** If the resource classification and HTTP verb are intended, correct operationType on `@legacyResourceOperation` to `"delete"`. Choose the value matching actual semantics (GET permits read, list, or action), retain the exact resource model arguments, and inspect inherited template registrations. Do not add a public decorator alone: every generic decorator's operationType is checked. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/integrationRuntimes/{integrationRuntimeName}/nodes/{nodeName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `DELETE`.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.DataFactory/factories/integrationRuntimes`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/integrationRuntimes/{integrationRuntimeName}`
  - Operations:
    - [`createLinkedIntegrationRuntime`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L263) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L82) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L113) — `DELETE` (delete)
    - [`disableInteractiveQuery`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L404) — `POST` (action)
    - [`enableInteractiveQuery`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L391) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L64) — `GET` (read)
    - [`getConnectionInfo`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L156) — `POST` (action)
    - [`getIpAddress`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L369) — `POST` (action)
    - [`getMonitoringData`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L227) — `POST` (action)
    - [`getStatus`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L132) — `POST` (action)
    - [`integrationRuntimeNodesDelete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L323) — `DELETE` (action)
    - [`integrationRuntimeNodesGet`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L300) — `GET` (action)
    - [`integrationRuntimeNodesUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L346) — `PATCH` (action)
    - [`integrationRuntimeObjectMetadataGet`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L287) — `POST` (action)
    - [`listAuthKeys`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L178) — `POST` (action)
    - [`listByFactory`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L122) — `GET` (list)
    - [`listOutboundNetworkDependenciesEndpoints`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L143) — `GET` (action)
    - [`refresh`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L275) — `POST` (action)
    - [`regenerateAuthKey`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L167) — `POST` (action)
    - [`removeLinks`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L251) — `POST` (action)
    - [`start`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L189) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L200) — `POST` (action)
    - [`syncCredentials`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L215) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L101) — `PATCH` (update)
    - [`upgrade`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L239) — `POST` (action)

### UOD-1F263E02A0CEFB5A

**Operation:** [`Microsoft.DataFactory.IntegrationRuntimeResources.integrationRuntimeNodesUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L352)  
**Location:** [`specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp:352:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L352)  
**HTTP:** `PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/integrationRuntimes/{integrationRuntimeName}/nodes/{nodeName}`  
**Diagnostic (warning, invalid-operation-type):** Resource PATCH operation decorator @legacyResourceOperation must use operationType "update".  
**Correlation:** `matched`  
**Recommendation (correct-generic-operation-type):** If the resource classification and HTTP verb are intended, correct operationType on `@legacyResourceOperation` to `"update"`. Choose the value matching actual semantics (GET permits read, list, or action), retain the exact resource model arguments, and inspect inherited template registrations. Do not add a public decorator alone: every generic decorator's operationType is checked. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/integrationRuntimes/{integrationRuntimeName}/nodes/{nodeName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `PATCH`.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.DataFactory/factories/integrationRuntimes`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/integrationRuntimes/{integrationRuntimeName}`
  - Operations:
    - [`createLinkedIntegrationRuntime`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L263) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L82) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L113) — `DELETE` (delete)
    - [`disableInteractiveQuery`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L404) — `POST` (action)
    - [`enableInteractiveQuery`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L391) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L64) — `GET` (read)
    - [`getConnectionInfo`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L156) — `POST` (action)
    - [`getIpAddress`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L369) — `POST` (action)
    - [`getMonitoringData`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L227) — `POST` (action)
    - [`getStatus`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L132) — `POST` (action)
    - [`integrationRuntimeNodesDelete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L323) — `DELETE` (action)
    - [`integrationRuntimeNodesGet`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L300) — `GET` (action)
    - [`integrationRuntimeNodesUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L346) — `PATCH` (action)
    - [`integrationRuntimeObjectMetadataGet`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L287) — `POST` (action)
    - [`listAuthKeys`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L178) — `POST` (action)
    - [`listByFactory`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L122) — `GET` (list)
    - [`listOutboundNetworkDependenciesEndpoints`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L143) — `GET` (action)
    - [`refresh`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L275) — `POST` (action)
    - [`regenerateAuthKey`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L167) — `POST` (action)
    - [`removeLinks`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L251) — `POST` (action)
    - [`start`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L189) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L200) — `POST` (action)
    - [`syncCredentials`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L215) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L101) — `PATCH` (update)
    - [`upgrade`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/datafactory/resource-manager/Microsoft.DataFactory/DataFactory/IntegrationRuntimeResource.tsp#L239) — `POST` (action)
