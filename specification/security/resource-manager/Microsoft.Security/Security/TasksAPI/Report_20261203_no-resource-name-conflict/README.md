# no-resource-name-conflict details

- Spec: `specification/security/resource-manager/Microsoft.Security/Security/TasksAPI`
- Source commit: `5b9885a4607421359d9ee65968e7f632f8b7cb3d`
- [Aggregate report](../../../../../../../documentation/typespec-arm-resource-data/Report_20261203_no-resource-name-conflict/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Conflicts

### NRNC-426C67E097B2

**Logical resource name:** `LocationsTasks`  
**Diagnostic:** [`specification/security/resource-manager/Microsoft.Security/Security/TasksAPI/SecurityTask.tsp:174:3`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/security/resource-manager/Microsoft.Security/Security/TasksAPI/SecurityTask.tsp#L174)  
**Correlation:** `matched`  
**Recommendation (add-template-resource-name):** Give the operation set containing `getResourceGroupLevelTask` a distinct logical resource name such as `LocationsTasksResourceGroup`. Pass that name through the `TaskOps.Read` invocation using its `OverrideResourceName` argument, or add a `ResourceName` parameter to the containing interface template `Tasks` and forward it consistently to every lifecycle/list operation for this resource.
**Implementation group:** `NRNC-GROUP-21A9042210CC`  
**Change safety:** `design-judgment` - The change affects a shared interface/template or resource grouping and requires review of all operations instantiated from it.

**Evidence:**

- `getResourceGroupLevelTask` is a `GET` read operation at [source](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/security/resource-manager/Microsoft.Security/Security/TasksAPI/SecurityTask.tsp#L174).
- It is instantiated from `TaskOps.Read`.
- It is declared in interface `Tasks` at [source](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/security/resource-manager/Microsoft.Security/Security/TasksAPI/SecurityTask.tsp#L172).
- The conflicting operation resolves to `Microsoft.Security/locations/tasks`.

**Conflicting resources and operations:**

- [`Microsoft.Security/locations/tasks`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/security/resource-manager/Microsoft.Security/Security/TasksAPI/SecurityTask.tsp#L15)
  - Scope: subscription scope
  - Resource instance path: `/subscriptions/{subscriptionId}/providers/Microsoft.Security/locations/{ascLocation}/tasks/{taskName}`
  - Operations:
    - [`getSubscriptionLevelTask`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/security/resource-manager/Microsoft.Security/Security/TasksAPI/SecurityTask.tsp#L81) — `GET` (read)
    - [`listByHomeRegion`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/security/resource-manager/Microsoft.Security/Security/TasksAPI/SecurityTask.tsp#L90) — `GET` (list)
    - [`updateSubscriptionLevelTaskState`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/security/resource-manager/Microsoft.Security/Security/TasksAPI/SecurityTask.tsp#L107) — `POST` (action)
- [`Microsoft.Security/locations/tasks`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/security/resource-manager/Microsoft.Security/Security/TasksAPI/SecurityTask.tsp#L15)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/locations/{ascLocation}/tasks/{taskName}`
  - Operations:
    - [`getResourceGroupLevelTask`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/security/resource-manager/Microsoft.Security/Security/TasksAPI/SecurityTask.tsp#L174) — `GET` (read)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/security/resource-manager/Microsoft.Security/Security/TasksAPI/SecurityTask.tsp#L182) — `GET` (list)
    - [`updateResourceGroupLevelTaskState`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/security/resource-manager/Microsoft.Security/Security/TasksAPI/SecurityTask.tsp#L198) — `POST` (action)
**Expected wire/API invariants:**

- Preserve every existing HTTP route and API version.
- Preserve request and response schemas, status codes, and long-running-operation behavior.
- Preserve each operation's existing HTTP verb; change only logical ARM resource naming or grouping metadata.

**Targeted validation:**

- `pnpm exec tsp compile "specification/security/resource-manager/Microsoft.Security/Security/TasksAPI/main.tsp" --no-emit`
- `node eng/tools/typespec-arm-resource-data/cmd/typespec-arm-resource-data.js --project "specification/security/resource-manager/Microsoft.Security/Security/TasksAPI" --source-ref 5b9885a4607421359d9ee65968e7f632f8b7cb3d --tool-source-commit 45c0afe6a7ea98e18f69cce8264e5927f1ef6e94 --report-directory Report_20261203_no-resource-name-conflict --timeout 300`
