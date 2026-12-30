# no-resource-name-conflict details

- Spec: `specification/sql/resource-manager/Microsoft.Sql/SQL`
- Source commit: `8d01d9039a4cdac41a988fadce162e867e461248`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/no-resource-name-conflict`
- Operation correlation: `logical-name-and-path`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261230_no-resource-name-conflict-main/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Conflicts

### NRNC-7B416D50E18C

**Logical resource name:** `ManagedBackupShortTermRetentionPolicy`  
**Diagnostic:** [`specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabaseFromDroppedManagedInstanceBackupShortTermRetentionPolicies.tsp:41:3`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabaseFromDroppedManagedInstanceBackupShortTermRetentionPolicies.tsp#L41)  
**Correlation:** `matched`  
**Recommendation (add-template-resource-name):** Give the operation set containing `get` a distinct logical resource name such as `ManagedBackupShortTermRetentionPolicySubscription`. Pass that name through the `ManagedDatabaseFromDroppedManagedInstanceBackupShortTermRetentionPolicyOps.Read` invocation using its `OverrideResourceName` argument, or add a `ResourceName` parameter to the containing interface template `ManagedDatabaseFromDroppedManagedInstanceBackupShortTermRetentionPolicies` and forward it consistently to every lifecycle/list operation for this resource.

**Evidence:**

- `get` is a `GET` read operation at [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabaseFromDroppedManagedInstanceBackupShortTermRetentionPolicies.tsp#L41).
- It is instantiated from `ManagedDatabaseFromDroppedManagedInstanceBackupShortTermRetentionPolicyOps.Read`.
- It is declared in interface `ManagedDatabaseFromDroppedManagedInstanceBackupShortTermRetentionPolicies` at [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabaseFromDroppedManagedInstanceBackupShortTermRetentionPolicies.tsp#L31).
- The conflicting operation resolves to `Microsoft.Sql/locations/restorableDroppedManagedInstances/restorableDroppedManagedDatabases/backupShortTermRetentionPolicies`.

**Conflicting resources and operations:**

- [`Microsoft.Sql/locations/restorableDroppedManagedInstances/restorableDroppedManagedDatabases/backupShortTermRetentionPolicies`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedBackupShortTermRetentionPolicy.tsp#L14)
  - Scope: subscription scope
  - Resource instance path: `/subscriptions/{subscriptionId}/providers/Microsoft.Sql/locations/{locationName}/restorableDroppedManagedInstances/{restorableDroppedManagedInstanceId}/restorableDroppedManagedDatabases/{restorableDroppedDatabaseId}/backupShortTermRetentionPolicies/{policyName}`
  - Operations:
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabaseFromDroppedManagedInstanceBackupShortTermRetentionPolicies.tsp#L41) — `GET` (read)
    - [`listByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedBackupShortTermRetentionPolicy.tsp#L90) — `GET` (list)
    - [`listByRestorableDroppedManagedDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabaseFromDroppedManagedInstanceBackupShortTermRetentionPolicies.tsp#L44) — `GET` (list)
- [`Microsoft.Sql/managedInstances/databases/backupShortTermRetentionPolicies`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedBackupShortTermRetentionPolicy.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/databases/{databaseName}/backupShortTermRetentionPolicies/{policyName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedBackupShortTermRetentionPolicy.tsp#L69) — `PUT` (createOrUpdate)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedBackupShortTermRetentionPolicy.tsp#L64) — `GET` (read)
    - [`listByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedBackupShortTermRetentionPolicy.tsp#L90) — `GET` (list)
    - [`listByRestorableDroppedManagedDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabaseFromDroppedManagedInstanceBackupShortTermRetentionPolicies.tsp#L44) — `GET` (list)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedBackupShortTermRetentionPolicy.tsp#L81) — `PATCH` (update)
