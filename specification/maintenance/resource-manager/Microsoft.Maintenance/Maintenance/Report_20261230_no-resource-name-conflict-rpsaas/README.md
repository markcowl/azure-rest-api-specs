# no-resource-name-conflict details

- Spec: `specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance`
- Source commit: `64f63169796b004ff32d546e12649097967dc565`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/no-resource-name-conflict`
- Operation correlation: `logical-name-and-path`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261230_no-resource-name-conflict-rpsaas/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Conflicts

### NRNC-2E99435B7C92

**Logical resource name:** `ApplyUpdate`  
**Diagnostic:** [`specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/ApplyUpdate.tsp:151:3`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/ApplyUpdate.tsp#L151)  
**Correlation:** `matched`  
**Recommendation (add-template-resource-name):** Give the operation set containing `getParent` a distinct logical resource name such as `ApplyUpdateResourceGroup`. Pass that name through the `ApplyParentUpdateOps.Read` invocation using its `OverrideResourceName` argument, or add a `ResourceName` parameter to the containing interface template `ApplyUpdates` and forward it consistently to every lifecycle/list operation for this resource.

**Evidence:**

- `getParent` is a `GET` read operation at [source](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/ApplyUpdate.tsp#L151).
- It is instantiated from `ApplyParentUpdateOps.Read`.
- It is declared in interface `ApplyUpdates` at [source](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/ApplyUpdate.tsp#L149).
- The conflicting operation resolves to `Microsoft.Maintenance/applyUpdates`.

**Conflicting resources and operations:**

- [`Microsoft.Maintenance/applyUpdates`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/ApplyUpdate.tsp#L17)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/{providerName}/{resourceGrandParentType}/{resourceGrandParentName}/{resourceParentType}/{resourceParentName}/{resourceType}/{resourceName}/providers/Microsoft.Maintenance/applyUpdates/{applyUpdateName}`
  - Operations:
    - [`getGrandParent`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/ApplyUpdate.tsp#L161) — `GET` (read)
- [`Microsoft.Maintenance/applyUpdates`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/ApplyUpdate.tsp#L17)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/{providerName}/{resourceParentType}/{resourceParentName}/{resourceType}/{resourceName}/providers/Microsoft.Maintenance/applyUpdates/{applyUpdateName}`
  - Operations:
    - [`getParent`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/ApplyUpdate.tsp#L151) — `GET` (read)
- [`Microsoft.Maintenance/applyUpdates`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/ApplyUpdate.tsp#L17)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/{providerName}/{resourceType}/{resourceName}/providers/Microsoft.Maintenance/applyUpdates/{applyUpdateName}`
  - Operations:
    - [`createOrUpdateOrCancel`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/ApplyUpdate.tsp#L225) — `PUT` (createOrUpdate)
    - [`get`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/ApplyUpdate.tsp#L215) — `GET` (read)

### NRNC-074B9D98E2E0

**Logical resource name:** `ApplyUpdate`  
**Diagnostic:** [`specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/ApplyUpdate.tsp:161:3`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/ApplyUpdate.tsp#L161)  
**Correlation:** `matched`  
**Recommendation (add-template-resource-name):** Give the operation set containing `getGrandParent` a distinct logical resource name such as `ApplyUpdateResourceGroup`. Pass that name through the `ApplyUpdateGrandParentOps.Read` invocation using its `OverrideResourceName` argument, or add a `ResourceName` parameter to the containing interface template `ApplyUpdates` and forward it consistently to every lifecycle/list operation for this resource.

**Evidence:**

- `getGrandParent` is a `GET` read operation at [source](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/ApplyUpdate.tsp#L161).
- It is instantiated from `ApplyUpdateGrandParentOps.Read`.
- It is declared in interface `ApplyUpdates` at [source](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/ApplyUpdate.tsp#L149).
- The conflicting operation resolves to `Microsoft.Maintenance/applyUpdates`.

**Conflicting resources and operations:**

- [`Microsoft.Maintenance/applyUpdates`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/ApplyUpdate.tsp#L17)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/{providerName}/{resourceGrandParentType}/{resourceGrandParentName}/{resourceParentType}/{resourceParentName}/{resourceType}/{resourceName}/providers/Microsoft.Maintenance/applyUpdates/{applyUpdateName}`
  - Operations:
    - [`getGrandParent`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/ApplyUpdate.tsp#L161) — `GET` (read)
- [`Microsoft.Maintenance/applyUpdates`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/ApplyUpdate.tsp#L17)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/{providerName}/{resourceParentType}/{resourceParentName}/{resourceType}/{resourceName}/providers/Microsoft.Maintenance/applyUpdates/{applyUpdateName}`
  - Operations:
    - [`getParent`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/ApplyUpdate.tsp#L151) — `GET` (read)
- [`Microsoft.Maintenance/applyUpdates`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/ApplyUpdate.tsp#L17)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/{providerName}/{resourceType}/{resourceName}/providers/Microsoft.Maintenance/applyUpdates/{applyUpdateName}`
  - Operations:
    - [`createOrUpdateOrCancel`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/ApplyUpdate.tsp#L225) — `PUT` (createOrUpdate)
    - [`get`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/ApplyUpdate.tsp#L215) — `GET` (read)

### NRNC-7D40CFCC667A

**Logical resource name:** `ConfigurationAssignment`  
**Diagnostic:** [`specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/ConfigurationAssignment.tsp:91:3`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/ConfigurationAssignment.tsp#L91)  
**Correlation:** `matched`  
**Recommendation (add-template-resource-name):** Give the operation set containing `getParent` a distinct logical resource name such as `ConfigurationAssignmentResourceGroup`. Pass that name through the `ConfigurationAssignmentOps.Read` invocation using its `OverrideResourceName` argument, or add a `ResourceName` parameter to the containing interface template `ConfigurationAssignments` and forward it consistently to every lifecycle/list operation for this resource.

**Evidence:**

- `getParent` is a `GET` read operation at [source](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/ConfigurationAssignment.tsp#L91).
- It is instantiated from `ConfigurationAssignmentOps.Read`.
- It is declared in interface `ConfigurationAssignments` at [source](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/ConfigurationAssignment.tsp#L88).
- The conflicting operation resolves to `Microsoft.Maintenance/configurationAssignments`.

**Conflicting resources and operations:**

- [`Microsoft.Maintenance/configurationAssignments`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/ConfigurationAssignment.tsp#L16)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/{providerName}/{resourceParentType}/{resourceParentName}/{resourceType}/{resourceName}/providers/Microsoft.Maintenance/configurationAssignments/{configurationAssignmentName}`
  - Operations:
    - [`createOrUpdateParent`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/ConfigurationAssignment.tsp#L101) — `PUT` (createOrUpdate)
    - [`deleteParent`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/ConfigurationAssignment.tsp#L111) — `DELETE` (delete)
    - [`getParent`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/ConfigurationAssignment.tsp#L91) — `GET` (read)
    - [`listParent`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/ConfigurationAssignment.tsp#L125) — `GET` (list)
- [`Microsoft.Maintenance/configurationAssignments`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/ConfigurationAssignment.tsp#L16)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/{providerName}/{resourceType}/{resourceName}/providers/Microsoft.Maintenance/configurationAssignments/{configurationAssignmentName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/ConfigurationAssignment.tsp#L191) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/ConfigurationAssignment.tsp#L201) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/ConfigurationAssignment.tsp#L181) — `GET` (read)
