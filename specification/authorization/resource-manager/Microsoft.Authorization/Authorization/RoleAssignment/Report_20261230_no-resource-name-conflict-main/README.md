# no-resource-name-conflict details

- Spec: `specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleAssignment`
- Source commit: `8d01d9039a4cdac41a988fadce162e867e461248`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/no-resource-name-conflict`
- Operation correlation: `logical-name-and-path`
- [Aggregate report](../../../../../../../documentation/typespec-arm-resource-data/Report_20261230_no-resource-name-conflict-main/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Conflicts

### NRNC-40D733F7C03F

**Logical resource name:** `RoleAssignment`  
**Diagnostic:** [`specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleAssignment/RoleAssignment.tsp:154:3`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleAssignment/RoleAssignment.tsp#L154)  
**Correlation:** `matched`  
**Recommendation (add-template-resource-name):** Give the operation set containing `get` a distinct logical resource name such as `RoleAssignmentRoleAssignments`. Pass that name through the `RoleAssignmentQuerysOps.Read` invocation using its `OverrideResourceName` argument, or add a `ResourceName` parameter to the containing interface template `RoleAssignments` and forward it consistently to every lifecycle/list operation for this resource.

**Evidence:**

- `get` is a `GET` read operation at [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleAssignment/RoleAssignment.tsp#L154).
- It is instantiated from `RoleAssignmentQuerysOps.Read`.
- It is declared in interface `RoleAssignments` at [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleAssignment/RoleAssignment.tsp#L152).
- The conflicting operation resolves to `Microsoft.Authorization/roleAssignments`.

**Conflicting resources and operations:**

- [`untyped resource`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleAssignment/RoleAssignment.tsp#L13)
  - Scope: custom scope
  - Resource instance path: `/{roleAssignmentId}`
  - Operations:
    - [`createById`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleAssignment/RoleAssignment.tsp#L309) — `PUT` (createOrUpdate)
    - [`deleteById`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleAssignment/RoleAssignment.tsp#L321) — `DELETE` (delete)
    - [`getById`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleAssignment/RoleAssignment.tsp#L293) — `GET` (read)
- [`Microsoft.Authorization/roleAssignments`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleAssignment/RoleAssignment.tsp#L13)
  - Scope: tenant or provider scope
  - Resource instance path: `/{scope}/providers/Microsoft.Authorization/roleAssignments/{roleAssignmentName}`
  - Operations:
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleAssignment/RoleAssignment.tsp#L159) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleAssignment/RoleAssignment.tsp#L168) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleAssignment/RoleAssignment.tsp#L154) — `GET` (read)
    - [`listForScope`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleAssignment/RoleAssignment.tsp#L177) — `GET` (list)
