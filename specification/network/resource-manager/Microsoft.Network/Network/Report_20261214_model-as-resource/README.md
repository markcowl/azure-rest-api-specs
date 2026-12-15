# model-as-resource details

- Spec: `specification/network/resource-manager/Microsoft.Network/Network`
- Source commit: `27731940fbefb9f976cc56b92e67d51983c471d6`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/model-as-resource`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261214_model-as-resource/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### MAR-0BB2F89E925E08BF

**Operation:** [`Microsoft.Network.ApplicationGateways.applicationGatewayPrivateLinkResourcesList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ApplicationGateway.tsp#L190)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/ApplicationGateway.tsp:190:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ApplicationGateway.tsp#L190)  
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

- [`Microsoft.Network/applicationGateways`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ApplicationGateway.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/applicationGateways/{applicationGatewayName}`
  - Operations:
    - [`applicationGatewayPrivateLinkResourcesList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ApplicationGateway.tsp#L182) — `GET` (action)
    - [`backendHealth`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ApplicationGateway.tsp#L140) — `POST` (action)
    - [`backendHealthOnDemand`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ApplicationGateway.tsp#L161) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ApplicationGateway.tsp#L53) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ApplicationGateway.tsp#L75) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ApplicationGateway.tsp#L46) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ApplicationGateway.tsp#L90) — `GET` (list)
    - [`listAll`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ApplicationGateway.tsp#L97) — `GET` (list)
    - [`start`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ApplicationGateway.tsp#L108) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ApplicationGateway.tsp#L124) — `POST` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ApplicationGateway.tsp#L63) — `PATCH` (update)

### MAR-A234A4A15E53EB57

**Operation:** [`Microsoft.Network.ExpressRouteGateways.listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L141)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp:141:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L141)  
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

### MAR-E7AC0AF6A8E590DF

**Operation:** [`Microsoft.Network.ExpressRouteGateways.listBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L155)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp:155:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L155)  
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

### MAR-2FAE720994757D7A

**Operation:** [`Microsoft.Network.ExpressRouteGateways.expressRouteConnectionsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L171)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp:171:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L171)  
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

- [`Microsoft.Network/expressRouteGateways`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L16)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteGateways/{expressRouteGatewayName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L92) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L118) — `DELETE` (delete)
    - [`expressRouteConnectionsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L162) — `PUT` (action)
    - [`expressRouteConnectionsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L199) — `DELETE` (action)
    - [`expressRouteConnectionsGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L185) — `GET` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L84) — `GET` (read)
    - [`getFailoverAllTestsDetails`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L234) — `POST` (action)
    - [`getFailoverSingleTestDetails`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L268) — `POST` (action)
    - [`getResiliencyInformation`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L372) — `POST` (action)
    - [`getRoutesInformation`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L348) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L220) — `GET` (action)
    - [`startSiteFailoverTest`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L301) — `POST` (action)
    - [`stopSiteFailoverTest`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L327) — `POST` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L102) — `PATCH` (update)

### MAR-43434ACAD328A920

**Operation:** [`Microsoft.Network.ExpressRouteGateways.expressRouteConnectionsGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L192)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp:192:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L192)  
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

- [`Microsoft.Network/expressRouteGateways`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L16)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteGateways/{expressRouteGatewayName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L92) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L118) — `DELETE` (delete)
    - [`expressRouteConnectionsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L162) — `PUT` (action)
    - [`expressRouteConnectionsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L199) — `DELETE` (action)
    - [`expressRouteConnectionsGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L185) — `GET` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L84) — `GET` (read)
    - [`getFailoverAllTestsDetails`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L234) — `POST` (action)
    - [`getFailoverSingleTestDetails`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L268) — `POST` (action)
    - [`getResiliencyInformation`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L372) — `POST` (action)
    - [`getRoutesInformation`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L348) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L220) — `GET` (action)
    - [`startSiteFailoverTest`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L301) — `POST` (action)
    - [`stopSiteFailoverTest`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L327) — `POST` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L102) — `PATCH` (update)

### MAR-8C0929BCDC9A1CD6

**Operation:** [`Microsoft.Network.ExpressRouteGateways.expressRouteConnectionsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L206)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp:206:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L206)  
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

- [`Microsoft.Network/expressRouteGateways`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L16)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteGateways/{expressRouteGatewayName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L92) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L118) — `DELETE` (delete)
    - [`expressRouteConnectionsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L162) — `PUT` (action)
    - [`expressRouteConnectionsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L199) — `DELETE` (action)
    - [`expressRouteConnectionsGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L185) — `GET` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L84) — `GET` (read)
    - [`getFailoverAllTestsDetails`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L234) — `POST` (action)
    - [`getFailoverSingleTestDetails`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L268) — `POST` (action)
    - [`getResiliencyInformation`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L372) — `POST` (action)
    - [`getRoutesInformation`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L348) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L220) — `GET` (action)
    - [`startSiteFailoverTest`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L301) — `POST` (action)
    - [`stopSiteFailoverTest`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L327) — `POST` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L102) — `PATCH` (update)

### MAR-6B0F31F78B394DB6

**Operation:** [`Microsoft.Network.ExpressRouteGateways.list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L227)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp:227:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L227)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteGateways/{expressRouteGatewayName}/expressRouteConnections`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteGateways/{expressRouteGatewayName}/expressRouteConnections`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Network/expressRouteGateways`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L16)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteGateways/{expressRouteGatewayName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L92) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L118) — `DELETE` (delete)
    - [`expressRouteConnectionsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L162) — `PUT` (action)
    - [`expressRouteConnectionsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L199) — `DELETE` (action)
    - [`expressRouteConnectionsGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L185) — `GET` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L84) — `GET` (read)
    - [`getFailoverAllTestsDetails`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L234) — `POST` (action)
    - [`getFailoverSingleTestDetails`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L268) — `POST` (action)
    - [`getResiliencyInformation`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L372) — `POST` (action)
    - [`getRoutesInformation`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L348) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L220) — `GET` (action)
    - [`startSiteFailoverTest`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L301) — `POST` (action)
    - [`stopSiteFailoverTest`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L327) — `POST` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteGateway.tsp#L102) — `PATCH` (update)

### MAR-F4A9C0CFCCFE145F

**Operation:** [`Microsoft.Network.ExpressRouteLags.linksGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L220)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp:220:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L220)  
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

- [`Microsoft.Network/expressRouteLags`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L15)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteLags/{expressRouteLagName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L135) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L159) — `DELETE` (delete)
    - [`generateLoa`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L199) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L127) — `GET` (read)
    - [`linksGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L213) — `GET` (action)
    - [`linksList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L227) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L186) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L174) — `GET` (list)
    - [`membersGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L243) — `GET` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L146) — `PATCH` (update)

### MAR-A7C0C1508EB49073

**Operation:** [`Microsoft.Network.ExpressRouteLags.linksList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L236)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp:236:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L236)  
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

- [`Microsoft.Network/expressRouteLags`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L15)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteLags/{expressRouteLagName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L135) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L159) — `DELETE` (delete)
    - [`generateLoa`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L199) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L127) — `GET` (read)
    - [`linksGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L213) — `GET` (action)
    - [`linksList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L227) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L186) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L174) — `GET` (list)
    - [`membersGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L243) — `GET` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L146) — `PATCH` (update)

### MAR-F0B275224CACBFC3

**Operation:** [`Microsoft.Network.ExpressRouteLags.membersGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L250)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp:250:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L250)  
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

- [`Microsoft.Network/expressRouteLags`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L15)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteLags/{expressRouteLagName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L135) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L159) — `DELETE` (delete)
    - [`generateLoa`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L199) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L127) — `GET` (read)
    - [`linksGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L213) — `GET` (action)
    - [`linksList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L227) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L186) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L174) — `GET` (list)
    - [`membersGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L243) — `GET` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L146) — `PATCH` (update)

### MAR-6D8EE8D5B7780544

**Operation:** [`Microsoft.Network.ExpressRouteLags.membersList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L265)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp:265:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L265)  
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

### MAR-FC38BC1151366BE0

**Operation:** [`Microsoft.Network.ExpressRoutePorts.expressRouteLinksList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRoutePort.tsp#L180)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/ExpressRoutePort.tsp:180:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRoutePort.tsp#L180)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/ExpressRoutePorts/{expressRoutePortName}/links`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/ExpressRoutePorts/{expressRoutePortName}/links`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Network/ExpressRoutePorts`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRoutePort.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/ExpressRoutePorts/{expressRoutePortName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRoutePort.tsp#L74) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRoutePort.tsp#L98) — `DELETE` (delete)
    - [`expressRouteLinksGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRoutePort.tsp#L157) — `GET` (action)
    - [`expressRouteLinksList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRoutePort.tsp#L171) — `GET` (action)
    - [`generateLOA`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRoutePort.tsp#L142) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRoutePort.tsp#L66) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRoutePort.tsp#L129) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRoutePort.tsp#L117) — `GET` (list)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/ExpressRoutePort.tsp#L85) — `PATCH` (update)

### MAR-74954DFAF664349A

**Operation:** [`Microsoft.Network.LoadBalancers.loadBalancerNetworkInterfacesList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/LoadBalancer.tsp#L137)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/LoadBalancer.tsp:137:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/LoadBalancer.tsp#L137)  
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

- [`Microsoft.Network/loadBalancers`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/LoadBalancer.models.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/loadBalancers/{loadBalancerName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/LoadBalancer.tsp#L68) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/LoadBalancer.tsp#L88) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/LoadBalancer.tsp#L43) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/LoadBalancer.tsp#L102) — `GET` (list)
    - [`listAll`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/LoadBalancer.tsp#L108) — `GET` (list)
    - [`loadBalancerNetworkInterfacesList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/LoadBalancer.tsp#L130) — `GET` (action)
    - [`migrateToIpBased`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/LoadBalancer.tsp#L118) — `POST` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/LoadBalancer.tsp#L77) — `PATCH` (update)

### MAR-1D9617FBA371B213

**Operation:** [`Microsoft.Network.NetworkInterfaceOperationGroup.networkInterfaceLoadBalancersList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkInterface.tsp#L209)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/NetworkInterface.tsp:209:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkInterface.tsp#L209)  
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

- [`Microsoft.Network/networkInterfaces`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkInterface.models.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkInterfaces/{networkInterfaceName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkInterface.tsp#L115) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkInterface.tsp#L137) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkInterface.tsp#L97) — `GET` (read)
    - [`getEffectiveRouteTable`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkInterface.tsp#L173) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkInterface.tsp#L152) — `GET` (list)
    - [`listAll`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkInterface.tsp#L162) — `GET` (list)
    - [`listCloudServiceNetworkInterfaces`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/routes.tsp#L255) — `GET` (list)
    - [`listEffectiveNetworkSecurityGroups`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkInterface.tsp#L187) — `POST` (action)
    - [`networkInterfaceLoadBalancersList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkInterface.tsp#L201) — `GET` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkInterface.tsp#L125) — `PATCH` (update)

### MAR-17662BA9A0721A6E

**Operation:** [`Microsoft.Network.NetworkVirtualApplianceConnections.networkVirtualApplianceConnectionsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L73)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp:73:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L73)  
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

- [`Microsoft.Network/networkVirtualAppliances`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L15)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkVirtualAppliances/{networkVirtualApplianceName}`
  - Operations:
    - [`abortMigration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L294) — `POST` (action)
    - [`commitMigration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L278) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L155) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L178) — `DELETE` (delete)
    - [`executeMigration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L262) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L138) — `GET` (read)
    - [`getBootDiagnosticLogs`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L235) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L201) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L192) — `GET` (list)
    - [`networkVirtualApplianceConnectionsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L67) — `PUT` (action)
    - [`networkVirtualApplianceConnectionsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L100) — `DELETE` (action)
    - [`networkVirtualApplianceConnectionsGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L87) — `GET` (action)
    - [`networkVirtualApplianceConnectionsList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L119) — `GET` (action)
    - [`prepareMigration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L246) — `POST` (action)
    - [`reimage`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L223) — `POST` (action)
    - [`restart`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L211) — `POST` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L167) — `PATCH` (update)

### MAR-5B7ADAA1445E163A

**Operation:** [`Microsoft.Network.NetworkVirtualApplianceConnections.networkVirtualApplianceConnectionsGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L93)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp:93:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L93)  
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

- [`Microsoft.Network/networkVirtualAppliances`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L15)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkVirtualAppliances/{networkVirtualApplianceName}`
  - Operations:
    - [`abortMigration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L294) — `POST` (action)
    - [`commitMigration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L278) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L155) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L178) — `DELETE` (delete)
    - [`executeMigration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L262) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L138) — `GET` (read)
    - [`getBootDiagnosticLogs`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L235) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L201) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L192) — `GET` (list)
    - [`networkVirtualApplianceConnectionsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L67) — `PUT` (action)
    - [`networkVirtualApplianceConnectionsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L100) — `DELETE` (action)
    - [`networkVirtualApplianceConnectionsGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L87) — `GET` (action)
    - [`networkVirtualApplianceConnectionsList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L119) — `GET` (action)
    - [`prepareMigration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L246) — `POST` (action)
    - [`reimage`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L223) — `POST` (action)
    - [`restart`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L211) — `POST` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L167) — `PATCH` (update)

### MAR-C187B78ECC2697DD

**Operation:** [`Microsoft.Network.NetworkVirtualApplianceConnections.networkVirtualApplianceConnectionsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L106)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp:106:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L106)  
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

- [`Microsoft.Network/networkVirtualAppliances`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L15)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkVirtualAppliances/{networkVirtualApplianceName}`
  - Operations:
    - [`abortMigration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L294) — `POST` (action)
    - [`commitMigration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L278) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L155) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L178) — `DELETE` (delete)
    - [`executeMigration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L262) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L138) — `GET` (read)
    - [`getBootDiagnosticLogs`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L235) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L201) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L192) — `GET` (list)
    - [`networkVirtualApplianceConnectionsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L67) — `PUT` (action)
    - [`networkVirtualApplianceConnectionsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L100) — `DELETE` (action)
    - [`networkVirtualApplianceConnectionsGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L87) — `GET` (action)
    - [`networkVirtualApplianceConnectionsList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L119) — `GET` (action)
    - [`prepareMigration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L246) — `POST` (action)
    - [`reimage`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L223) — `POST` (action)
    - [`restart`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L211) — `POST` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L167) — `PATCH` (update)

### MAR-B23B6A06E7B849AC

**Operation:** [`Microsoft.Network.NetworkVirtualApplianceConnections.networkVirtualApplianceConnectionsList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L127)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp:127:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L127)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkVirtualAppliances/{networkVirtualApplianceName}/networkVirtualApplianceConnections`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkVirtualAppliances/{networkVirtualApplianceName}/networkVirtualApplianceConnections`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Network/networkVirtualAppliances`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L15)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkVirtualAppliances/{networkVirtualApplianceName}`
  - Operations:
    - [`abortMigration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L294) — `POST` (action)
    - [`commitMigration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L278) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L155) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L178) — `DELETE` (delete)
    - [`executeMigration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L262) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L138) — `GET` (read)
    - [`getBootDiagnosticLogs`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L235) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L201) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L192) — `GET` (list)
    - [`networkVirtualApplianceConnectionsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L67) — `PUT` (action)
    - [`networkVirtualApplianceConnectionsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L100) — `DELETE` (action)
    - [`networkVirtualApplianceConnectionsGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L87) — `GET` (action)
    - [`networkVirtualApplianceConnectionsList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L119) — `GET` (action)
    - [`prepareMigration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L246) — `POST` (action)
    - [`reimage`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L223) — `POST` (action)
    - [`restart`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L211) — `POST` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkVirtualAppliance.tsp#L167) — `PATCH` (update)

### MAR-8C4D9DAFD2693B90

**Operation:** [`Microsoft.Network.NetworkWatchers.create`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L395)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp:395:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L395)  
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

- [`Microsoft.Network/networkWatchers`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.models.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}`
  - Operations:
    - [`checkConnectivity`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L302) — `POST` (action)
    - [`connectionAnalyzersCreate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L493) — `PUT` (action)
    - [`connectionAnalyzersDelete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L531) — `DELETE` (action)
    - [`connectionAnalyzersGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L516) — `GET` (action)
    - [`connectionAnalyzersQuery`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L582) — `POST` (action)
    - [`connectionAnalyzersUpdateTags`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L547) — `PATCH` (action)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L386) — `PUT` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L77) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L101) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L69) — `GET` (read)
    - [`getAzureReachabilityReport`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L323) — `POST` (action)
    - [`getFlowLogStatus`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L280) — `POST` (action)
    - [`getNetworkConfigurationDiagnostic`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L365) — `POST` (action)
    - [`getNextHop`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L173) — `POST` (action)
    - [`getStatus`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L456) — `POST` (action)
    - [`getTopology`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L137) — `POST` (action)
    - [`getTroubleshooting`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L216) — `POST` (action)
    - [`getTroubleshootingResult`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L237) — `POST` (action)
    - [`getVMSecurityRules`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L194) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L112) — `GET` (list)
    - [`listAll`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L124) — `GET` (list)
    - [`listAvailableProviders`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L344) — `POST` (action)
    - [`packetCapturesDelete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L421) — `DELETE` (action)
    - [`packetCapturesGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L407) — `GET` (action)
    - [`packetCapturesList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L478) — `GET` (action)
    - [`setFlowLogConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L258) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L436) — `POST` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L88) — `PATCH` (update)
    - [`verifyIPFlow`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L151) — `POST` (action)

### MAR-0B9393D4F36FC45C

**Operation:** [`Microsoft.Network.NetworkWatchers.packetCapturesGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L414)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp:414:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L414)  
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

- [`Microsoft.Network/networkWatchers`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.models.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}`
  - Operations:
    - [`checkConnectivity`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L302) — `POST` (action)
    - [`connectionAnalyzersCreate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L493) — `PUT` (action)
    - [`connectionAnalyzersDelete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L531) — `DELETE` (action)
    - [`connectionAnalyzersGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L516) — `GET` (action)
    - [`connectionAnalyzersQuery`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L582) — `POST` (action)
    - [`connectionAnalyzersUpdateTags`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L547) — `PATCH` (action)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L386) — `PUT` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L77) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L101) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L69) — `GET` (read)
    - [`getAzureReachabilityReport`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L323) — `POST` (action)
    - [`getFlowLogStatus`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L280) — `POST` (action)
    - [`getNetworkConfigurationDiagnostic`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L365) — `POST` (action)
    - [`getNextHop`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L173) — `POST` (action)
    - [`getStatus`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L456) — `POST` (action)
    - [`getTopology`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L137) — `POST` (action)
    - [`getTroubleshooting`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L216) — `POST` (action)
    - [`getTroubleshootingResult`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L237) — `POST` (action)
    - [`getVMSecurityRules`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L194) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L112) — `GET` (list)
    - [`listAll`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L124) — `GET` (list)
    - [`listAvailableProviders`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L344) — `POST` (action)
    - [`packetCapturesDelete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L421) — `DELETE` (action)
    - [`packetCapturesGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L407) — `GET` (action)
    - [`packetCapturesList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L478) — `GET` (action)
    - [`setFlowLogConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L258) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L436) — `POST` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L88) — `PATCH` (update)
    - [`verifyIPFlow`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L151) — `POST` (action)

### MAR-618AAAE3A106B7C8

**Operation:** [`Microsoft.Network.NetworkWatchers.packetCapturesDelete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L428)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp:428:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L428)  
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

- [`Microsoft.Network/networkWatchers`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.models.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}`
  - Operations:
    - [`checkConnectivity`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L302) — `POST` (action)
    - [`connectionAnalyzersCreate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L493) — `PUT` (action)
    - [`connectionAnalyzersDelete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L531) — `DELETE` (action)
    - [`connectionAnalyzersGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L516) — `GET` (action)
    - [`connectionAnalyzersQuery`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L582) — `POST` (action)
    - [`connectionAnalyzersUpdateTags`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L547) — `PATCH` (action)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L386) — `PUT` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L77) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L101) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L69) — `GET` (read)
    - [`getAzureReachabilityReport`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L323) — `POST` (action)
    - [`getFlowLogStatus`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L280) — `POST` (action)
    - [`getNetworkConfigurationDiagnostic`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L365) — `POST` (action)
    - [`getNextHop`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L173) — `POST` (action)
    - [`getStatus`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L456) — `POST` (action)
    - [`getTopology`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L137) — `POST` (action)
    - [`getTroubleshooting`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L216) — `POST` (action)
    - [`getTroubleshootingResult`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L237) — `POST` (action)
    - [`getVMSecurityRules`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L194) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L112) — `GET` (list)
    - [`listAll`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L124) — `GET` (list)
    - [`listAvailableProviders`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L344) — `POST` (action)
    - [`packetCapturesDelete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L421) — `DELETE` (action)
    - [`packetCapturesGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L407) — `GET` (action)
    - [`packetCapturesList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L478) — `GET` (action)
    - [`setFlowLogConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L258) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L436) — `POST` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L88) — `PATCH` (update)
    - [`verifyIPFlow`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L151) — `POST` (action)

### MAR-DAE6A0886BBD54D1

**Operation:** [`Microsoft.Network.NetworkWatchers.packetCapturesList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L486)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp:486:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L486)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}/packetCaptures`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}/packetCaptures`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Network/networkWatchers`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.models.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}`
  - Operations:
    - [`checkConnectivity`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L302) — `POST` (action)
    - [`connectionAnalyzersCreate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L493) — `PUT` (action)
    - [`connectionAnalyzersDelete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L531) — `DELETE` (action)
    - [`connectionAnalyzersGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L516) — `GET` (action)
    - [`connectionAnalyzersQuery`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L582) — `POST` (action)
    - [`connectionAnalyzersUpdateTags`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L547) — `PATCH` (action)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L386) — `PUT` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L77) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L101) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L69) — `GET` (read)
    - [`getAzureReachabilityReport`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L323) — `POST` (action)
    - [`getFlowLogStatus`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L280) — `POST` (action)
    - [`getNetworkConfigurationDiagnostic`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L365) — `POST` (action)
    - [`getNextHop`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L173) — `POST` (action)
    - [`getStatus`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L456) — `POST` (action)
    - [`getTopology`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L137) — `POST` (action)
    - [`getTroubleshooting`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L216) — `POST` (action)
    - [`getTroubleshootingResult`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L237) — `POST` (action)
    - [`getVMSecurityRules`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L194) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L112) — `GET` (list)
    - [`listAll`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L124) — `GET` (list)
    - [`listAvailableProviders`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L344) — `POST` (action)
    - [`packetCapturesDelete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L421) — `DELETE` (action)
    - [`packetCapturesGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L407) — `GET` (action)
    - [`packetCapturesList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L478) — `GET` (action)
    - [`setFlowLogConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L258) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L436) — `POST` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L88) — `PATCH` (update)
    - [`verifyIPFlow`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L151) — `POST` (action)

### MAR-13D586B79F4A8DE3

**Operation:** [`Microsoft.Network.NetworkWatchers.connectionAnalyzersCreate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L502)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp:502:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L502)  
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

- [`Microsoft.Network/networkWatchers`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.models.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}`
  - Operations:
    - [`checkConnectivity`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L302) — `POST` (action)
    - [`connectionAnalyzersCreate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L493) — `PUT` (action)
    - [`connectionAnalyzersDelete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L531) — `DELETE` (action)
    - [`connectionAnalyzersGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L516) — `GET` (action)
    - [`connectionAnalyzersQuery`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L582) — `POST` (action)
    - [`connectionAnalyzersUpdateTags`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L547) — `PATCH` (action)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L386) — `PUT` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L77) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L101) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L69) — `GET` (read)
    - [`getAzureReachabilityReport`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L323) — `POST` (action)
    - [`getFlowLogStatus`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L280) — `POST` (action)
    - [`getNetworkConfigurationDiagnostic`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L365) — `POST` (action)
    - [`getNextHop`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L173) — `POST` (action)
    - [`getStatus`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L456) — `POST` (action)
    - [`getTopology`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L137) — `POST` (action)
    - [`getTroubleshooting`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L216) — `POST` (action)
    - [`getTroubleshootingResult`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L237) — `POST` (action)
    - [`getVMSecurityRules`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L194) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L112) — `GET` (list)
    - [`listAll`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L124) — `GET` (list)
    - [`listAvailableProviders`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L344) — `POST` (action)
    - [`packetCapturesDelete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L421) — `DELETE` (action)
    - [`packetCapturesGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L407) — `GET` (action)
    - [`packetCapturesList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L478) — `GET` (action)
    - [`setFlowLogConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L258) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L436) — `POST` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L88) — `PATCH` (update)
    - [`verifyIPFlow`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L151) — `POST` (action)

### MAR-2A685917626928B3

**Operation:** [`Microsoft.Network.NetworkWatchers.connectionAnalyzersGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L524)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp:524:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L524)  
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

- [`Microsoft.Network/networkWatchers`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.models.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}`
  - Operations:
    - [`checkConnectivity`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L302) — `POST` (action)
    - [`connectionAnalyzersCreate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L493) — `PUT` (action)
    - [`connectionAnalyzersDelete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L531) — `DELETE` (action)
    - [`connectionAnalyzersGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L516) — `GET` (action)
    - [`connectionAnalyzersQuery`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L582) — `POST` (action)
    - [`connectionAnalyzersUpdateTags`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L547) — `PATCH` (action)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L386) — `PUT` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L77) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L101) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L69) — `GET` (read)
    - [`getAzureReachabilityReport`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L323) — `POST` (action)
    - [`getFlowLogStatus`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L280) — `POST` (action)
    - [`getNetworkConfigurationDiagnostic`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L365) — `POST` (action)
    - [`getNextHop`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L173) — `POST` (action)
    - [`getStatus`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L456) — `POST` (action)
    - [`getTopology`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L137) — `POST` (action)
    - [`getTroubleshooting`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L216) — `POST` (action)
    - [`getTroubleshootingResult`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L237) — `POST` (action)
    - [`getVMSecurityRules`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L194) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L112) — `GET` (list)
    - [`listAll`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L124) — `GET` (list)
    - [`listAvailableProviders`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L344) — `POST` (action)
    - [`packetCapturesDelete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L421) — `DELETE` (action)
    - [`packetCapturesGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L407) — `GET` (action)
    - [`packetCapturesList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L478) — `GET` (action)
    - [`setFlowLogConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L258) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L436) — `POST` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L88) — `PATCH` (update)
    - [`verifyIPFlow`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L151) — `POST` (action)

### MAR-C91189C74A04291B

**Operation:** [`Microsoft.Network.NetworkWatchers.connectionAnalyzersDelete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L539)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp:539:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L539)  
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

- [`Microsoft.Network/networkWatchers`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.models.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}`
  - Operations:
    - [`checkConnectivity`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L302) — `POST` (action)
    - [`connectionAnalyzersCreate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L493) — `PUT` (action)
    - [`connectionAnalyzersDelete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L531) — `DELETE` (action)
    - [`connectionAnalyzersGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L516) — `GET` (action)
    - [`connectionAnalyzersQuery`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L582) — `POST` (action)
    - [`connectionAnalyzersUpdateTags`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L547) — `PATCH` (action)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L386) — `PUT` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L77) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L101) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L69) — `GET` (read)
    - [`getAzureReachabilityReport`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L323) — `POST` (action)
    - [`getFlowLogStatus`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L280) — `POST` (action)
    - [`getNetworkConfigurationDiagnostic`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L365) — `POST` (action)
    - [`getNextHop`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L173) — `POST` (action)
    - [`getStatus`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L456) — `POST` (action)
    - [`getTopology`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L137) — `POST` (action)
    - [`getTroubleshooting`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L216) — `POST` (action)
    - [`getTroubleshootingResult`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L237) — `POST` (action)
    - [`getVMSecurityRules`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L194) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L112) — `GET` (list)
    - [`listAll`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L124) — `GET` (list)
    - [`listAvailableProviders`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L344) — `POST` (action)
    - [`packetCapturesDelete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L421) — `DELETE` (action)
    - [`packetCapturesGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L407) — `GET` (action)
    - [`packetCapturesList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L478) — `GET` (action)
    - [`setFlowLogConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L258) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L436) — `POST` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L88) — `PATCH` (update)
    - [`verifyIPFlow`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L151) — `POST` (action)

### MAR-A2AD9876A6873418

**Operation:** [`Microsoft.Network.NetworkWatchers.connectionAnalyzersUpdateTags`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L555)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp:555:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L555)  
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

- [`Microsoft.Network/networkWatchers`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.models.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}`
  - Operations:
    - [`checkConnectivity`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L302) — `POST` (action)
    - [`connectionAnalyzersCreate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L493) — `PUT` (action)
    - [`connectionAnalyzersDelete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L531) — `DELETE` (action)
    - [`connectionAnalyzersGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L516) — `GET` (action)
    - [`connectionAnalyzersQuery`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L582) — `POST` (action)
    - [`connectionAnalyzersUpdateTags`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L547) — `PATCH` (action)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L386) — `PUT` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L77) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L101) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L69) — `GET` (read)
    - [`getAzureReachabilityReport`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L323) — `POST` (action)
    - [`getFlowLogStatus`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L280) — `POST` (action)
    - [`getNetworkConfigurationDiagnostic`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L365) — `POST` (action)
    - [`getNextHop`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L173) — `POST` (action)
    - [`getStatus`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L456) — `POST` (action)
    - [`getTopology`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L137) — `POST` (action)
    - [`getTroubleshooting`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L216) — `POST` (action)
    - [`getTroubleshootingResult`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L237) — `POST` (action)
    - [`getVMSecurityRules`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L194) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L112) — `GET` (list)
    - [`listAll`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L124) — `GET` (list)
    - [`listAvailableProviders`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L344) — `POST` (action)
    - [`packetCapturesDelete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L421) — `DELETE` (action)
    - [`packetCapturesGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L407) — `GET` (action)
    - [`packetCapturesList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L478) — `GET` (action)
    - [`setFlowLogConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L258) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L436) — `POST` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L88) — `PATCH` (update)
    - [`verifyIPFlow`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L151) — `POST` (action)

### MAR-0C761570D9BD972C

**Operation:** [`Microsoft.Network.NetworkWatchers.connectionAnalyzersList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L571)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp:571:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L571)  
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

### MAR-BA744DCD796EEA8A

**Operation:** [`Microsoft.Network.PrivateEndpoints.privateDnsZoneGroupsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L115)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp:115:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L115)  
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

- [`Microsoft.Network/privateEndpoints`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.models.tsp#L12)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/privateEndpoints/{privateEndpointName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L61) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L72) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L42) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L88) — `GET` (list)
    - [`listBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L96) — `GET` (list)
    - [`privateDnsZoneGroupsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L143) — `PUT` (action)
    - [`privateDnsZoneGroupsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L108) — `DELETE` (action)
    - [`privateDnsZoneGroupsGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L129) — `GET` (action)
    - [`privateDnsZoneGroupsList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L166) — `GET` (action)

### MAR-1631FBAD5D4EB142

**Operation:** [`Microsoft.Network.PrivateEndpoints.privateDnsZoneGroupsGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L136)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp:136:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L136)  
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

- [`Microsoft.Network/privateEndpoints`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.models.tsp#L12)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/privateEndpoints/{privateEndpointName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L61) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L72) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L42) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L88) — `GET` (list)
    - [`listBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L96) — `GET` (list)
    - [`privateDnsZoneGroupsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L143) — `PUT` (action)
    - [`privateDnsZoneGroupsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L108) — `DELETE` (action)
    - [`privateDnsZoneGroupsGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L129) — `GET` (action)
    - [`privateDnsZoneGroupsList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L166) — `GET` (action)

### MAR-4CE3DB1367B60390

**Operation:** [`Microsoft.Network.PrivateEndpoints.privateDnsZoneGroupsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L152)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp:152:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L152)  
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

- [`Microsoft.Network/privateEndpoints`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.models.tsp#L12)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/privateEndpoints/{privateEndpointName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L61) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L72) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L42) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L88) — `GET` (list)
    - [`listBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L96) — `GET` (list)
    - [`privateDnsZoneGroupsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L143) — `PUT` (action)
    - [`privateDnsZoneGroupsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L108) — `DELETE` (action)
    - [`privateDnsZoneGroupsGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L129) — `GET` (action)
    - [`privateDnsZoneGroupsList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L166) — `GET` (action)

### MAR-C8F444626BBAE8BE

**Operation:** [`Microsoft.Network.PrivateEndpoints.privateDnsZoneGroupsList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L175)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp:175:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L175)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/privateEndpoints/{privateEndpointName}/privateDnsZoneGroups`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/privateEndpoints/{privateEndpointName}/privateDnsZoneGroups`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Network/privateEndpoints`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.models.tsp#L12)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/privateEndpoints/{privateEndpointName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L61) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L72) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L42) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L88) — `GET` (list)
    - [`listBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L96) — `GET` (list)
    - [`privateDnsZoneGroupsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L143) — `PUT` (action)
    - [`privateDnsZoneGroupsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L108) — `DELETE` (action)
    - [`privateDnsZoneGroupsGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L129) — `GET` (action)
    - [`privateDnsZoneGroupsList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/PrivateEndpoint.tsp#L166) — `GET` (action)

### MAR-CAAD958655331D83

**Operation:** [`Microsoft.Network.RouteFilters.routeFilterRulesDelete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L153)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp:153:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L153)  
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

- [`Microsoft.Network/routeFilters`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/routeFilters/{routeFilterName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L79) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L103) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L60) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L133) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L122) — `GET` (list)
    - [`listByRouteFilter`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L206) — `GET` (action)
    - [`routeFilterRulesCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L183) — `PUT` (action)
    - [`routeFilterRulesDelete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L145) — `DELETE` (action)
    - [`routeFilterRulesGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L169) — `GET` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L90) — `PATCH` (update)

### MAR-2612496B1D736126

**Operation:** [`Microsoft.Network.RouteFilters.routeFilterRulesGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L176)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp:176:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L176)  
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

- [`Microsoft.Network/routeFilters`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/routeFilters/{routeFilterName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L79) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L103) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L60) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L133) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L122) — `GET` (list)
    - [`listByRouteFilter`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L206) — `GET` (action)
    - [`routeFilterRulesCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L183) — `PUT` (action)
    - [`routeFilterRulesDelete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L145) — `DELETE` (action)
    - [`routeFilterRulesGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L169) — `GET` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L90) — `PATCH` (update)

### MAR-C1B5B176A5780DAF

**Operation:** [`Microsoft.Network.RouteFilters.routeFilterRulesCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L192)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp:192:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L192)  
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

- [`Microsoft.Network/routeFilters`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/routeFilters/{routeFilterName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L79) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L103) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L60) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L133) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L122) — `GET` (list)
    - [`listByRouteFilter`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L206) — `GET` (action)
    - [`routeFilterRulesCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L183) — `PUT` (action)
    - [`routeFilterRulesDelete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L145) — `DELETE` (action)
    - [`routeFilterRulesGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L169) — `GET` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L90) — `PATCH` (update)

### MAR-E1FDDA1BFDE3B493

**Operation:** [`Microsoft.Network.RouteFilters.listByRouteFilter`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L215)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp:215:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L215)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/routeFilters/{routeFilterName}/routeFilterRules`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/routeFilters/{routeFilterName}/routeFilterRules`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Network/routeFilters`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/routeFilters/{routeFilterName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L79) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L103) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L60) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L133) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L122) — `GET` (list)
    - [`listByRouteFilter`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L206) — `GET` (action)
    - [`routeFilterRulesCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L183) — `PUT` (action)
    - [`routeFilterRulesDelete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L145) — `DELETE` (action)
    - [`routeFilterRulesGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L169) — `GET` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/RouteFilter.tsp#L90) — `PATCH` (update)

### MAR-CA4C437C0CDA209F

**Operation:** [`Microsoft.Network.ApplicationGatewaysOperationGroup.listAvailableWafRuleSets`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/routes.tsp#L71)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/routes.tsp:71:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/routes.tsp#L71)  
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

### MAR-7F6DA148ABAED068

**Operation:** [`Microsoft.Network.AvailableDelegationsOperationGroup.list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/routes.tsp#L89)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/routes.tsp:89:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/routes.tsp#L89)  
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

### MAR-B15EF64A2F07172E

**Operation:** [`Microsoft.Network.AvailableResourceGroupDelegationsOperationGroup.list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/routes.tsp#L108)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/routes.tsp:108:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/routes.tsp#L108)  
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

### MAR-C1E5B181C1839244

**Operation:** [`Microsoft.Network.AvailableServiceAliasesOperationGroup.list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/routes.tsp#L127)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/routes.tsp:127:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/routes.tsp#L127)  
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

### MAR-903E4F4C8C24AC26

**Operation:** [`Microsoft.Network.AvailableServiceAliasesOperationGroup.listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/routes.tsp#L142)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/routes.tsp:142:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/routes.tsp#L142)  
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

### MAR-E8D720897FA0DCCF

**Operation:** [`Microsoft.Network.AzureFirewallFqdnTagsOperationGroup.listAll`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/routes.tsp#L163)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/routes.tsp:163:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/routes.tsp#L163)  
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

### MAR-D2C5C5C2436DC5D4

**Operation:** [`Microsoft.Network.AvailableEndpointServicesOperationGroup.list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/routes.tsp#L302)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/routes.tsp:302:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/routes.tsp#L302)  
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

### MAR-A6097879566D3149

**Operation:** [`Microsoft.Network.ExpressRouteServiceProvidersOperationGroup.list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/routes.tsp#L323)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/routes.tsp:323:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/routes.tsp#L323)  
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

### MAR-23DC949E425A64FA

**Operation:** [`Microsoft.Network.NetworkSecurityPerimeterAssociableResourceTypesOperationGroup.list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/routes.tsp#L364)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/routes.tsp:364:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/routes.tsp#L364)  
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

### MAR-5B651A6738010987

**Operation:** [`Microsoft.Network.AvailablePrivateEndpointTypesOperationGroup.list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/routes.tsp#L430)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/routes.tsp:430:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/routes.tsp#L430)  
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

### MAR-458A8867D6A2EADD

**Operation:** [`Microsoft.Network.AvailablePrivateEndpointTypesOperationGroup.listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/routes.tsp#L444)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/routes.tsp:444:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/routes.tsp#L444)  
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

### MAR-0C1B0B1492A2B450

**Operation:** [`Microsoft.Network.BgpServiceCommunitiesOperationGroup.list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/routes.tsp#L532)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/routes.tsp:532:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/routes.tsp#L532)  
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

### MAR-89C8FD60F0D22DD0

**Operation:** [`Microsoft.Network.FirewallPolicyIdpsSignaturesOverrides.list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/SignaturesOverrides.tsp#L95)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/SignaturesOverrides.tsp:95:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/SignaturesOverrides.tsp#L95)  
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

### MAR-D1BD1462BFB8A7D9

**Operation:** [`Microsoft.Network.Subnets.resourceNavigationLinksList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/Subnet.tsp#L104)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/Subnet.tsp:104:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/Subnet.tsp#L104)  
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

- [`Microsoft.Network/virtualNetworks/subnets`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/Subnet.models.tsp#L12)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworks/{virtualNetworkName}/subnets/{subnetName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/Subnet.tsp#L37) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/Subnet.tsp#L44) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/Subnet.tsp#L19) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/Subnet.tsp#L59) — `GET` (list)
    - [`prepareNetworkPolicies`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/Subnet.tsp#L66) — `POST` (action)
    - [`resourceNavigationLinksList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/Subnet.tsp#L98) — `GET` (action)
    - [`serviceAssociationLinksList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/Subnet.tsp#L111) — `GET` (action)
    - [`unprepareNetworkPolicies`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/Subnet.tsp#L82) — `POST` (action)

### MAR-9070A280D8E679F3

**Operation:** [`Microsoft.Network.Subnets.serviceAssociationLinksList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/Subnet.tsp#L117)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/Subnet.tsp:117:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/Subnet.tsp#L117)  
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

- [`Microsoft.Network/virtualNetworks/subnets`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/Subnet.models.tsp#L12)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworks/{virtualNetworkName}/subnets/{subnetName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/Subnet.tsp#L37) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/Subnet.tsp#L44) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/Subnet.tsp#L19) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/Subnet.tsp#L59) — `GET` (list)
    - [`prepareNetworkPolicies`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/Subnet.tsp#L66) — `POST` (action)
    - [`resourceNavigationLinksList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/Subnet.tsp#L98) — `GET` (action)
    - [`serviceAssociationLinksList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/Subnet.tsp#L111) — `GET` (action)
    - [`unprepareNetworkPolicies`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/Subnet.tsp#L82) — `POST` (action)

### MAR-B371120DFDAFC21A

**Operation:** [`Microsoft.Network.SwapResources.list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/SwapResource.tsp#L142)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/SwapResource.tsp:142:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/SwapResource.tsp#L142)  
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

### MAR-123266061B98698F

**Operation:** [`Microsoft.Network.VirtualHubs.hubVirtualNetworkConnectionsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L210)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp:210:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L210)  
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

- [`Microsoft.Network/virtualHubs`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualHubs/{virtualHubName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L100) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L123) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L93) — `GET` (read)
    - [`getEffectiveVirtualHubRoutes`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L161) — `POST` (action)
    - [`getInboundRoutes`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L176) — `POST` (action)
    - [`getOutboundRoutes`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L189) — `POST` (action)
    - [`hubVirtualNetworkConnectionsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L202) — `PUT` (action)
    - [`hubVirtualNetworkConnectionsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L224) — `DELETE` (action)
    - [`hubVirtualNetworkConnectionsGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L244) — `GET` (action)
    - [`hubVirtualNetworkConnectionsList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L257) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L149) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L138) — `GET` (list)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L110) — `PATCH` (update)
    - [`virtualHubRouteTableV2sCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L285) — `PUT` (action)
    - [`virtualHubRouteTableV2sDelete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L307) — `DELETE` (action)
    - [`virtualHubRouteTableV2sGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L272) — `GET` (action)
    - [`virtualHubRouteTableV2sList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L326) — `GET` (action)

### MAR-A258303874EBBD6E

**Operation:** [`Microsoft.Network.VirtualHubs.hubVirtualNetworkConnectionsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L230)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp:230:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L230)  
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

- [`Microsoft.Network/virtualHubs`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualHubs/{virtualHubName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L100) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L123) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L93) — `GET` (read)
    - [`getEffectiveVirtualHubRoutes`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L161) — `POST` (action)
    - [`getInboundRoutes`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L176) — `POST` (action)
    - [`getOutboundRoutes`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L189) — `POST` (action)
    - [`hubVirtualNetworkConnectionsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L202) — `PUT` (action)
    - [`hubVirtualNetworkConnectionsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L224) — `DELETE` (action)
    - [`hubVirtualNetworkConnectionsGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L244) — `GET` (action)
    - [`hubVirtualNetworkConnectionsList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L257) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L149) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L138) — `GET` (list)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L110) — `PATCH` (update)
    - [`virtualHubRouteTableV2sCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L285) — `PUT` (action)
    - [`virtualHubRouteTableV2sDelete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L307) — `DELETE` (action)
    - [`virtualHubRouteTableV2sGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L272) — `GET` (action)
    - [`virtualHubRouteTableV2sList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L326) — `GET` (action)

### MAR-5D94F6679949F014

**Operation:** [`Microsoft.Network.VirtualHubs.hubVirtualNetworkConnectionsGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L250)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp:250:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L250)  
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

- [`Microsoft.Network/virtualHubs`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualHubs/{virtualHubName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L100) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L123) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L93) — `GET` (read)
    - [`getEffectiveVirtualHubRoutes`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L161) — `POST` (action)
    - [`getInboundRoutes`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L176) — `POST` (action)
    - [`getOutboundRoutes`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L189) — `POST` (action)
    - [`hubVirtualNetworkConnectionsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L202) — `PUT` (action)
    - [`hubVirtualNetworkConnectionsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L224) — `DELETE` (action)
    - [`hubVirtualNetworkConnectionsGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L244) — `GET` (action)
    - [`hubVirtualNetworkConnectionsList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L257) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L149) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L138) — `GET` (list)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L110) — `PATCH` (update)
    - [`virtualHubRouteTableV2sCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L285) — `PUT` (action)
    - [`virtualHubRouteTableV2sDelete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L307) — `DELETE` (action)
    - [`virtualHubRouteTableV2sGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L272) — `GET` (action)
    - [`virtualHubRouteTableV2sList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L326) — `GET` (action)

### MAR-D2210EAF687319A6

**Operation:** [`Microsoft.Network.VirtualHubs.hubVirtualNetworkConnectionsList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L265)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp:265:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L265)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualHubs/{virtualHubName}/hubVirtualNetworkConnections`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualHubs/{virtualHubName}/hubVirtualNetworkConnections`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Network/virtualHubs`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualHubs/{virtualHubName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L100) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L123) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L93) — `GET` (read)
    - [`getEffectiveVirtualHubRoutes`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L161) — `POST` (action)
    - [`getInboundRoutes`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L176) — `POST` (action)
    - [`getOutboundRoutes`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L189) — `POST` (action)
    - [`hubVirtualNetworkConnectionsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L202) — `PUT` (action)
    - [`hubVirtualNetworkConnectionsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L224) — `DELETE` (action)
    - [`hubVirtualNetworkConnectionsGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L244) — `GET` (action)
    - [`hubVirtualNetworkConnectionsList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L257) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L149) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L138) — `GET` (list)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L110) — `PATCH` (update)
    - [`virtualHubRouteTableV2sCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L285) — `PUT` (action)
    - [`virtualHubRouteTableV2sDelete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L307) — `DELETE` (action)
    - [`virtualHubRouteTableV2sGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L272) — `GET` (action)
    - [`virtualHubRouteTableV2sList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L326) — `GET` (action)

### MAR-F849001D4542EFA0

**Operation:** [`Microsoft.Network.VirtualHubs.virtualHubRouteTableV2sGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L278)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp:278:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L278)  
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

- [`Microsoft.Network/virtualHubs`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualHubs/{virtualHubName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L100) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L123) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L93) — `GET` (read)
    - [`getEffectiveVirtualHubRoutes`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L161) — `POST` (action)
    - [`getInboundRoutes`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L176) — `POST` (action)
    - [`getOutboundRoutes`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L189) — `POST` (action)
    - [`hubVirtualNetworkConnectionsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L202) — `PUT` (action)
    - [`hubVirtualNetworkConnectionsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L224) — `DELETE` (action)
    - [`hubVirtualNetworkConnectionsGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L244) — `GET` (action)
    - [`hubVirtualNetworkConnectionsList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L257) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L149) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L138) — `GET` (list)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L110) — `PATCH` (update)
    - [`virtualHubRouteTableV2sCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L285) — `PUT` (action)
    - [`virtualHubRouteTableV2sDelete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L307) — `DELETE` (action)
    - [`virtualHubRouteTableV2sGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L272) — `GET` (action)
    - [`virtualHubRouteTableV2sList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L326) — `GET` (action)

### MAR-9495B309ACF8F7E3

**Operation:** [`Microsoft.Network.VirtualHubs.virtualHubRouteTableV2sCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L293)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp:293:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L293)  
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

- [`Microsoft.Network/virtualHubs`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualHubs/{virtualHubName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L100) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L123) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L93) — `GET` (read)
    - [`getEffectiveVirtualHubRoutes`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L161) — `POST` (action)
    - [`getInboundRoutes`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L176) — `POST` (action)
    - [`getOutboundRoutes`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L189) — `POST` (action)
    - [`hubVirtualNetworkConnectionsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L202) — `PUT` (action)
    - [`hubVirtualNetworkConnectionsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L224) — `DELETE` (action)
    - [`hubVirtualNetworkConnectionsGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L244) — `GET` (action)
    - [`hubVirtualNetworkConnectionsList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L257) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L149) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L138) — `GET` (list)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L110) — `PATCH` (update)
    - [`virtualHubRouteTableV2sCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L285) — `PUT` (action)
    - [`virtualHubRouteTableV2sDelete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L307) — `DELETE` (action)
    - [`virtualHubRouteTableV2sGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L272) — `GET` (action)
    - [`virtualHubRouteTableV2sList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L326) — `GET` (action)

### MAR-837E9F78DF1E21F9

**Operation:** [`Microsoft.Network.VirtualHubs.virtualHubRouteTableV2sDelete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L312)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp:312:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L312)  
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

- [`Microsoft.Network/virtualHubs`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualHubs/{virtualHubName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L100) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L123) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L93) — `GET` (read)
    - [`getEffectiveVirtualHubRoutes`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L161) — `POST` (action)
    - [`getInboundRoutes`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L176) — `POST` (action)
    - [`getOutboundRoutes`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L189) — `POST` (action)
    - [`hubVirtualNetworkConnectionsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L202) — `PUT` (action)
    - [`hubVirtualNetworkConnectionsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L224) — `DELETE` (action)
    - [`hubVirtualNetworkConnectionsGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L244) — `GET` (action)
    - [`hubVirtualNetworkConnectionsList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L257) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L149) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L138) — `GET` (list)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L110) — `PATCH` (update)
    - [`virtualHubRouteTableV2sCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L285) — `PUT` (action)
    - [`virtualHubRouteTableV2sDelete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L307) — `DELETE` (action)
    - [`virtualHubRouteTableV2sGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L272) — `GET` (action)
    - [`virtualHubRouteTableV2sList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L326) — `GET` (action)

### MAR-B2A01D383BB4C0D6

**Operation:** [`Microsoft.Network.VirtualHubs.virtualHubRouteTableV2sList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L333)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp:333:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L333)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualHubs/{virtualHubName}/routeTables`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualHubs/{virtualHubName}/routeTables`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Network/virtualHubs`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualHubs/{virtualHubName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L100) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L123) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L93) — `GET` (read)
    - [`getEffectiveVirtualHubRoutes`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L161) — `POST` (action)
    - [`getInboundRoutes`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L176) — `POST` (action)
    - [`getOutboundRoutes`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L189) — `POST` (action)
    - [`hubVirtualNetworkConnectionsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L202) — `PUT` (action)
    - [`hubVirtualNetworkConnectionsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L224) — `DELETE` (action)
    - [`hubVirtualNetworkConnectionsGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L244) — `GET` (action)
    - [`hubVirtualNetworkConnectionsList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L257) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L149) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L138) — `GET` (list)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L110) — `PATCH` (update)
    - [`virtualHubRouteTableV2sCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L285) — `PUT` (action)
    - [`virtualHubRouteTableV2sDelete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L307) — `DELETE` (action)
    - [`virtualHubRouteTableV2sGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L272) — `GET` (action)
    - [`virtualHubRouteTableV2sList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualHub.tsp#L326) — `GET` (action)

### MAR-74D673BCAAD970C2

**Operation:** [`Microsoft.Network.VirtualNetworkGateways.listConnections`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L115)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp:115:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L115)  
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

- [`Microsoft.Network/virtualNetworkGateways`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L15)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworkGateways/{virtualNetworkGatewayName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L60) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L85) — `DELETE` (delete)
    - [`disconnectVirtualNetworkGatewayVpnConnections`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L525) — `POST` (action)
    - [`generatevpnclientpackage`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L159) — `POST` (action)
    - [`generateVpnProfile`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L175) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L53) — `GET` (read)
    - [`getAdvertisedRoutes`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L269) — `POST` (action)
    - [`getBgpPeerStatus`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L209) — `POST` (action)
    - [`getEffectiveRoutes`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L289) — `POST` (action)
    - [`getFailoverAllTestDetails`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L405) — `POST` (action)
    - [`getFailoverSingleTestDetails`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L438) — `POST` (action)
    - [`getLearnedRoutes`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L257) — `POST` (action)
    - [`getResiliencyInformation`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L302) — `POST` (action)
    - [`getRoutesInformation`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L322) — `POST` (action)
    - [`getVpnclientConnectionHealth`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L512) — `POST` (action)
    - [`getVpnclientIpsecParameters`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L355) — `POST` (action)
    - [`getVpnProfilePackageUrl`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L192) — `POST` (action)
    - [`invokeAbortMigration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L581) — `POST` (action)
    - [`invokeCommitMigration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L568) — `POST` (action)
    - [`invokeExecuteMigration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L555) — `POST` (action)
    - [`invokePrepareMigration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L542) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L100) — `GET` (list)
    - [`listConnections`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L107) — `GET` (action)
    - [`listRadiusSecrets`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L244) — `POST` (action)
    - [`reset`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L122) — `POST` (action)
    - [`resetVpnClientSharedKey`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L142) — `POST` (action)
    - [`setVpnclientIpsecParameters`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L342) — `POST` (action)
    - [`startExpressRouteSiteFailoverSimulation`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L470) — `POST` (action)
    - [`startPacketCapture`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L372) — `POST` (action)
    - [`stopExpressRouteSiteFailoverSimulation`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L495) — `POST` (action)
    - [`stopPacketCapture`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L389) — `POST` (action)
    - [`supportedVpnDevices`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L229) — `POST` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VirtualNetworkGateway.tsp#L70) — `PATCH` (update)

### MAR-9BF5EA600CF43D67

**Operation:** [`Microsoft.Network.VmssNetworkInterfacesOperationGroup.listVirtualMachineScaleSetNetworkInterfaces`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VmssNetworkInterface.tsp#L68)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/VmssNetworkInterface.tsp:68:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VmssNetworkInterface.tsp#L68)  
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

### MAR-3F68AA6A8FA04B63

**Operation:** [`Microsoft.Network.VmssNetworkInterfaces.getVirtualMachineScaleSetNetworkInterface`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VmssNetworkInterface.tsp#L98)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/VmssNetworkInterface.tsp:98:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VmssNetworkInterface.tsp#L98)  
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

### MAR-E2E47CD0DCF299EB

**Operation:** [`Microsoft.Network.VmssNetworkInterfaces.listVirtualMachineScaleSetVMNetworkInterfaces`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VmssNetworkInterface.tsp#L139)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/VmssNetworkInterface.tsp:139:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VmssNetworkInterface.tsp#L139)  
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

### MAR-CF754EA8ED913AD6

**Operation:** [`Microsoft.Network.VmssNetworkInterfaceIPConfigurations.getVirtualMachineScaleSetIpConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VmssNetworkInterfaceIpConfiguration.tsp#L46)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/VmssNetworkInterfaceIpConfiguration.tsp:46:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VmssNetworkInterfaceIpConfiguration.tsp#L46)  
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

### MAR-2EECF9B38E12BA4D

**Operation:** [`Microsoft.Network.VmssNetworkInterfaceIPConfigurations.listVirtualMachineScaleSetIpConfigurations`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VmssNetworkInterfaceIpConfiguration.tsp#L93)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/VmssNetworkInterfaceIpConfiguration.tsp:93:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VmssNetworkInterfaceIpConfiguration.tsp#L93)  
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

### MAR-AB3B4424949DB834

**Operation:** [`Microsoft.Network.VmssPublicIPAddressesOperationGroup.listVirtualMachineScaleSetPublicIPAddresses`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VmssPublicIPAddress.tsp#L56)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/VmssPublicIPAddress.tsp:56:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VmssPublicIPAddress.tsp#L56)  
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

### MAR-6BF1D2C9F101D0C6

**Operation:** [`Microsoft.Network.VmssPublicIPAddresses.getVirtualMachineScaleSetPublicIPAddress`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VmssPublicIPAddress.tsp#L87)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/VmssPublicIPAddress.tsp:87:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VmssPublicIPAddress.tsp#L87)  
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

### MAR-A01EEB2B8E2F6ABF

**Operation:** [`Microsoft.Network.VmssPublicIPAddresses.listVirtualMachineScaleSetVMPublicIPAddresses`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VmssPublicIPAddress.tsp#L140)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/VmssPublicIPAddress.tsp:140:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VmssPublicIPAddress.tsp#L140)  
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

### MAR-13F87EE80C6A5958

**Operation:** [`Microsoft.Network.VpnGateways.vpnConnectionsGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L221)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp:221:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L221)  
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

- [`Microsoft.Network/vpnGateways`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/vpnGateways/{gatewayName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L91) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L117) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L84) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L143) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L132) — `GET` (list)
    - [`listByVpnGateway`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L306) — `GET` (action)
    - [`reset`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L155) — `POST` (action)
    - [`startPacketCapture`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L177) — `POST` (action)
    - [`stopPacketCapture`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L196) — `POST` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L101) — `PATCH` (update)
    - [`vpnConnectionsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L228) — `PUT` (action)
    - [`vpnConnectionsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L250) — `DELETE` (action)
    - [`vpnConnectionsGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L215) — `GET` (action)
    - [`vpnConnectionsStartPacketCapture`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L270) — `POST` (action)
    - [`vpnConnectionsStopPacketCapture`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L288) — `POST` (action)

### MAR-1A425A161648DB5B

**Operation:** [`Microsoft.Network.VpnGateways.vpnConnectionsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L236)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp:236:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L236)  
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

- [`Microsoft.Network/vpnGateways`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/vpnGateways/{gatewayName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L91) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L117) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L84) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L143) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L132) — `GET` (list)
    - [`listByVpnGateway`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L306) — `GET` (action)
    - [`reset`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L155) — `POST` (action)
    - [`startPacketCapture`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L177) — `POST` (action)
    - [`stopPacketCapture`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L196) — `POST` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L101) — `PATCH` (update)
    - [`vpnConnectionsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L228) — `PUT` (action)
    - [`vpnConnectionsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L250) — `DELETE` (action)
    - [`vpnConnectionsGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L215) — `GET` (action)
    - [`vpnConnectionsStartPacketCapture`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L270) — `POST` (action)
    - [`vpnConnectionsStopPacketCapture`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L288) — `POST` (action)

### MAR-069E6AB4F3ADA930

**Operation:** [`Microsoft.Network.VpnGateways.vpnConnectionsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L256)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp:256:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L256)  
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

- [`Microsoft.Network/vpnGateways`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/vpnGateways/{gatewayName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L91) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L117) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L84) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L143) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L132) — `GET` (list)
    - [`listByVpnGateway`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L306) — `GET` (action)
    - [`reset`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L155) — `POST` (action)
    - [`startPacketCapture`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L177) — `POST` (action)
    - [`stopPacketCapture`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L196) — `POST` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L101) — `PATCH` (update)
    - [`vpnConnectionsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L228) — `PUT` (action)
    - [`vpnConnectionsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L250) — `DELETE` (action)
    - [`vpnConnectionsGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L215) — `GET` (action)
    - [`vpnConnectionsStartPacketCapture`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L270) — `POST` (action)
    - [`vpnConnectionsStopPacketCapture`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L288) — `POST` (action)

### MAR-29A0655BD37ECA9E

**Operation:** [`Microsoft.Network.VpnGateways.listByVpnGateway`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L314)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp:314:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L314)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/vpnGateways/{gatewayName}/vpnConnections`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/vpnGateways/{gatewayName}/vpnConnections`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Network/vpnGateways`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/vpnGateways/{gatewayName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L91) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L117) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L84) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L143) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L132) — `GET` (list)
    - [`listByVpnGateway`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L306) — `GET` (action)
    - [`reset`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L155) — `POST` (action)
    - [`startPacketCapture`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L177) — `POST` (action)
    - [`stopPacketCapture`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L196) — `POST` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L101) — `PATCH` (update)
    - [`vpnConnectionsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L228) — `PUT` (action)
    - [`vpnConnectionsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L250) — `DELETE` (action)
    - [`vpnConnectionsGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L215) — `GET` (action)
    - [`vpnConnectionsStartPacketCapture`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L270) — `POST` (action)
    - [`vpnConnectionsStopPacketCapture`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L288) — `POST` (action)
