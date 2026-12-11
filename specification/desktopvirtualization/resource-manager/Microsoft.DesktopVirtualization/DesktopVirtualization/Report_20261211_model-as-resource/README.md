# model-as-resource details

- Spec: `specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization`
- Source commit: `9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/model-as-resource`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261211_model-as-resource/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### MAR-52E5A7843658A511

**Operation:** [`Microsoft.DesktopVirtualization.ActiveSessionHostConfigurations.listByHostPool`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/ActiveSessionHostConfiguration.tsp#L50)  
**Location:** [`specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/ActiveSessionHostConfiguration.tsp:50:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/ActiveSessionHostConfiguration.tsp#L50)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/hostPools/{hostPoolName}/activeSessionHostConfigurations`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/hostPools/{hostPoolName}/activeSessionHostConfigurations`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.DesktopVirtualization/hostPools`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/HostPool.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/hostPools/{hostPoolName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/HostPool.tsp#L138) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/HostPool.tsp#L149) — `DELETE` (delete)
    - [`expand`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/HostPool.tsp#L53) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/HostPool.tsp#L133) — `GET` (read)
    - [`import`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/HostPool.tsp#L37) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/HostPool.tsp#L191) — `GET` (list)
    - [`listByHostPool`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/ActiveSessionHostConfiguration.tsp#L44) — `GET` (action)
    - [`listByHostPool`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/HostPool.tsp#L69) — `GET` (action)
    - [`listByHostPool`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/ScalingPlan.tsp#L113) — `GET` (action)
    - [`listByHostPool`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/UserSession.tsp#L76) — `GET` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/HostPool.tsp#L164) — `GET` (list)
    - [`listRegistrationTokens`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/HostPool.tsp#L218) — `POST` (action)
    - [`retrieveRegistrationToken`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/HostPool.tsp#L228) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/HostPool.tsp#L143) — `PATCH` (update)

### MAR-DD3AEF05C53CE114

**Operation:** [`Microsoft.DesktopVirtualization.StartMenuItems.list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/ApplicationGroup.tsp#L44)  
**Location:** [`specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/ApplicationGroup.tsp:44:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/ApplicationGroup.tsp#L44)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/applicationGroups/{applicationGroupName}/startMenuItems`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/applicationGroups/{applicationGroupName}/startMenuItems`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.DesktopVirtualization/applicationGroups`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/ApplicationGroup.tsp#L15)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/applicationGroups/{applicationGroupName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/ApplicationGroup.tsp#L76) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/ApplicationGroup.tsp#L90) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/ApplicationGroup.tsp#L71) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/ApplicationGroup.tsp#L38) — `GET` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/ApplicationGroup.tsp#L95) — `GET` (list)
    - [`listBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/ApplicationGroup.tsp#L128) — `GET` (list)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/ApplicationGroup.tsp#L81) — `PATCH` (update)

### MAR-E4B21F5592043EDF

**Operation:** [`Microsoft.DesktopVirtualization.PrivateLinkResources.listByHostPool`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/HostPool.tsp#L75)  
**Location:** [`specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/HostPool.tsp:75:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/HostPool.tsp#L75)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/hostPools/{hostPoolName}/privateLinkResources`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/hostPools/{hostPoolName}/privateLinkResources`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.DesktopVirtualization/hostPools`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/HostPool.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/hostPools/{hostPoolName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/HostPool.tsp#L138) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/HostPool.tsp#L149) — `DELETE` (delete)
    - [`expand`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/HostPool.tsp#L53) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/HostPool.tsp#L133) — `GET` (read)
    - [`import`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/HostPool.tsp#L37) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/HostPool.tsp#L191) — `GET` (list)
    - [`listByHostPool`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/ActiveSessionHostConfiguration.tsp#L44) — `GET` (action)
    - [`listByHostPool`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/HostPool.tsp#L69) — `GET` (action)
    - [`listByHostPool`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/ScalingPlan.tsp#L113) — `GET` (action)
    - [`listByHostPool`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/UserSession.tsp#L76) — `GET` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/HostPool.tsp#L164) — `GET` (list)
    - [`listRegistrationTokens`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/HostPool.tsp#L218) — `POST` (action)
    - [`retrieveRegistrationToken`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/HostPool.tsp#L228) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/HostPool.tsp#L143) — `PATCH` (update)

### MAR-44F6FD7E4E83BFB5

**Operation:** [`Microsoft.DesktopVirtualization.PrivateLinkResources.listByWorkspace`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/HostPool.tsp#L106)  
**Location:** [`specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/HostPool.tsp:106:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/HostPool.tsp#L106)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/workspaces/{workspaceName}/privateLinkResources`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/workspaces/{workspaceName}/privateLinkResources`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.DesktopVirtualization/workspaces`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/Workspace.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/workspaces/{workspaceName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/Workspace.tsp#L39) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/Workspace.tsp#L50) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/Workspace.tsp#L34) — `GET` (read)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/Workspace.tsp#L55) — `GET` (list)
    - [`listBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/Workspace.tsp#L82) — `GET` (list)
    - [`listByWorkspace`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/HostPool.tsp#L100) — `GET` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/Workspace.tsp#L44) — `PATCH` (update)

### MAR-35FCC728DD6A8331

**Operation:** [`Microsoft.DesktopVirtualization.ScalingPlans.listByHostPool`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/ScalingPlan.tsp#L119)  
**Location:** [`specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/ScalingPlan.tsp:119:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/ScalingPlan.tsp#L119)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/hostPools/{hostPoolName}/scalingPlans`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/hostPools/{hostPoolName}/scalingPlans`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.DesktopVirtualization/hostPools`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/HostPool.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/hostPools/{hostPoolName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/HostPool.tsp#L138) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/HostPool.tsp#L149) — `DELETE` (delete)
    - [`expand`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/HostPool.tsp#L53) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/HostPool.tsp#L133) — `GET` (read)
    - [`import`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/HostPool.tsp#L37) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/HostPool.tsp#L191) — `GET` (list)
    - [`listByHostPool`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/ActiveSessionHostConfiguration.tsp#L44) — `GET` (action)
    - [`listByHostPool`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/HostPool.tsp#L69) — `GET` (action)
    - [`listByHostPool`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/ScalingPlan.tsp#L113) — `GET` (action)
    - [`listByHostPool`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/UserSession.tsp#L76) — `GET` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/HostPool.tsp#L164) — `GET` (list)
    - [`listRegistrationTokens`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/HostPool.tsp#L218) — `POST` (action)
    - [`retrieveRegistrationToken`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/HostPool.tsp#L228) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/HostPool.tsp#L143) — `PATCH` (update)

### MAR-3450FF13254EE4F8

**Operation:** [`Microsoft.DesktopVirtualization.UserSessions.listByHostPool`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/UserSession.tsp#L79)  
**Location:** [`specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/UserSession.tsp:79:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/UserSession.tsp#L79)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/hostPools/{hostPoolName}/userSessions`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/hostPools/{hostPoolName}/userSessions`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.DesktopVirtualization/hostPools`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/HostPool.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/hostPools/{hostPoolName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/HostPool.tsp#L138) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/HostPool.tsp#L149) — `DELETE` (delete)
    - [`expand`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/HostPool.tsp#L53) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/HostPool.tsp#L133) — `GET` (read)
    - [`import`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/HostPool.tsp#L37) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/HostPool.tsp#L191) — `GET` (list)
    - [`listByHostPool`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/ActiveSessionHostConfiguration.tsp#L44) — `GET` (action)
    - [`listByHostPool`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/HostPool.tsp#L69) — `GET` (action)
    - [`listByHostPool`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/ScalingPlan.tsp#L113) — `GET` (action)
    - [`listByHostPool`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/UserSession.tsp#L76) — `GET` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/HostPool.tsp#L164) — `GET` (list)
    - [`listRegistrationTokens`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/HostPool.tsp#L218) — `POST` (action)
    - [`retrieveRegistrationToken`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/HostPool.tsp#L228) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/HostPool.tsp#L143) — `PATCH` (update)
