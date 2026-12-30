# no-resource-name-conflict details

- Spec: `specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement`
- Source commit: `8d01d9039a4cdac41a988fadce162e867e461248`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/no-resource-name-conflict`
- Operation correlation: `logical-name-and-path`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261230_no-resource-name-conflict-main/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Conflicts

### NRNC-BCCE12187908

**Logical resource name:** `ApiManagementGroup`  
**Diagnostic:** [`specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/GroupContract.tsp:333:3`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/GroupContract.tsp#L333)  
**Correlation:** `matched`  
**Recommendation (add-template-resource-name):** Give the operation set containing `create` a distinct logical resource name such as `ApiManagementGroupResourceGroup`. Pass that name through the `GroupContractOps.CreateOrUpdateSync` invocation using its `OverrideResourceName` argument, or add a `ResourceName` parameter to the containing interface template `GroupContracts` and forward it consistently to every lifecycle/list operation for this resource. Separately remodel `checkEntityExists`, `groupUserDelete` as lifecycle operations because their verbs are not valid action verbs.

**Evidence:**

- `create` is a `PUT` createOrUpdate operation at [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/GroupContract.tsp#L333).
- It is instantiated from `GroupContractOps.CreateOrUpdateSync`.
- It is declared in interface `GroupContracts` at [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/GroupContract.tsp#L156).
- The conflicting operation resolves to `Microsoft.ApiManagement/service/groups/users`.
- Lifecycle-looking operations classified as actions use unsupported action verbs: `checkEntityExists` (`HEAD`, [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/GroupContract.tsp#L321)); `groupUserDelete` (`DELETE`, [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/GroupContract.tsp#L356)).

**Conflicting resources and operations:**

- [`Microsoft.ApiManagement/service/groups/users`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/GroupContract.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/groups/{groupId}/users/{userId}`
  - Operations:
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/GroupContract.tsp#L333) — `PUT` (createOrUpdate)
    - [`listByService`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/GroupContract.tsp#L257) — `GET` (list)
- [`Microsoft.ApiManagement/service/groups`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/GroupContract.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/groups/{groupId}`
  - Operations:
    - [`checkEntityExists`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/GroupContract.tsp#L321) — `HEAD` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/GroupContract.tsp#L186) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/GroupContract.tsp#L242) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/GroupContract.tsp#L158) — `GET` (read)
    - [`groupUserDelete`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/GroupContract.tsp#L356) — `DELETE` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/GroupContract.tsp#L288) — `GET` (action)
    - [`listByService`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/GroupContract.tsp#L257) — `GET` (list)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/GroupContract.tsp#L218) — `PATCH` (update)

### NRNC-AF9B188EF525

**Logical resource name:** `ServiceWorkspaceGroup`  
**Diagnostic:** [`specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/GroupContract.tsp:586:3`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/GroupContract.tsp#L586)  
**Correlation:** `matched`  
**Recommendation (add-template-resource-name):** Give the operation set containing `create` a distinct logical resource name such as `ServiceWorkspaceGroupResourceGroup`. Pass that name through the `WorkspaceGroupOps.CreateOrUpdateSync` invocation using its `OverrideResourceName` argument, or add a `ResourceName` parameter to the containing interface template `WorkspaceGroup` and forward it consistently to every lifecycle/list operation for this resource. Separately remodel `checkEntityExists`, `workspaceGroupUserDelete` as lifecycle operations because their verbs are not valid action verbs.

**Evidence:**

- `create` is a `PUT` createOrUpdate operation at [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/GroupContract.tsp#L586).
- It is instantiated from `WorkspaceGroupOps.CreateOrUpdateSync`.
- It is declared in interface `WorkspaceGroup` at [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/GroupContract.tsp#L409).
- The conflicting operation resolves to `Microsoft.ApiManagement/service/workspaces/groups/users`.
- Lifecycle-looking operations classified as actions use unsupported action verbs: `checkEntityExists` (`HEAD`, [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/GroupContract.tsp#L574)); `workspaceGroupUserDelete` (`DELETE`, [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/GroupContract.tsp#L609)).

**Conflicting resources and operations:**

- [`Microsoft.ApiManagement/service/workspaces/groups/users`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/GroupContract.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/workspaces/{workspaceId}/groups/{groupId}/users/{userId}`
  - Operations:
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/GroupContract.tsp#L586) — `PUT` (createOrUpdate)
    - [`listByService`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/GroupContract.tsp#L510) — `GET` (list)
- [`Microsoft.ApiManagement/service/workspaces/groups`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/GroupContract.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/workspaces/{workspaceId}/groups/{groupId}`
  - Operations:
    - [`checkEntityExists`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/GroupContract.tsp#L574) — `HEAD` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/GroupContract.tsp#L439) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/GroupContract.tsp#L495) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/GroupContract.tsp#L411) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/GroupContract.tsp#L541) — `GET` (action)
    - [`listByService`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/GroupContract.tsp#L510) — `GET` (list)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/GroupContract.tsp#L471) — `PATCH` (update)
    - [`workspaceGroupUserDelete`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/GroupContract.tsp#L609) — `DELETE` (action)

### NRNC-EF9B51299389

**Logical resource name:** `ServiceWorkspaceNotification`  
**Diagnostic:** [`specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp:491:3`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp#L491)  
**Correlation:** `matched`  
**Recommendation (add-template-resource-name):** Give the operation set containing `workspaceNotificationRecipientUserCreateOrUpdate` a distinct logical resource name such as `ServiceWorkspaceNotificationResourceGroup`. Pass that name through the `WorkspaceNotificationOps.CreateOrUpdateSync` invocation using its `OverrideResourceName` argument, or add a `ResourceName` parameter to the containing interface template `WorkspaceNotification` and forward it consistently to every lifecycle/list operation for this resource.

**Evidence:**

- `workspaceNotificationRecipientUserCreateOrUpdate` is a `PUT` createOrUpdate operation at [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp#L491).
- It is instantiated from `WorkspaceNotificationOps.CreateOrUpdateSync`.
- It is declared in interface `WorkspaceNotification` at [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp#L417).
- The conflicting operation resolves to `Microsoft.ApiManagement/service/workspaces/notifications/recipientUsers`.

**Conflicting resources and operations:**

- [`Microsoft.ApiManagement/service/workspaces/notifications/recipientEmails`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/workspaces/{workspaceId}/notifications/{notificationName}/recipientEmails/{email}`
  - Operations:
    - [`listByService`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp#L445) — `GET` (list)
    - [`workspaceNotificationRecipientEmailCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp#L548) — `PUT` (createOrUpdate)
- [`Microsoft.ApiManagement/service/workspaces/notifications/recipientUsers`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/workspaces/{workspaceId}/notifications/{notificationName}/recipientUsers/{userId}`
  - Operations:
    - [`listByService`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp#L445) — `GET` (list)
    - [`workspaceNotificationRecipientUserCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp#L491) — `PUT` (createOrUpdate)
- [`Microsoft.ApiManagement/service/workspaces/notifications`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/workspaces/{workspaceId}/notifications/{notificationName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp#L426) — `PUT` (createOrUpdate)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp#L420) — `GET` (read)
    - [`listByNotification`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp#L468) — `GET` (action)
    - [`listByService`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp#L445) — `GET` (list)
    - [`workspaceNotificationRecipientEmailListByNotification`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp#L526) — `GET` (action)

### NRNC-B3DA9F7769E9

**Logical resource name:** `ServiceWorkspaceNotification`  
**Diagnostic:** [`specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp:548:3`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp#L548)  
**Correlation:** `matched`  
**Recommendation (add-template-resource-name):** Give the operation set containing `workspaceNotificationRecipientEmailCreateOrUpdate` a distinct logical resource name such as `ServiceWorkspaceNotificationResourceGroup`. Pass that name through the `WorkspaceNotificationOps.CreateOrUpdateSync` invocation using its `OverrideResourceName` argument, or add a `ResourceName` parameter to the containing interface template `WorkspaceNotification` and forward it consistently to every lifecycle/list operation for this resource.

**Evidence:**

- `workspaceNotificationRecipientEmailCreateOrUpdate` is a `PUT` createOrUpdate operation at [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp#L548).
- It is instantiated from `WorkspaceNotificationOps.CreateOrUpdateSync`.
- It is declared in interface `WorkspaceNotification` at [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp#L417).
- The conflicting operation resolves to `Microsoft.ApiManagement/service/workspaces/notifications/recipientEmails`.

**Conflicting resources and operations:**

- [`Microsoft.ApiManagement/service/workspaces/notifications/recipientEmails`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/workspaces/{workspaceId}/notifications/{notificationName}/recipientEmails/{email}`
  - Operations:
    - [`listByService`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp#L445) — `GET` (list)
    - [`workspaceNotificationRecipientEmailCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp#L548) — `PUT` (createOrUpdate)
- [`Microsoft.ApiManagement/service/workspaces/notifications/recipientUsers`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/workspaces/{workspaceId}/notifications/{notificationName}/recipientUsers/{userId}`
  - Operations:
    - [`listByService`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp#L445) — `GET` (list)
    - [`workspaceNotificationRecipientUserCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp#L491) — `PUT` (createOrUpdate)
- [`Microsoft.ApiManagement/service/workspaces/notifications`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/workspaces/{workspaceId}/notifications/{notificationName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp#L426) — `PUT` (createOrUpdate)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp#L420) — `GET` (read)
    - [`listByNotification`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp#L468) — `GET` (action)
    - [`listByService`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp#L445) — `GET` (list)
    - [`workspaceNotificationRecipientEmailListByNotification`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp#L526) — `GET` (action)

### NRNC-71BC249C5F73

**Logical resource name:** `ApiManagementProduct`  
**Diagnostic:** [`specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/ProductContract.tsp:341:3`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/ProductContract.tsp#L341)  
**Correlation:** `matched`  
**Recommendation (add-template-resource-name):** Give the operation set containing `productApiCreateOrUpdate` a distinct logical resource name such as `ApiManagementProductResourceGroup`. Pass that name through the `ProductContractOps.CreateOrUpdateSync` invocation using its `OverrideResourceName` argument, or add a `ResourceName` parameter to the containing interface template `ProductContracts` and forward it consistently to every lifecycle/list operation for this resource. Separately remodel `checkEntityExists`, `productApiDelete`, `productGroupCheckEntityExists`, `productGroupDelete` as lifecycle operations because their verbs are not valid action verbs.

**Evidence:**

- `productApiCreateOrUpdate` is a `PUT` createOrUpdate operation at [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/ProductContract.tsp#L341).
- It is instantiated from `ProductContractOps.CreateOrUpdateSync`.
- It is declared in interface `ProductContracts` at [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/ProductContract.tsp#L150).
- The conflicting operation resolves to `Microsoft.ApiManagement/service/products/apis`.
- Lifecycle-looking operations classified as actions use unsupported action verbs: `checkEntityExists` (`HEAD`, [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/ProductContract.tsp#L330)); `productApiDelete` (`DELETE`, [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/ProductContract.tsp#L365)); `productGroupCheckEntityExists` (`HEAD`, [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/ProductContract.tsp#L412)); `productGroupDelete` (`DELETE`, [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/ProductContract.tsp#L446)).

**Conflicting resources and operations:**

- [`Microsoft.ApiManagement/service/products/apis`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/ProductContract.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/products/{productId}/apis/{apiId}`
  - Operations:
    - [`listByService`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/ProductContract.tsp#L256) — `GET` (list)
    - [`productApiCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/ProductContract.tsp#L341) — `PUT` (createOrUpdate)
- [`Microsoft.ApiManagement/service/products/groups`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/ProductContract.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/products/{productId}/groups/{groupId}`
  - Operations:
    - [`listByService`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/ProductContract.tsp#L256) — `GET` (list)
    - [`productGroupCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/ProductContract.tsp#L423) — `PUT` (createOrUpdate)
- [`Microsoft.ApiManagement/service/products`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/ProductContract.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/products/{productId}`
  - Operations:
    - [`checkEntityExists`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/ProductContract.tsp#L330) — `HEAD` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/ProductContract.tsp#L180) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/ProductContract.tsp#L234) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/ProductContract.tsp#L152) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/ProductContract.tsp#L460) — `GET` (action)
    - [`listByProduct`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/ProductContract.tsp#L297) — `GET` (action)
    - [`listByService`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/ProductContract.tsp#L256) — `GET` (list)
    - [`productApiDelete`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/ProductContract.tsp#L365) — `DELETE` (action)
    - [`productGroupCheckEntityExists`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/ProductContract.tsp#L412) — `HEAD` (action)
    - [`productGroupDelete`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/ProductContract.tsp#L446) — `DELETE` (action)
    - [`productGroupListByProduct`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/ProductContract.tsp#L379) — `GET` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/ProductContract.tsp#L210) — `PATCH` (update)

### NRNC-FD5EFDAD9020

**Logical resource name:** `ApiManagementProduct`  
**Diagnostic:** [`specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/ProductContract.tsp:423:3`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/ProductContract.tsp#L423)  
**Correlation:** `matched`  
**Recommendation (add-template-resource-name):** Give the operation set containing `productGroupCreateOrUpdate` a distinct logical resource name such as `ApiManagementProductResourceGroup`. Pass that name through the `ProductContractOps.CreateOrUpdateSync` invocation using its `OverrideResourceName` argument, or add a `ResourceName` parameter to the containing interface template `ProductContracts` and forward it consistently to every lifecycle/list operation for this resource. Separately remodel `checkEntityExists`, `productApiDelete`, `productGroupCheckEntityExists`, `productGroupDelete` as lifecycle operations because their verbs are not valid action verbs.

**Evidence:**

- `productGroupCreateOrUpdate` is a `PUT` createOrUpdate operation at [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/ProductContract.tsp#L423).
- It is instantiated from `ProductContractOps.CreateOrUpdateSync`.
- It is declared in interface `ProductContracts` at [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/ProductContract.tsp#L150).
- The conflicting operation resolves to `Microsoft.ApiManagement/service/products/groups`.
- Lifecycle-looking operations classified as actions use unsupported action verbs: `checkEntityExists` (`HEAD`, [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/ProductContract.tsp#L330)); `productApiDelete` (`DELETE`, [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/ProductContract.tsp#L365)); `productGroupCheckEntityExists` (`HEAD`, [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/ProductContract.tsp#L412)); `productGroupDelete` (`DELETE`, [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/ProductContract.tsp#L446)).

**Conflicting resources and operations:**

- [`Microsoft.ApiManagement/service/products/apis`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/ProductContract.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/products/{productId}/apis/{apiId}`
  - Operations:
    - [`listByService`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/ProductContract.tsp#L256) — `GET` (list)
    - [`productApiCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/ProductContract.tsp#L341) — `PUT` (createOrUpdate)
- [`Microsoft.ApiManagement/service/products/groups`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/ProductContract.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/products/{productId}/groups/{groupId}`
  - Operations:
    - [`listByService`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/ProductContract.tsp#L256) — `GET` (list)
    - [`productGroupCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/ProductContract.tsp#L423) — `PUT` (createOrUpdate)
- [`Microsoft.ApiManagement/service/products`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/ProductContract.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/products/{productId}`
  - Operations:
    - [`checkEntityExists`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/ProductContract.tsp#L330) — `HEAD` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/ProductContract.tsp#L180) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/ProductContract.tsp#L234) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/ProductContract.tsp#L152) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/ProductContract.tsp#L460) — `GET` (action)
    - [`listByProduct`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/ProductContract.tsp#L297) — `GET` (action)
    - [`listByService`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/ProductContract.tsp#L256) — `GET` (list)
    - [`productApiDelete`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/ProductContract.tsp#L365) — `DELETE` (action)
    - [`productGroupCheckEntityExists`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/ProductContract.tsp#L412) — `HEAD` (action)
    - [`productGroupDelete`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/ProductContract.tsp#L446) — `DELETE` (action)
    - [`productGroupListByProduct`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/ProductContract.tsp#L379) — `GET` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/ProductContract.tsp#L210) — `PATCH` (update)
