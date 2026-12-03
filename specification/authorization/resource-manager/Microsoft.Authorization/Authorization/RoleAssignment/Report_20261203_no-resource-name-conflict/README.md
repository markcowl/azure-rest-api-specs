# no-resource-name-conflict details

- Spec: `specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleAssignment`
- Source commit: `5b9885a4607421359d9ee65968e7f632f8b7cb3d`
- [Aggregate report](../../../../../../../documentation/typespec-arm-resource-data/Report_20261203_no-resource-name-conflict/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Conflicts

### NRNC-0E22E0B715C8

**Logical resource name:** `RoleAssignment`  
**Diagnostic:** [`specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleAssignment/RoleAssignment.tsp:153:3`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleAssignment/RoleAssignment.tsp#L153)  
**Correlation:** `matched`  
**Recommendation (add-template-resource-name):** Give the operation set containing `get` a distinct logical resource name such as `RoleAssignmentRoleAssignments`. Pass that name through the `RoleAssignmentQuerysOps.Read` invocation using its `OverrideResourceName` argument, or add a `ResourceName` parameter to the containing interface template `RoleAssignments` and forward it consistently to every lifecycle/list operation for this resource.
**Implementation group:** `NRNC-GROUP-B4C1F298545C`  
**Change safety:** `design-judgment` - The change affects a shared interface/template or resource grouping and requires review of all operations instantiated from it.

**Evidence:**

- `get` is a `GET` read operation at [source](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleAssignment/RoleAssignment.tsp#L153).
- It is instantiated from `RoleAssignmentQuerysOps.Read`.
- It is declared in interface `RoleAssignments` at [source](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleAssignment/RoleAssignment.tsp#L151).
- The conflicting operation resolves to `Microsoft.Authorization/roleAssignments`.

**Conflicting resources and operations:**

- [`untyped resource`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleAssignment/RoleAssignment.tsp#L13)
  - Scope: custom scope
  - Resource instance path: `/{roleAssignmentId}`
  - Operations:
    - [`createById`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleAssignment/RoleAssignment.tsp#L306) — `PUT` (createOrUpdate)
    - [`deleteById`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleAssignment/RoleAssignment.tsp#L315) — `DELETE` (delete)
    - [`getById`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleAssignment/RoleAssignment.tsp#L291) — `GET` (read)
- [`Microsoft.Authorization/roleAssignments`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleAssignment/RoleAssignment.tsp#L13)
  - Scope: tenant or provider scope
  - Resource instance path: `/{scope}/providers/Microsoft.Authorization/roleAssignments/{roleAssignmentName}`
  - Operations:
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleAssignment/RoleAssignment.tsp#L158) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleAssignment/RoleAssignment.tsp#L166) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleAssignment/RoleAssignment.tsp#L153) — `GET` (read)
    - [`listForScope`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleAssignment/RoleAssignment.tsp#L175) — `GET` (list)
**Expected wire/API invariants:**

- Preserve every existing HTTP route and API version.
- Preserve request and response schemas, status codes, and long-running-operation behavior.
- Preserve each operation's existing HTTP verb; change only logical ARM resource naming or grouping metadata.

**Targeted validation:**

- `pnpm exec tsp compile "specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleAssignment/main.tsp" --no-emit`
- `node eng/tools/typespec-arm-resource-data/cmd/typespec-arm-resource-data.js --project "specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleAssignment" --source-ref 5b9885a4607421359d9ee65968e7f632f8b7cb3d --tool-source-commit 45c0afe6a7ea98e18f69cce8264e5927f1ef6e94 --report-directory Report_20261203_no-resource-name-conflict --timeout 300`
