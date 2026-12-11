# model-as-resource details

- Spec: `specification/network/resource-manager/Microsoft.Network/Network`
- Source commit: `9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/model-as-resource`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261211_model-as-resource/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### MAR-1B15C559C775B9AC

**Operation:** [`Microsoft.Network.ApplicationGateways.applicationGatewayPrivateLinkResourcesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ApplicationGateway.tsp#L179)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/ApplicationGateway.tsp:179:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ApplicationGateway.tsp#L179)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/applicationGateways/{applicationGatewayName}/privateLinkResources`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/applicationGateways/{applicationGatewayName}/privateLinkResources`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Network/applicationGateways`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ApplicationGateway.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/applicationGateways/{applicationGatewayName}`
  - Operations:
    - [`applicationGatewayPrivateLinkResourcesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ApplicationGateway.tsp#L172) — `GET` (action)
    - [`backendHealth`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ApplicationGateway.tsp#L132) — `POST` (action)
    - [`backendHealthOnDemand`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ApplicationGateway.tsp#L152) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ApplicationGateway.tsp#L52) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ApplicationGateway.tsp#L72) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ApplicationGateway.tsp#L46) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ApplicationGateway.tsp#L86) — `GET` (list)
    - [`listAll`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ApplicationGateway.tsp#L92) — `GET` (list)
    - [`start`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ApplicationGateway.tsp#L102) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ApplicationGateway.tsp#L117) — `POST` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ApplicationGateway.tsp#L61) — `PATCH` (update)

### MAR-0B8CDD6E37D984FF

**Operation:** [`Microsoft.Network.ExpressRouteGateways.listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L136)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp:136:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L136)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteGateways`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteGateways`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-B5F9BA2093FE0C43

**Operation:** [`Microsoft.Network.ExpressRouteGateways.listBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L149)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp:149:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L149)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Network/expressRouteGateways`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.Network/expressRouteGateways`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-EA109DFE55DCAC48

**Operation:** [`Microsoft.Network.ExpressRouteGateways.expressRouteConnectionsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L164)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp:164:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L164)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteGateways/{expressRouteGatewayName}/expressRouteConnections/{connectionName}`  
**Diagnostic (warning, model-as-resource):** This PUT operation looks like a resource operation. Use @armResourceCreateOrUpdate or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceCreateOrUpdate` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteGateways/{expressRouteGatewayName}/expressRouteConnections/{connectionName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `PUT`.
- The rule recommends `@armResourceCreateOrUpdate` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Network/expressRouteGateways`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L16)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteGateways/{expressRouteGatewayName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L91) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L115) — `DELETE` (delete)
    - [`expressRouteConnectionsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L156) — `PUT` (action)
    - [`expressRouteConnectionsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L191) — `DELETE` (action)
    - [`expressRouteConnectionsGet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L178) — `GET` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L84) — `GET` (read)
    - [`getFailoverAllTestsDetails`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L224) — `POST` (action)
    - [`getFailoverSingleTestDetails`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L257) — `POST` (action)
    - [`getResiliencyInformation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L357) — `POST` (action)
    - [`getRoutesInformation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L334) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L211) — `GET` (action)
    - [`startSiteFailoverTest`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L289) — `POST` (action)
    - [`stopSiteFailoverTest`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L314) — `POST` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L100) — `PATCH` (update)

### MAR-340BBCD359B834B9

**Operation:** [`Microsoft.Network.ExpressRouteGateways.expressRouteConnectionsGet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L184)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp:184:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L184)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteGateways/{expressRouteGatewayName}/expressRouteConnections/{connectionName}`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceRead or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceRead` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteGateways/{expressRouteGatewayName}/expressRouteConnections/{connectionName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceRead` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Network/expressRouteGateways`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L16)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteGateways/{expressRouteGatewayName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L91) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L115) — `DELETE` (delete)
    - [`expressRouteConnectionsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L156) — `PUT` (action)
    - [`expressRouteConnectionsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L191) — `DELETE` (action)
    - [`expressRouteConnectionsGet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L178) — `GET` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L84) — `GET` (read)
    - [`getFailoverAllTestsDetails`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L224) — `POST` (action)
    - [`getFailoverSingleTestDetails`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L257) — `POST` (action)
    - [`getResiliencyInformation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L357) — `POST` (action)
    - [`getRoutesInformation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L334) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L211) — `GET` (action)
    - [`startSiteFailoverTest`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L289) — `POST` (action)
    - [`stopSiteFailoverTest`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L314) — `POST` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L100) — `PATCH` (update)

### MAR-FE6D0AF9C932805A

**Operation:** [`Microsoft.Network.ExpressRouteGateways.expressRouteConnectionsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L197)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp:197:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L197)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteGateways/{expressRouteGatewayName}/expressRouteConnections/{connectionName}`  
**Diagnostic (warning, model-as-resource):** This DELETE operation looks like a resource operation. Use @armResourceDelete or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceDelete` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteGateways/{expressRouteGatewayName}/expressRouteConnections/{connectionName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `DELETE`.
- The rule recommends `@armResourceDelete` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Network/expressRouteGateways`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L16)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteGateways/{expressRouteGatewayName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L91) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L115) — `DELETE` (delete)
    - [`expressRouteConnectionsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L156) — `PUT` (action)
    - [`expressRouteConnectionsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L191) — `DELETE` (action)
    - [`expressRouteConnectionsGet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L178) — `GET` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L84) — `GET` (read)
    - [`getFailoverAllTestsDetails`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L224) — `POST` (action)
    - [`getFailoverSingleTestDetails`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L257) — `POST` (action)
    - [`getResiliencyInformation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L357) — `POST` (action)
    - [`getRoutesInformation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L334) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L211) — `GET` (action)
    - [`startSiteFailoverTest`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L289) — `POST` (action)
    - [`stopSiteFailoverTest`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L314) — `POST` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L100) — `PATCH` (update)

### MAR-6E608C6F60987D5C

**Operation:** [`Microsoft.Network.ExpressRouteLags.linksGet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L212)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp:212:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L212)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteLags/{expressRouteLagName}/links/{linkName}`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceRead or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceRead` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteLags/{expressRouteLagName}/links/{linkName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceRead` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Network/expressRouteLags`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L15)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteLags/{expressRouteLagName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L134) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L156) — `DELETE` (delete)
    - [`generateLoa`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L193) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L127) — `GET` (read)
    - [`linksGet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L206) — `GET` (action)
    - [`linksList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L219) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L181) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L170) — `GET` (list)
    - [`membersGet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L234) — `GET` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L144) — `PATCH` (update)

### MAR-C46851808A516101

**Operation:** [`Microsoft.Network.ExpressRouteLags.linksList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L227)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp:227:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L227)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteLags/{expressRouteLagName}/links`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteLags/{expressRouteLagName}/links`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Network/expressRouteLags`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L15)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteLags/{expressRouteLagName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L134) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L156) — `DELETE` (delete)
    - [`generateLoa`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L193) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L127) — `GET` (read)
    - [`linksGet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L206) — `GET` (action)
    - [`linksList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L219) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L181) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L170) — `GET` (list)
    - [`membersGet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L234) — `GET` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L144) — `PATCH` (update)

### MAR-F93F3EC7BE935390

**Operation:** [`Microsoft.Network.ExpressRouteLags.membersGet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L240)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp:240:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L240)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteLags/{expressRouteLagName}/links/{linkName}/members/{memberName}`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceRead or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceRead` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteLags/{expressRouteLagName}/links/{linkName}/members/{memberName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceRead` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Network/expressRouteLags`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L15)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteLags/{expressRouteLagName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L134) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L156) — `DELETE` (delete)
    - [`generateLoa`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L193) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L127) — `GET` (read)
    - [`linksGet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L206) — `GET` (action)
    - [`linksList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L219) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L181) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L170) — `GET` (list)
    - [`membersGet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L234) — `GET` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L144) — `PATCH` (update)

### MAR-49FA2C22FD88C830

**Operation:** [`Microsoft.Network.ExpressRouteLags.membersList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L254)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp:254:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L254)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteLags/{expressRouteLagName}/links/{linkName}/members`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteLags/{expressRouteLagName}/links/{linkName}/members`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-5CD7B4886F9570E3

**Operation:** [`Microsoft.Network.LoadBalancers.loadBalancerNetworkInterfacesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/LoadBalancer.tsp#L129)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/LoadBalancer.tsp:129:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/LoadBalancer.tsp#L129)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/loadBalancers/{loadBalancerName}/networkInterfaces`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/loadBalancers/{loadBalancerName}/networkInterfaces`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Network/loadBalancers`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/LoadBalancer.models.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/loadBalancers/{loadBalancerName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/LoadBalancer.tsp#L67) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/LoadBalancer.tsp#L85) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/LoadBalancer.tsp#L43) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/LoadBalancer.tsp#L98) — `GET` (list)
    - [`listAll`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/LoadBalancer.tsp#L103) — `GET` (list)
    - [`loadBalancerNetworkInterfacesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/LoadBalancer.tsp#L123) — `GET` (action)
    - [`migrateToIpBased`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/LoadBalancer.tsp#L112) — `POST` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/LoadBalancer.tsp#L75) — `PATCH` (update)

### MAR-A2C154A7133D8935

**Operation:** [`Microsoft.Network.NetworkInterfaceOperationGroup.networkInterfaceLoadBalancersList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkInterface.tsp#L196)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/NetworkInterface.tsp:196:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkInterface.tsp#L196)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkInterfaces/{networkInterfaceName}/loadBalancers`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkInterfaces/{networkInterfaceName}/loadBalancers`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Network/networkInterfaces`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkInterface.models.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkInterfaces/{networkInterfaceName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkInterface.tsp#L110) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkInterface.tsp#L130) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkInterface.tsp#L93) — `GET` (read)
    - [`getEffectiveRouteTable`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkInterface.tsp#L163) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkInterface.tsp#L144) — `GET` (list)
    - [`listAll`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkInterface.tsp#L153) — `GET` (list)
    - [`listCloudServiceNetworkInterfaces`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/routes.tsp#L245) — `GET` (list)
    - [`listEffectiveNetworkSecurityGroups`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkInterface.tsp#L176) — `POST` (action)
    - [`networkInterfaceLoadBalancersList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkInterface.tsp#L189) — `GET` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkInterface.tsp#L119) — `PATCH` (update)

### MAR-F15CF4A8BABDF394

**Operation:** [`Microsoft.Network.NetworkVirtualApplianceConnections.networkVirtualApplianceConnectionsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L72)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp:72:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L72)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkVirtualAppliances/{networkVirtualApplianceName}/networkVirtualApplianceConnections/{connectionName}`  
**Diagnostic (warning, model-as-resource):** This PUT operation looks like a resource operation. Use @armResourceCreateOrUpdate or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceCreateOrUpdate` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkVirtualAppliances/{networkVirtualApplianceName}/networkVirtualApplianceConnections/{connectionName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `PUT`.
- The rule recommends `@armResourceCreateOrUpdate` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Network/networkVirtualAppliances`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L15)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkVirtualAppliances/{networkVirtualApplianceName}`
  - Operations:
    - [`abortMigration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L278) — `POST` (action)
    - [`commitMigration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L263) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L150) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L171) — `DELETE` (delete)
    - [`executeMigration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L248) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L134) — `GET` (read)
    - [`getBootDiagnosticLogs`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L223) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L192) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L184) — `GET` (list)
    - [`networkVirtualApplianceConnectionsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L67) — `PUT` (action)
    - [`networkVirtualApplianceConnectionsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L98) — `DELETE` (action)
    - [`networkVirtualApplianceConnectionsGet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L86) — `GET` (action)
    - [`networkVirtualApplianceConnectionsList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L116) — `GET` (action)
    - [`prepareMigration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L233) — `POST` (action)
    - [`reimage`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L212) — `POST` (action)
    - [`restart`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L201) — `POST` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L161) — `PATCH` (update)

### MAR-B155D536F05DF847

**Operation:** [`Microsoft.Network.NetworkVirtualApplianceConnections.networkVirtualApplianceConnectionsGet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L91)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp:91:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L91)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkVirtualAppliances/{networkVirtualApplianceName}/networkVirtualApplianceConnections/{connectionName}`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceRead or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceRead` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkVirtualAppliances/{networkVirtualApplianceName}/networkVirtualApplianceConnections/{connectionName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceRead` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Network/networkVirtualAppliances`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L15)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkVirtualAppliances/{networkVirtualApplianceName}`
  - Operations:
    - [`abortMigration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L278) — `POST` (action)
    - [`commitMigration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L263) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L150) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L171) — `DELETE` (delete)
    - [`executeMigration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L248) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L134) — `GET` (read)
    - [`getBootDiagnosticLogs`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L223) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L192) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L184) — `GET` (list)
    - [`networkVirtualApplianceConnectionsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L67) — `PUT` (action)
    - [`networkVirtualApplianceConnectionsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L98) — `DELETE` (action)
    - [`networkVirtualApplianceConnectionsGet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L86) — `GET` (action)
    - [`networkVirtualApplianceConnectionsList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L116) — `GET` (action)
    - [`prepareMigration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L233) — `POST` (action)
    - [`reimage`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L212) — `POST` (action)
    - [`restart`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L201) — `POST` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L161) — `PATCH` (update)

### MAR-09B502C7D66AC236

**Operation:** [`Microsoft.Network.NetworkVirtualApplianceConnections.networkVirtualApplianceConnectionsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L103)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp:103:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L103)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkVirtualAppliances/{networkVirtualApplianceName}/networkVirtualApplianceConnections/{connectionName}`  
**Diagnostic (warning, model-as-resource):** This DELETE operation looks like a resource operation. Use @armResourceDelete or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceDelete` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkVirtualAppliances/{networkVirtualApplianceName}/networkVirtualApplianceConnections/{connectionName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `DELETE`.
- The rule recommends `@armResourceDelete` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Network/networkVirtualAppliances`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L15)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkVirtualAppliances/{networkVirtualApplianceName}`
  - Operations:
    - [`abortMigration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L278) — `POST` (action)
    - [`commitMigration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L263) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L150) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L171) — `DELETE` (delete)
    - [`executeMigration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L248) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L134) — `GET` (read)
    - [`getBootDiagnosticLogs`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L223) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L192) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L184) — `GET` (list)
    - [`networkVirtualApplianceConnectionsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L67) — `PUT` (action)
    - [`networkVirtualApplianceConnectionsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L98) — `DELETE` (action)
    - [`networkVirtualApplianceConnectionsGet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L86) — `GET` (action)
    - [`networkVirtualApplianceConnectionsList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L116) — `GET` (action)
    - [`prepareMigration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L233) — `POST` (action)
    - [`reimage`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L212) — `POST` (action)
    - [`restart`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L201) — `POST` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L161) — `PATCH` (update)

### MAR-1C8E7A20B1E60CEA

**Operation:** [`Microsoft.Network.NetworkWatchers.create`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L376)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp:376:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L376)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}/packetCaptures/{packetCaptureName}`  
**Diagnostic (warning, model-as-resource):** This PUT operation looks like a resource operation. Use @armResourceCreateOrUpdate or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceCreateOrUpdate` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}/packetCaptures/{packetCaptureName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `PUT`.
- The rule recommends `@armResourceCreateOrUpdate` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Network/networkWatchers`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.models.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}`
  - Operations:
    - [`checkConnectivity`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L288) — `POST` (action)
    - [`connectionAnalyzersCreate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L469) — `PUT` (action)
    - [`connectionAnalyzersDelete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L505) — `DELETE` (action)
    - [`connectionAnalyzersGet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L491) — `GET` (action)
    - [`connectionAnalyzersQuery`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L553) — `POST` (action)
    - [`connectionAnalyzersUpdateTags`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L520) — `PATCH` (action)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L368) — `PUT` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L76) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L98) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L69) — `GET` (read)
    - [`getAzureReachabilityReport`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L308) — `POST` (action)
    - [`getFlowLogStatus`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L267) — `POST` (action)
    - [`getNetworkConfigurationDiagnostic`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L348) — `POST` (action)
    - [`getNextHop`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L165) — `POST` (action)
    - [`getStatus`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L434) — `POST` (action)
    - [`getTopology`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L131) — `POST` (action)
    - [`getTroubleshooting`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L206) — `POST` (action)
    - [`getTroubleshootingResult`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L226) — `POST` (action)
    - [`getVMSecurityRules`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L185) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L108) — `GET` (list)
    - [`listAll`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L119) — `GET` (list)
    - [`listAvailableProviders`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L328) — `POST` (action)
    - [`packetCapturesDelete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L401) — `DELETE` (action)
    - [`packetCapturesGet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L388) — `GET` (action)
    - [`packetCapturesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L455) — `GET` (action)
    - [`setFlowLogConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L246) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L415) — `POST` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L86) — `PATCH` (update)
    - [`verifyIPFlow`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L144) — `POST` (action)

### MAR-19AD520190ACBA3B

**Operation:** [`Microsoft.Network.NetworkWatchers.packetCapturesGet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L394)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp:394:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L394)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}/packetCaptures/{packetCaptureName}`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceRead or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceRead` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}/packetCaptures/{packetCaptureName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceRead` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Network/networkWatchers`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.models.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}`
  - Operations:
    - [`checkConnectivity`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L288) — `POST` (action)
    - [`connectionAnalyzersCreate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L469) — `PUT` (action)
    - [`connectionAnalyzersDelete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L505) — `DELETE` (action)
    - [`connectionAnalyzersGet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L491) — `GET` (action)
    - [`connectionAnalyzersQuery`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L553) — `POST` (action)
    - [`connectionAnalyzersUpdateTags`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L520) — `PATCH` (action)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L368) — `PUT` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L76) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L98) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L69) — `GET` (read)
    - [`getAzureReachabilityReport`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L308) — `POST` (action)
    - [`getFlowLogStatus`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L267) — `POST` (action)
    - [`getNetworkConfigurationDiagnostic`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L348) — `POST` (action)
    - [`getNextHop`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L165) — `POST` (action)
    - [`getStatus`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L434) — `POST` (action)
    - [`getTopology`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L131) — `POST` (action)
    - [`getTroubleshooting`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L206) — `POST` (action)
    - [`getTroubleshootingResult`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L226) — `POST` (action)
    - [`getVMSecurityRules`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L185) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L108) — `GET` (list)
    - [`listAll`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L119) — `GET` (list)
    - [`listAvailableProviders`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L328) — `POST` (action)
    - [`packetCapturesDelete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L401) — `DELETE` (action)
    - [`packetCapturesGet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L388) — `GET` (action)
    - [`packetCapturesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L455) — `GET` (action)
    - [`setFlowLogConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L246) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L415) — `POST` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L86) — `PATCH` (update)
    - [`verifyIPFlow`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L144) — `POST` (action)

### MAR-0F3B2A32FA4698B0

**Operation:** [`Microsoft.Network.NetworkWatchers.packetCapturesDelete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L407)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp:407:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L407)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}/packetCaptures/{packetCaptureName}`  
**Diagnostic (warning, model-as-resource):** This DELETE operation looks like a resource operation. Use @armResourceDelete or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceDelete` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}/packetCaptures/{packetCaptureName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `DELETE`.
- The rule recommends `@armResourceDelete` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Network/networkWatchers`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.models.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}`
  - Operations:
    - [`checkConnectivity`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L288) — `POST` (action)
    - [`connectionAnalyzersCreate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L469) — `PUT` (action)
    - [`connectionAnalyzersDelete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L505) — `DELETE` (action)
    - [`connectionAnalyzersGet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L491) — `GET` (action)
    - [`connectionAnalyzersQuery`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L553) — `POST` (action)
    - [`connectionAnalyzersUpdateTags`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L520) — `PATCH` (action)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L368) — `PUT` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L76) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L98) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L69) — `GET` (read)
    - [`getAzureReachabilityReport`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L308) — `POST` (action)
    - [`getFlowLogStatus`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L267) — `POST` (action)
    - [`getNetworkConfigurationDiagnostic`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L348) — `POST` (action)
    - [`getNextHop`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L165) — `POST` (action)
    - [`getStatus`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L434) — `POST` (action)
    - [`getTopology`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L131) — `POST` (action)
    - [`getTroubleshooting`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L206) — `POST` (action)
    - [`getTroubleshootingResult`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L226) — `POST` (action)
    - [`getVMSecurityRules`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L185) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L108) — `GET` (list)
    - [`listAll`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L119) — `GET` (list)
    - [`listAvailableProviders`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L328) — `POST` (action)
    - [`packetCapturesDelete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L401) — `DELETE` (action)
    - [`packetCapturesGet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L388) — `GET` (action)
    - [`packetCapturesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L455) — `GET` (action)
    - [`setFlowLogConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L246) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L415) — `POST` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L86) — `PATCH` (update)
    - [`verifyIPFlow`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L144) — `POST` (action)

### MAR-83A60F19CD0C3197

**Operation:** [`Microsoft.Network.NetworkWatchers.connectionAnalyzersCreate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L477)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp:477:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L477)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}/connectionAnalyzers/{connectionAnalyzerName}`  
**Diagnostic (warning, model-as-resource):** This PUT operation looks like a resource operation. Use @armResourceCreateOrUpdate or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceCreateOrUpdate` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}/connectionAnalyzers/{connectionAnalyzerName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `PUT`.
- The rule recommends `@armResourceCreateOrUpdate` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Network/networkWatchers`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.models.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}`
  - Operations:
    - [`checkConnectivity`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L288) — `POST` (action)
    - [`connectionAnalyzersCreate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L469) — `PUT` (action)
    - [`connectionAnalyzersDelete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L505) — `DELETE` (action)
    - [`connectionAnalyzersGet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L491) — `GET` (action)
    - [`connectionAnalyzersQuery`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L553) — `POST` (action)
    - [`connectionAnalyzersUpdateTags`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L520) — `PATCH` (action)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L368) — `PUT` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L76) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L98) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L69) — `GET` (read)
    - [`getAzureReachabilityReport`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L308) — `POST` (action)
    - [`getFlowLogStatus`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L267) — `POST` (action)
    - [`getNetworkConfigurationDiagnostic`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L348) — `POST` (action)
    - [`getNextHop`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L165) — `POST` (action)
    - [`getStatus`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L434) — `POST` (action)
    - [`getTopology`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L131) — `POST` (action)
    - [`getTroubleshooting`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L206) — `POST` (action)
    - [`getTroubleshootingResult`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L226) — `POST` (action)
    - [`getVMSecurityRules`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L185) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L108) — `GET` (list)
    - [`listAll`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L119) — `GET` (list)
    - [`listAvailableProviders`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L328) — `POST` (action)
    - [`packetCapturesDelete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L401) — `DELETE` (action)
    - [`packetCapturesGet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L388) — `GET` (action)
    - [`packetCapturesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L455) — `GET` (action)
    - [`setFlowLogConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L246) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L415) — `POST` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L86) — `PATCH` (update)
    - [`verifyIPFlow`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L144) — `POST` (action)

### MAR-4BCA805790063EA4

**Operation:** [`Microsoft.Network.NetworkWatchers.connectionAnalyzersGet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L498)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp:498:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L498)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}/connectionAnalyzers/{connectionAnalyzerName}`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceRead or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceRead` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}/connectionAnalyzers/{connectionAnalyzerName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceRead` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Network/networkWatchers`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.models.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}`
  - Operations:
    - [`checkConnectivity`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L288) — `POST` (action)
    - [`connectionAnalyzersCreate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L469) — `PUT` (action)
    - [`connectionAnalyzersDelete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L505) — `DELETE` (action)
    - [`connectionAnalyzersGet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L491) — `GET` (action)
    - [`connectionAnalyzersQuery`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L553) — `POST` (action)
    - [`connectionAnalyzersUpdateTags`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L520) — `PATCH` (action)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L368) — `PUT` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L76) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L98) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L69) — `GET` (read)
    - [`getAzureReachabilityReport`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L308) — `POST` (action)
    - [`getFlowLogStatus`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L267) — `POST` (action)
    - [`getNetworkConfigurationDiagnostic`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L348) — `POST` (action)
    - [`getNextHop`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L165) — `POST` (action)
    - [`getStatus`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L434) — `POST` (action)
    - [`getTopology`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L131) — `POST` (action)
    - [`getTroubleshooting`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L206) — `POST` (action)
    - [`getTroubleshootingResult`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L226) — `POST` (action)
    - [`getVMSecurityRules`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L185) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L108) — `GET` (list)
    - [`listAll`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L119) — `GET` (list)
    - [`listAvailableProviders`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L328) — `POST` (action)
    - [`packetCapturesDelete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L401) — `DELETE` (action)
    - [`packetCapturesGet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L388) — `GET` (action)
    - [`packetCapturesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L455) — `GET` (action)
    - [`setFlowLogConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L246) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L415) — `POST` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L86) — `PATCH` (update)
    - [`verifyIPFlow`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L144) — `POST` (action)

### MAR-F3BEBD7CF46F1EC5

**Operation:** [`Microsoft.Network.NetworkWatchers.connectionAnalyzersDelete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L512)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp:512:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L512)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}/connectionAnalyzers/{connectionAnalyzerName}`  
**Diagnostic (warning, model-as-resource):** This DELETE operation looks like a resource operation. Use @armResourceDelete or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceDelete` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}/connectionAnalyzers/{connectionAnalyzerName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `DELETE`.
- The rule recommends `@armResourceDelete` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Network/networkWatchers`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.models.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}`
  - Operations:
    - [`checkConnectivity`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L288) — `POST` (action)
    - [`connectionAnalyzersCreate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L469) — `PUT` (action)
    - [`connectionAnalyzersDelete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L505) — `DELETE` (action)
    - [`connectionAnalyzersGet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L491) — `GET` (action)
    - [`connectionAnalyzersQuery`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L553) — `POST` (action)
    - [`connectionAnalyzersUpdateTags`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L520) — `PATCH` (action)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L368) — `PUT` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L76) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L98) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L69) — `GET` (read)
    - [`getAzureReachabilityReport`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L308) — `POST` (action)
    - [`getFlowLogStatus`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L267) — `POST` (action)
    - [`getNetworkConfigurationDiagnostic`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L348) — `POST` (action)
    - [`getNextHop`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L165) — `POST` (action)
    - [`getStatus`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L434) — `POST` (action)
    - [`getTopology`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L131) — `POST` (action)
    - [`getTroubleshooting`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L206) — `POST` (action)
    - [`getTroubleshootingResult`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L226) — `POST` (action)
    - [`getVMSecurityRules`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L185) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L108) — `GET` (list)
    - [`listAll`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L119) — `GET` (list)
    - [`listAvailableProviders`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L328) — `POST` (action)
    - [`packetCapturesDelete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L401) — `DELETE` (action)
    - [`packetCapturesGet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L388) — `GET` (action)
    - [`packetCapturesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L455) — `GET` (action)
    - [`setFlowLogConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L246) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L415) — `POST` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L86) — `PATCH` (update)
    - [`verifyIPFlow`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L144) — `POST` (action)

### MAR-006D5493CC41833A

**Operation:** [`Microsoft.Network.NetworkWatchers.connectionAnalyzersUpdateTags`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L527)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp:527:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L527)  
**HTTP:** `PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}/connectionAnalyzers/{connectionAnalyzerName}`  
**Diagnostic (warning, model-as-resource):** This PATCH operation looks like a resource operation. Use @armResourceUpdate or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceUpdate` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}/connectionAnalyzers/{connectionAnalyzerName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `PATCH`.
- The rule recommends `@armResourceUpdate` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Network/networkWatchers`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.models.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}`
  - Operations:
    - [`checkConnectivity`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L288) — `POST` (action)
    - [`connectionAnalyzersCreate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L469) — `PUT` (action)
    - [`connectionAnalyzersDelete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L505) — `DELETE` (action)
    - [`connectionAnalyzersGet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L491) — `GET` (action)
    - [`connectionAnalyzersQuery`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L553) — `POST` (action)
    - [`connectionAnalyzersUpdateTags`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L520) — `PATCH` (action)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L368) — `PUT` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L76) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L98) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L69) — `GET` (read)
    - [`getAzureReachabilityReport`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L308) — `POST` (action)
    - [`getFlowLogStatus`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L267) — `POST` (action)
    - [`getNetworkConfigurationDiagnostic`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L348) — `POST` (action)
    - [`getNextHop`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L165) — `POST` (action)
    - [`getStatus`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L434) — `POST` (action)
    - [`getTopology`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L131) — `POST` (action)
    - [`getTroubleshooting`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L206) — `POST` (action)
    - [`getTroubleshootingResult`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L226) — `POST` (action)
    - [`getVMSecurityRules`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L185) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L108) — `GET` (list)
    - [`listAll`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L119) — `GET` (list)
    - [`listAvailableProviders`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L328) — `POST` (action)
    - [`packetCapturesDelete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L401) — `DELETE` (action)
    - [`packetCapturesGet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L388) — `GET` (action)
    - [`packetCapturesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L455) — `GET` (action)
    - [`setFlowLogConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L246) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L415) — `POST` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L86) — `PATCH` (update)
    - [`verifyIPFlow`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L144) — `POST` (action)

### MAR-33D77E39BF1E8F0A

**Operation:** [`Microsoft.Network.NetworkWatchers.connectionAnalyzersList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L542)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp:542:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L542)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}/connectionAnalyzers`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}/connectionAnalyzers`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-E143D851A76784F4

**Operation:** [`Microsoft.Network.PrivateEndpoints.privateDnsZoneGroupsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L109)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp:109:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L109)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/privateEndpoints/{privateEndpointName}/privateDnsZoneGroups/{privateDnsZoneGroupName}`  
**Diagnostic (warning, model-as-resource):** This DELETE operation looks like a resource operation. Use @armResourceDelete or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceDelete` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/privateEndpoints/{privateEndpointName}/privateDnsZoneGroups/{privateDnsZoneGroupName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `DELETE`.
- The rule recommends `@armResourceDelete` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Network/privateEndpoints`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.models.tsp#L12)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/privateEndpoints/{privateEndpointName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L60) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L70) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L42) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L85) — `GET` (list)
    - [`listBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L92) — `GET` (list)
    - [`privateDnsZoneGroupsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L136) — `PUT` (action)
    - [`privateDnsZoneGroupsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L103) — `DELETE` (action)
    - [`privateDnsZoneGroupsGet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L123) — `GET` (action)
    - [`privateDnsZoneGroupsList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L158) — `GET` (action)

### MAR-1851455F19E714C5

**Operation:** [`Microsoft.Network.PrivateEndpoints.privateDnsZoneGroupsGet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L129)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp:129:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L129)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/privateEndpoints/{privateEndpointName}/privateDnsZoneGroups/{privateDnsZoneGroupName}`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceRead or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceRead` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/privateEndpoints/{privateEndpointName}/privateDnsZoneGroups/{privateDnsZoneGroupName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceRead` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Network/privateEndpoints`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.models.tsp#L12)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/privateEndpoints/{privateEndpointName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L60) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L70) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L42) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L85) — `GET` (list)
    - [`listBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L92) — `GET` (list)
    - [`privateDnsZoneGroupsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L136) — `PUT` (action)
    - [`privateDnsZoneGroupsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L103) — `DELETE` (action)
    - [`privateDnsZoneGroupsGet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L123) — `GET` (action)
    - [`privateDnsZoneGroupsList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L158) — `GET` (action)

### MAR-A4EFC8FD8AED18C7

**Operation:** [`Microsoft.Network.PrivateEndpoints.privateDnsZoneGroupsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L144)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp:144:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L144)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/privateEndpoints/{privateEndpointName}/privateDnsZoneGroups/{privateDnsZoneGroupName}`  
**Diagnostic (warning, model-as-resource):** This PUT operation looks like a resource operation. Use @armResourceCreateOrUpdate or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceCreateOrUpdate` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/privateEndpoints/{privateEndpointName}/privateDnsZoneGroups/{privateDnsZoneGroupName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `PUT`.
- The rule recommends `@armResourceCreateOrUpdate` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Network/privateEndpoints`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.models.tsp#L12)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/privateEndpoints/{privateEndpointName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L60) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L70) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L42) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L85) — `GET` (list)
    - [`listBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L92) — `GET` (list)
    - [`privateDnsZoneGroupsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L136) — `PUT` (action)
    - [`privateDnsZoneGroupsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L103) — `DELETE` (action)
    - [`privateDnsZoneGroupsGet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L123) — `GET` (action)
    - [`privateDnsZoneGroupsList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L158) — `GET` (action)

### MAR-48214C393CE0BFBC

**Operation:** [`Microsoft.Network.RouteFilters.routeFilterRulesDelete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L146)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp:146:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L146)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/routeFilters/{routeFilterName}/routeFilterRules/{ruleName}`  
**Diagnostic (warning, model-as-resource):** This DELETE operation looks like a resource operation. Use @armResourceDelete or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceDelete` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/routeFilters/{routeFilterName}/routeFilterRules/{ruleName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `DELETE`.
- The rule recommends `@armResourceDelete` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Network/routeFilters`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/routeFilters/{routeFilterName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L78) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L100) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L60) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L128) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L118) — `GET` (list)
    - [`listByRouteFilter`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L197) — `GET` (action)
    - [`routeFilterRulesCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L175) — `PUT` (action)
    - [`routeFilterRulesDelete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L139) — `DELETE` (action)
    - [`routeFilterRulesGet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L162) — `GET` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L88) — `PATCH` (update)

### MAR-00A4256466331282

**Operation:** [`Microsoft.Network.RouteFilters.routeFilterRulesGet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L168)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp:168:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L168)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/routeFilters/{routeFilterName}/routeFilterRules/{ruleName}`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceRead or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceRead` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/routeFilters/{routeFilterName}/routeFilterRules/{ruleName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceRead` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Network/routeFilters`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/routeFilters/{routeFilterName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L78) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L100) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L60) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L128) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L118) — `GET` (list)
    - [`listByRouteFilter`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L197) — `GET` (action)
    - [`routeFilterRulesCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L175) — `PUT` (action)
    - [`routeFilterRulesDelete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L139) — `DELETE` (action)
    - [`routeFilterRulesGet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L162) — `GET` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L88) — `PATCH` (update)

### MAR-5503AB1051DC2CF7

**Operation:** [`Microsoft.Network.RouteFilters.routeFilterRulesCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L183)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp:183:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L183)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/routeFilters/{routeFilterName}/routeFilterRules/{ruleName}`  
**Diagnostic (warning, model-as-resource):** This PUT operation looks like a resource operation. Use @armResourceCreateOrUpdate or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceCreateOrUpdate` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/routeFilters/{routeFilterName}/routeFilterRules/{ruleName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `PUT`.
- The rule recommends `@armResourceCreateOrUpdate` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Network/routeFilters`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/routeFilters/{routeFilterName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L78) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L100) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L60) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L128) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L118) — `GET` (list)
    - [`listByRouteFilter`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L197) — `GET` (action)
    - [`routeFilterRulesCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L175) — `PUT` (action)
    - [`routeFilterRulesDelete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L139) — `DELETE` (action)
    - [`routeFilterRulesGet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L162) — `GET` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L88) — `PATCH` (update)

### MAR-622F7FE6ED9CD560

**Operation:** [`Microsoft.Network.ApplicationGatewaysOperationGroup.listAvailableWafRuleSets`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/routes.tsp#L67)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/routes.tsp:67:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/routes.tsp#L67)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Network/applicationGatewayAvailableWafRuleSets`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.Network/applicationGatewayAvailableWafRuleSets`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-0E483ED24D643E06

**Operation:** [`Microsoft.Network.AvailableDelegationsOperationGroup.list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/routes.tsp#L84)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/routes.tsp:84:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/routes.tsp#L84)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Network/locations/{location}/availableDelegations`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.Network/locations/{location}/availableDelegations`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-C925F96EAB20DB0B

**Operation:** [`Microsoft.Network.AvailableResourceGroupDelegationsOperationGroup.list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/routes.tsp#L102)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/routes.tsp:102:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/routes.tsp#L102)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/locations/{location}/availableDelegations`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/locations/{location}/availableDelegations`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-4BDC9AF6ACAA49AE

**Operation:** [`Microsoft.Network.AvailableServiceAliasesOperationGroup.list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/routes.tsp#L120)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/routes.tsp:120:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/routes.tsp#L120)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Network/locations/{location}/availableServiceAliases`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.Network/locations/{location}/availableServiceAliases`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-C5A7613187593456

**Operation:** [`Microsoft.Network.AvailableServiceAliasesOperationGroup.listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/routes.tsp#L134)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/routes.tsp:134:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/routes.tsp#L134)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/locations/{location}/availableServiceAliases`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/locations/{location}/availableServiceAliases`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-57106173F0E8026A

**Operation:** [`Microsoft.Network.AzureFirewallFqdnTagsOperationGroup.listAll`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/routes.tsp#L154)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/routes.tsp:154:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/routes.tsp#L154)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Network/azureFirewallFqdnTags`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.Network/azureFirewallFqdnTags`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-9A12D885DADD484F

**Operation:** [`Microsoft.Network.AvailableEndpointServicesOperationGroup.list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/routes.tsp#L287)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/routes.tsp:287:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/routes.tsp#L287)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Network/locations/{location}/virtualNetworkAvailableEndpointServices`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.Network/locations/{location}/virtualNetworkAvailableEndpointServices`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-FAA108D48477FF54

**Operation:** [`Microsoft.Network.ExpressRouteServiceProvidersOperationGroup.list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/routes.tsp#L307)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/routes.tsp:307:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/routes.tsp#L307)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Network/expressRouteServiceProviders`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.Network/expressRouteServiceProviders`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-034349EB78B6FB26

**Operation:** [`Microsoft.Network.NetworkSecurityPerimeterAssociableResourceTypesOperationGroup.list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/routes.tsp#L346)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/routes.tsp:346:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/routes.tsp#L346)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Network/locations/{location}/perimeterAssociableResourceTypes`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.Network/locations/{location}/perimeterAssociableResourceTypes`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-84C36D2CA2013E52

**Operation:** [`Microsoft.Network.AvailablePrivateEndpointTypesOperationGroup.list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/routes.tsp#L409)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/routes.tsp:409:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/routes.tsp#L409)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Network/locations/{location}/availablePrivateEndpointTypes`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.Network/locations/{location}/availablePrivateEndpointTypes`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-AD104802826E7409

**Operation:** [`Microsoft.Network.AvailablePrivateEndpointTypesOperationGroup.listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/routes.tsp#L422)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/routes.tsp:422:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/routes.tsp#L422)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/locations/{location}/availablePrivateEndpointTypes`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/locations/{location}/availablePrivateEndpointTypes`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-BA7F5F14A55703DD

**Operation:** [`Microsoft.Network.BgpServiceCommunitiesOperationGroup.list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/routes.tsp#L501)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/routes.tsp:501:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/routes.tsp#L501)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Network/bgpServiceCommunities`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.Network/bgpServiceCommunities`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-3CE3479A3075AC65

**Operation:** [`Microsoft.Network.FirewallPolicyIdpsSignaturesOverrides.list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/SignaturesOverrides.tsp#L91)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/SignaturesOverrides.tsp:91:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/SignaturesOverrides.tsp#L91)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/firewallPolicies/{firewallPolicyName}/signatureOverrides`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/firewallPolicies/{firewallPolicyName}/signatureOverrides`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-AB94E13F24974E5C

**Operation:** [`Microsoft.Network.Subnets.resourceNavigationLinksList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/Subnet.tsp#L97)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/Subnet.tsp:97:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/Subnet.tsp#L97)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworks/{virtualNetworkName}/subnets/{subnetName}/resourceNavigationLinks`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworks/{virtualNetworkName}/subnets/{subnetName}/resourceNavigationLinks`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Network/virtualNetworks/subnets`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/Subnet.models.tsp#L12)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworks/{virtualNetworkName}/subnets/{subnetName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/Subnet.tsp#L36) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/Subnet.tsp#L42) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/Subnet.tsp#L19) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/Subnet.tsp#L56) — `GET` (list)
    - [`prepareNetworkPolicies`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/Subnet.tsp#L62) — `POST` (action)
    - [`resourceNavigationLinksList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/Subnet.tsp#L92) — `GET` (action)
    - [`serviceAssociationLinksList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/Subnet.tsp#L104) — `GET` (action)
    - [`unprepareNetworkPolicies`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/Subnet.tsp#L77) — `POST` (action)

### MAR-20266EB171D0B9B1

**Operation:** [`Microsoft.Network.Subnets.serviceAssociationLinksList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/Subnet.tsp#L109)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/Subnet.tsp:109:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/Subnet.tsp#L109)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworks/{virtualNetworkName}/subnets/{subnetName}/serviceAssociationLinks`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworks/{virtualNetworkName}/subnets/{subnetName}/serviceAssociationLinks`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Network/virtualNetworks/subnets`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/Subnet.models.tsp#L12)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworks/{virtualNetworkName}/subnets/{subnetName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/Subnet.tsp#L36) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/Subnet.tsp#L42) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/Subnet.tsp#L19) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/Subnet.tsp#L56) — `GET` (list)
    - [`prepareNetworkPolicies`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/Subnet.tsp#L62) — `POST` (action)
    - [`resourceNavigationLinksList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/Subnet.tsp#L92) — `GET` (action)
    - [`serviceAssociationLinksList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/Subnet.tsp#L104) — `GET` (action)
    - [`unprepareNetworkPolicies`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/Subnet.tsp#L77) — `POST` (action)

### MAR-915A73EF274AD070

**Operation:** [`Microsoft.Network.SwapResources.list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/SwapResource.tsp#L139)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/SwapResource.tsp:139:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/SwapResource.tsp#L139)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{groupName}/providers/microsoft.Compute/cloudServices/{resourceName}/providers/Microsoft.Network/cloudServiceSlots`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{groupName}/providers/microsoft.Compute/cloudServices/{resourceName}/providers/Microsoft.Network/cloudServiceSlots`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-CBF9CDBD4C42B785

**Operation:** [`Microsoft.Network.VirtualHubs.hubVirtualNetworkConnectionsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L199)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp:199:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L199)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualHubs/{virtualHubName}/hubVirtualNetworkConnections/{connectionName}`  
**Diagnostic (warning, model-as-resource):** This PUT operation looks like a resource operation. Use @armResourceCreateOrUpdate or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceCreateOrUpdate` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualHubs/{virtualHubName}/hubVirtualNetworkConnections/{connectionName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `PUT`.
- The rule recommends `@armResourceCreateOrUpdate` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Network/virtualHubs`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualHubs/{virtualHubName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L99) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L120) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L93) — `GET` (read)
    - [`getEffectiveVirtualHubRoutes`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L155) — `POST` (action)
    - [`getInboundRoutes`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L168) — `POST` (action)
    - [`getOutboundRoutes`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L180) — `POST` (action)
    - [`hubVirtualNetworkConnectionsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L192) — `PUT` (action)
    - [`hubVirtualNetworkConnectionsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L213) — `DELETE` (action)
    - [`hubVirtualNetworkConnectionsGet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L232) — `GET` (action)
    - [`hubVirtualNetworkConnectionsList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L244) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L144) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L134) — `GET` (list)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L108) — `PATCH` (update)
    - [`virtualHubRouteTableV2sCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L270) — `PUT` (action)
    - [`virtualHubRouteTableV2sDelete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L291) — `DELETE` (action)
    - [`virtualHubRouteTableV2sGet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L258) — `GET` (action)
    - [`virtualHubRouteTableV2sList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L309) — `GET` (action)

### MAR-086FECDDDC1F5E9B

**Operation:** [`Microsoft.Network.VirtualHubs.hubVirtualNetworkConnectionsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L218)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp:218:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L218)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualHubs/{virtualHubName}/hubVirtualNetworkConnections/{connectionName}`  
**Diagnostic (warning, model-as-resource):** This DELETE operation looks like a resource operation. Use @armResourceDelete or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceDelete` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualHubs/{virtualHubName}/hubVirtualNetworkConnections/{connectionName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `DELETE`.
- The rule recommends `@armResourceDelete` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Network/virtualHubs`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualHubs/{virtualHubName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L99) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L120) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L93) — `GET` (read)
    - [`getEffectiveVirtualHubRoutes`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L155) — `POST` (action)
    - [`getInboundRoutes`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L168) — `POST` (action)
    - [`getOutboundRoutes`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L180) — `POST` (action)
    - [`hubVirtualNetworkConnectionsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L192) — `PUT` (action)
    - [`hubVirtualNetworkConnectionsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L213) — `DELETE` (action)
    - [`hubVirtualNetworkConnectionsGet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L232) — `GET` (action)
    - [`hubVirtualNetworkConnectionsList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L244) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L144) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L134) — `GET` (list)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L108) — `PATCH` (update)
    - [`virtualHubRouteTableV2sCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L270) — `PUT` (action)
    - [`virtualHubRouteTableV2sDelete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L291) — `DELETE` (action)
    - [`virtualHubRouteTableV2sGet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L258) — `GET` (action)
    - [`virtualHubRouteTableV2sList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L309) — `GET` (action)

### MAR-E7F998EAE93EE6EF

**Operation:** [`Microsoft.Network.VirtualHubs.hubVirtualNetworkConnectionsGet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L237)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp:237:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L237)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualHubs/{virtualHubName}/hubVirtualNetworkConnections/{connectionName}`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceRead or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceRead` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualHubs/{virtualHubName}/hubVirtualNetworkConnections/{connectionName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceRead` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Network/virtualHubs`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualHubs/{virtualHubName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L99) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L120) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L93) — `GET` (read)
    - [`getEffectiveVirtualHubRoutes`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L155) — `POST` (action)
    - [`getInboundRoutes`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L168) — `POST` (action)
    - [`getOutboundRoutes`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L180) — `POST` (action)
    - [`hubVirtualNetworkConnectionsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L192) — `PUT` (action)
    - [`hubVirtualNetworkConnectionsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L213) — `DELETE` (action)
    - [`hubVirtualNetworkConnectionsGet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L232) — `GET` (action)
    - [`hubVirtualNetworkConnectionsList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L244) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L144) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L134) — `GET` (list)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L108) — `PATCH` (update)
    - [`virtualHubRouteTableV2sCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L270) — `PUT` (action)
    - [`virtualHubRouteTableV2sDelete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L291) — `DELETE` (action)
    - [`virtualHubRouteTableV2sGet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L258) — `GET` (action)
    - [`virtualHubRouteTableV2sList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L309) — `GET` (action)

### MAR-386C9EE5D5EEAFAE

**Operation:** [`Microsoft.Network.VirtualHubs.virtualHubRouteTableV2sGet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L263)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp:263:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L263)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualHubs/{virtualHubName}/routeTables/{routeTableName}`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceRead or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceRead` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualHubs/{virtualHubName}/routeTables/{routeTableName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceRead` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Network/virtualHubs`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualHubs/{virtualHubName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L99) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L120) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L93) — `GET` (read)
    - [`getEffectiveVirtualHubRoutes`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L155) — `POST` (action)
    - [`getInboundRoutes`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L168) — `POST` (action)
    - [`getOutboundRoutes`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L180) — `POST` (action)
    - [`hubVirtualNetworkConnectionsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L192) — `PUT` (action)
    - [`hubVirtualNetworkConnectionsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L213) — `DELETE` (action)
    - [`hubVirtualNetworkConnectionsGet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L232) — `GET` (action)
    - [`hubVirtualNetworkConnectionsList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L244) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L144) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L134) — `GET` (list)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L108) — `PATCH` (update)
    - [`virtualHubRouteTableV2sCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L270) — `PUT` (action)
    - [`virtualHubRouteTableV2sDelete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L291) — `DELETE` (action)
    - [`virtualHubRouteTableV2sGet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L258) — `GET` (action)
    - [`virtualHubRouteTableV2sList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L309) — `GET` (action)

### MAR-80913F4B559FEE20

**Operation:** [`Microsoft.Network.VirtualHubs.virtualHubRouteTableV2sCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L277)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp:277:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L277)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualHubs/{virtualHubName}/routeTables/{routeTableName}`  
**Diagnostic (warning, model-as-resource):** This PUT operation looks like a resource operation. Use @armResourceCreateOrUpdate or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceCreateOrUpdate` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualHubs/{virtualHubName}/routeTables/{routeTableName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `PUT`.
- The rule recommends `@armResourceCreateOrUpdate` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Network/virtualHubs`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualHubs/{virtualHubName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L99) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L120) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L93) — `GET` (read)
    - [`getEffectiveVirtualHubRoutes`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L155) — `POST` (action)
    - [`getInboundRoutes`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L168) — `POST` (action)
    - [`getOutboundRoutes`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L180) — `POST` (action)
    - [`hubVirtualNetworkConnectionsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L192) — `PUT` (action)
    - [`hubVirtualNetworkConnectionsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L213) — `DELETE` (action)
    - [`hubVirtualNetworkConnectionsGet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L232) — `GET` (action)
    - [`hubVirtualNetworkConnectionsList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L244) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L144) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L134) — `GET` (list)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L108) — `PATCH` (update)
    - [`virtualHubRouteTableV2sCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L270) — `PUT` (action)
    - [`virtualHubRouteTableV2sDelete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L291) — `DELETE` (action)
    - [`virtualHubRouteTableV2sGet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L258) — `GET` (action)
    - [`virtualHubRouteTableV2sList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L309) — `GET` (action)

### MAR-20099F6C8621DF54

**Operation:** [`Microsoft.Network.VirtualHubs.virtualHubRouteTableV2sDelete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L295)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp:295:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L295)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualHubs/{virtualHubName}/routeTables/{routeTableName}`  
**Diagnostic (warning, model-as-resource):** This DELETE operation looks like a resource operation. Use @armResourceDelete or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceDelete` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualHubs/{virtualHubName}/routeTables/{routeTableName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `DELETE`.
- The rule recommends `@armResourceDelete` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Network/virtualHubs`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualHubs/{virtualHubName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L99) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L120) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L93) — `GET` (read)
    - [`getEffectiveVirtualHubRoutes`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L155) — `POST` (action)
    - [`getInboundRoutes`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L168) — `POST` (action)
    - [`getOutboundRoutes`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L180) — `POST` (action)
    - [`hubVirtualNetworkConnectionsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L192) — `PUT` (action)
    - [`hubVirtualNetworkConnectionsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L213) — `DELETE` (action)
    - [`hubVirtualNetworkConnectionsGet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L232) — `GET` (action)
    - [`hubVirtualNetworkConnectionsList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L244) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L144) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L134) — `GET` (list)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L108) — `PATCH` (update)
    - [`virtualHubRouteTableV2sCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L270) — `PUT` (action)
    - [`virtualHubRouteTableV2sDelete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L291) — `DELETE` (action)
    - [`virtualHubRouteTableV2sGet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L258) — `GET` (action)
    - [`virtualHubRouteTableV2sList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L309) — `GET` (action)

### MAR-4A6D90B673F2E740

**Operation:** [`Microsoft.Network.VirtualNetworkGateways.listConnections`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L109)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp:109:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L109)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworkGateways/{virtualNetworkGatewayName}/connections`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworkGateways/{virtualNetworkGatewayName}/connections`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Network/virtualNetworkGateways`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L15)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworkGateways/{virtualNetworkGatewayName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L59) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L82) — `DELETE` (delete)
    - [`disconnectVirtualNetworkGatewayVpnConnections`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L497) — `POST` (action)
    - [`generatevpnclientpackage`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L151) — `POST` (action)
    - [`generateVpnProfile`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L166) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L53) — `GET` (read)
    - [`getAdvertisedRoutes`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L254) — `POST` (action)
    - [`getBgpPeerStatus`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L198) — `POST` (action)
    - [`getEffectiveRoutes`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L273) — `POST` (action)
    - [`getFailoverAllTestDetails`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L382) — `POST` (action)
    - [`getFailoverSingleTestDetails`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L414) — `POST` (action)
    - [`getLearnedRoutes`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L243) — `POST` (action)
    - [`getResiliencyInformation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L285) — `POST` (action)
    - [`getRoutesInformation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L304) — `POST` (action)
    - [`getVpnclientConnectionHealth`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L485) — `POST` (action)
    - [`getVpnclientIpsecParameters`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L335) — `POST` (action)
    - [`getVpnProfilePackageUrl`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L182) — `POST` (action)
    - [`invokeAbortMigration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L548) — `POST` (action)
    - [`invokeCommitMigration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L536) — `POST` (action)
    - [`invokeExecuteMigration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L524) — `POST` (action)
    - [`invokePrepareMigration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L512) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L96) — `GET` (list)
    - [`listConnections`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L102) — `GET` (action)
    - [`listRadiusSecrets`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L231) — `POST` (action)
    - [`reset`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L116) — `POST` (action)
    - [`resetVpnClientSharedKey`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L135) — `POST` (action)
    - [`setVpnclientIpsecParameters`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L323) — `POST` (action)
    - [`startExpressRouteSiteFailoverSimulation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L445) — `POST` (action)
    - [`startPacketCapture`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L351) — `POST` (action)
    - [`stopExpressRouteSiteFailoverSimulation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L469) — `POST` (action)
    - [`stopPacketCapture`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L367) — `POST` (action)
    - [`supportedVpnDevices`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L217) — `POST` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L68) — `PATCH` (update)

### MAR-9C57DEC3818BADAF

**Operation:** [`Microsoft.Network.VmssNetworkInterfacesOperationGroup.listVirtualMachineScaleSetNetworkInterfaces`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VmssNetworkInterface.tsp#L67)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/VmssNetworkInterface.tsp:67:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VmssNetworkInterface.tsp#L67)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{virtualMachineScaleSetName}/networkInterfaces`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{virtualMachineScaleSetName}/networkInterfaces`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-4B858DC8668D8106

**Operation:** [`Microsoft.Network.VmssNetworkInterfaces.getVirtualMachineScaleSetNetworkInterface`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VmssNetworkInterface.tsp#L96)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/VmssNetworkInterface.tsp:96:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VmssNetworkInterface.tsp#L96)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{virtualMachineScaleSetName}/virtualMachines/{virtualmachineIndex}/networkInterfaces/{networkInterfaceName}`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceRead or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceRead` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{virtualMachineScaleSetName}/virtualMachines/{virtualmachineIndex}/networkInterfaces/{networkInterfaceName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceRead` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-620C4D09F1DE00D2

**Operation:** [`Microsoft.Network.VmssNetworkInterfaces.listVirtualMachineScaleSetVMNetworkInterfaces`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VmssNetworkInterface.tsp#L136)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/VmssNetworkInterface.tsp:136:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VmssNetworkInterface.tsp#L136)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{virtualMachineScaleSetName}/virtualMachines/{virtualmachineIndex}/networkInterfaces`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{virtualMachineScaleSetName}/virtualMachines/{virtualmachineIndex}/networkInterfaces`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-B1D6F7ACF3ACB3B7

**Operation:** [`Microsoft.Network.VmssNetworkInterfaceIPConfigurations.getVirtualMachineScaleSetIpConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VmssNetworkInterfaceIpConfiguration.tsp#L45)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/VmssNetworkInterfaceIpConfiguration.tsp:45:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VmssNetworkInterfaceIpConfiguration.tsp#L45)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{virtualMachineScaleSetName}/virtualMachines/{virtualmachineIndex}/networkInterfaces/{networkInterfaceName}/ipConfigurations/{ipConfigurationName}`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceRead or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceRead` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{virtualMachineScaleSetName}/virtualMachines/{virtualmachineIndex}/networkInterfaces/{networkInterfaceName}/ipConfigurations/{ipConfigurationName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceRead` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-AD93F520C301E46D

**Operation:** [`Microsoft.Network.VmssNetworkInterfaceIPConfigurations.listVirtualMachineScaleSetIpConfigurations`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VmssNetworkInterfaceIpConfiguration.tsp#L91)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/VmssNetworkInterfaceIpConfiguration.tsp:91:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VmssNetworkInterfaceIpConfiguration.tsp#L91)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/microsoft.Compute/virtualMachineScaleSets/{virtualMachineScaleSetName}/virtualMachines/{virtualmachineIndex}/networkInterfaces/{networkInterfaceName}/ipConfigurations`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/microsoft.Compute/virtualMachineScaleSets/{virtualMachineScaleSetName}/virtualMachines/{virtualmachineIndex}/networkInterfaces/{networkInterfaceName}/ipConfigurations`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-A9B760B796F39E40

**Operation:** [`Microsoft.Network.VmssPublicIPAddressesOperationGroup.listVirtualMachineScaleSetPublicIPAddresses`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VmssPublicIPAddress.tsp#L55)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/VmssPublicIPAddress.tsp:55:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VmssPublicIPAddress.tsp#L55)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{virtualMachineScaleSetName}/publicipaddresses`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{virtualMachineScaleSetName}/publicipaddresses`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-4F9607C55D335EBD

**Operation:** [`Microsoft.Network.VmssPublicIPAddresses.getVirtualMachineScaleSetPublicIPAddress`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VmssPublicIPAddress.tsp#L85)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/VmssPublicIPAddress.tsp:85:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VmssPublicIPAddress.tsp#L85)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{virtualMachineScaleSetName}/virtualMachines/{virtualmachineIndex}/networkInterfaces/{networkInterfaceName}/ipconfigurations/{ipConfigurationName}/publicipaddresses/{publicIpAddressName}`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceRead or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceRead` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{virtualMachineScaleSetName}/virtualMachines/{virtualmachineIndex}/networkInterfaces/{networkInterfaceName}/ipconfigurations/{ipConfigurationName}/publicipaddresses/{publicIpAddressName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceRead` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-12BBDD73471EE88F

**Operation:** [`Microsoft.Network.VmssPublicIPAddresses.listVirtualMachineScaleSetVMPublicIPAddresses`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VmssPublicIPAddress.tsp#L137)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/VmssPublicIPAddress.tsp:137:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VmssPublicIPAddress.tsp#L137)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{virtualMachineScaleSetName}/virtualMachines/{virtualmachineIndex}/networkInterfaces/{networkInterfaceName}/ipconfigurations/{ipConfigurationName}/publicipaddresses`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{virtualMachineScaleSetName}/virtualMachines/{virtualmachineIndex}/networkInterfaces/{networkInterfaceName}/ipconfigurations/{ipConfigurationName}/publicipaddresses`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-97F82F89D13ABAC1

**Operation:** [`Microsoft.Network.VpnGateways.vpnConnectionsGet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L211)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp:211:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L211)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/vpnGateways/{gatewayName}/vpnConnections/{connectionName}`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceRead or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceRead` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/vpnGateways/{gatewayName}/vpnConnections/{connectionName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceRead` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Network/vpnGateways`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/vpnGateways/{gatewayName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L90) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L114) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L84) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L138) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L128) — `GET` (list)
    - [`listByVpnGateway`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L292) — `GET` (action)
    - [`reset`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L149) — `POST` (action)
    - [`startPacketCapture`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L170) — `POST` (action)
    - [`stopPacketCapture`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L188) — `POST` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L99) — `PATCH` (update)
    - [`vpnConnectionsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L218) — `PUT` (action)
    - [`vpnConnectionsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L239) — `DELETE` (action)
    - [`vpnConnectionsGet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L206) — `GET` (action)
    - [`vpnConnectionsStartPacketCapture`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L258) — `POST` (action)
    - [`vpnConnectionsStopPacketCapture`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L275) — `POST` (action)

### MAR-5668390F8D1703A5

**Operation:** [`Microsoft.Network.VpnGateways.vpnConnectionsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L225)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp:225:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L225)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/vpnGateways/{gatewayName}/vpnConnections/{connectionName}`  
**Diagnostic (warning, model-as-resource):** This PUT operation looks like a resource operation. Use @armResourceCreateOrUpdate or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceCreateOrUpdate` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/vpnGateways/{gatewayName}/vpnConnections/{connectionName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `PUT`.
- The rule recommends `@armResourceCreateOrUpdate` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Network/vpnGateways`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/vpnGateways/{gatewayName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L90) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L114) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L84) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L138) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L128) — `GET` (list)
    - [`listByVpnGateway`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L292) — `GET` (action)
    - [`reset`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L149) — `POST` (action)
    - [`startPacketCapture`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L170) — `POST` (action)
    - [`stopPacketCapture`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L188) — `POST` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L99) — `PATCH` (update)
    - [`vpnConnectionsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L218) — `PUT` (action)
    - [`vpnConnectionsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L239) — `DELETE` (action)
    - [`vpnConnectionsGet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L206) — `GET` (action)
    - [`vpnConnectionsStartPacketCapture`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L258) — `POST` (action)
    - [`vpnConnectionsStopPacketCapture`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L275) — `POST` (action)

### MAR-6C2004AA7220FE57

**Operation:** [`Microsoft.Network.VpnGateways.vpnConnectionsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L244)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp:244:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L244)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/vpnGateways/{gatewayName}/vpnConnections/{connectionName}`  
**Diagnostic (warning, model-as-resource):** This DELETE operation looks like a resource operation. Use @armResourceDelete or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceDelete` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/vpnGateways/{gatewayName}/vpnConnections/{connectionName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `DELETE`.
- The rule recommends `@armResourceDelete` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Network/vpnGateways`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/vpnGateways/{gatewayName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L90) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L114) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L84) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L138) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L128) — `GET` (list)
    - [`listByVpnGateway`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L292) — `GET` (action)
    - [`reset`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L149) — `POST` (action)
    - [`startPacketCapture`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L170) — `POST` (action)
    - [`stopPacketCapture`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L188) — `POST` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L99) — `PATCH` (update)
    - [`vpnConnectionsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L218) — `PUT` (action)
    - [`vpnConnectionsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L239) — `DELETE` (action)
    - [`vpnConnectionsGet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L206) — `GET` (action)
    - [`vpnConnectionsStartPacketCapture`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L258) — `POST` (action)
    - [`vpnConnectionsStopPacketCapture`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L275) — `POST` (action)
