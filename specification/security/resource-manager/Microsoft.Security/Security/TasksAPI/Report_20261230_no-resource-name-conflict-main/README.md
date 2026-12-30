# no-resource-name-conflict details

- Spec: `specification/security/resource-manager/Microsoft.Security/Security/TasksAPI`
- Source commit: `8d01d9039a4cdac41a988fadce162e867e461248`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/no-resource-name-conflict`
- Operation correlation: `logical-name-and-path`
- [Aggregate report](../../../../../../../documentation/typespec-arm-resource-data/Report_20261230_no-resource-name-conflict-main/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Conflicts

### NRNC-99F8C886B464

**Logical resource name:** `LocationsTasks`  
**Diagnostic:** [`specification/security/resource-manager/Microsoft.Security/Security/TasksAPI/SecurityTask.tsp:179:3`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/security/resource-manager/Microsoft.Security/Security/TasksAPI/SecurityTask.tsp#L179)  
**Correlation:** `matched`  
**Recommendation (add-template-resource-name):** Give the operation set containing `getResourceGroupLevelTask` a distinct logical resource name such as `LocationsTasksResourceGroup`. Pass that name through the `TaskOps.Read` invocation using its `OverrideResourceName` argument, or add a `ResourceName` parameter to the containing interface template `Tasks` and forward it consistently to every lifecycle/list operation for this resource.

**Evidence:**

- `getResourceGroupLevelTask` is a `GET` read operation at [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/security/resource-manager/Microsoft.Security/Security/TasksAPI/SecurityTask.tsp#L179).
- It is instantiated from `TaskOps.Read`.
- It is declared in interface `Tasks` at [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/security/resource-manager/Microsoft.Security/Security/TasksAPI/SecurityTask.tsp#L177).
- The conflicting operation resolves to `Microsoft.Security/locations/tasks`.

**Conflicting resources and operations:**

- [`Microsoft.Security/locations/tasks`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/security/resource-manager/Microsoft.Security/Security/TasksAPI/SecurityTask.tsp#L15)
  - Scope: subscription scope
  - Resource instance path: `/subscriptions/{subscriptionId}/providers/Microsoft.Security/locations/{ascLocation}/tasks/{taskName}`
  - Operations:
    - [`getSubscriptionLevelTask`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/security/resource-manager/Microsoft.Security/Security/TasksAPI/SecurityTask.tsp#L81) — `GET` (read)
    - [`listByHomeRegion`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/security/resource-manager/Microsoft.Security/Security/TasksAPI/SecurityTask.tsp#L92) — `GET` (list)
    - [`updateSubscriptionLevelTaskState`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/security/resource-manager/Microsoft.Security/Security/TasksAPI/SecurityTask.tsp#L110) — `POST` (action)
- [`Microsoft.Security/locations/tasks`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/security/resource-manager/Microsoft.Security/Security/TasksAPI/SecurityTask.tsp#L15)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/locations/{ascLocation}/tasks/{taskName}`
  - Operations:
    - [`getResourceGroupLevelTask`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/security/resource-manager/Microsoft.Security/Security/TasksAPI/SecurityTask.tsp#L179) — `GET` (read)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/security/resource-manager/Microsoft.Security/Security/TasksAPI/SecurityTask.tsp#L189) — `GET` (list)
    - [`updateResourceGroupLevelTaskState`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/security/resource-manager/Microsoft.Security/Security/TasksAPI/SecurityTask.tsp#L206) — `POST` (action)
