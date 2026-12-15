# model-as-resource details

- Spec: `specification/storage/resource-manager/Microsoft.Storage/Storage`
- Source commit: `27731940fbefb9f976cc56b92e67d51983c471d6`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/model-as-resource`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261214_model-as-resource/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### MAR-EDF5D44066771C2C

**Operation:** [`Microsoft.Storage.DeletedAccountsOperationGroup.list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/storage/resource-manager/Microsoft.Storage/Storage/routes.tsp#L44)  
**Location:** [`specification/storage/resource-manager/Microsoft.Storage/Storage/routes.tsp:44:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/storage/resource-manager/Microsoft.Storage/Storage/routes.tsp#L44)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Storage/deletedAccounts`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.Storage/deletedAccounts`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-A6229B72C4A05451

**Operation:** [`Microsoft.Storage.StorageAccounts.listByStorageAccount`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L320)  
**Location:** [`specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp:320:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L320)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/privateLinkResources`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/privateLinkResources`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Storage/storageAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}`
  - Operations:
    - [`abortHierarchicalNamespaceMigration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L251) — `POST` (action)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L109) — `PUT` (createOrUpdate)
    - [`customerInitiatedMigration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L267) — `POST` (action)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L141) — `DELETE` (delete)
    - [`failover`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L211) — `POST` (action)
    - [`getProperties`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L92) — `GET` (read)
    - [`hierarchicalNamespaceMigration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L227) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L156) — `GET` (list)
    - [`listAccountSAS`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L185) — `POST` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L147) — `GET` (list)
    - [`listByStorageAccount`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L314) — `GET` (action)
    - [`listKeys`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L162) — `POST` (action)
    - [`listServiceSAS`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L198) — `POST` (action)
    - [`regenerateKey`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L174) — `POST` (action)
    - [`restoreBlobRanges`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L283) — `POST` (action)
    - [`revokeUserDelegationKeys`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L302) — `POST` (action)
    - [`storageTaskAssignmentsInstancesReportList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L327) — `GET` (action)
    - [`testProposedConnection`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/storage/resource-manager/Microsoft.Storage/Storage/BlobAccessPointConfiguration.tsp#L557) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L130) — `PATCH` (update)

### MAR-47F66895A95A0936

**Operation:** [`Microsoft.Storage.StorageAccounts.storageTaskAssignmentsInstancesReportList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L334)  
**Location:** [`specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp:334:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L334)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/reports`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/reports`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Storage/storageAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}`
  - Operations:
    - [`abortHierarchicalNamespaceMigration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L251) — `POST` (action)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L109) — `PUT` (createOrUpdate)
    - [`customerInitiatedMigration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L267) — `POST` (action)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L141) — `DELETE` (delete)
    - [`failover`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L211) — `POST` (action)
    - [`getProperties`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L92) — `GET` (read)
    - [`hierarchicalNamespaceMigration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L227) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L156) — `GET` (list)
    - [`listAccountSAS`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L185) — `POST` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L147) — `GET` (list)
    - [`listByStorageAccount`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L314) — `GET` (action)
    - [`listKeys`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L162) — `POST` (action)
    - [`listServiceSAS`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L198) — `POST` (action)
    - [`regenerateKey`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L174) — `POST` (action)
    - [`restoreBlobRanges`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L283) — `POST` (action)
    - [`revokeUserDelegationKeys`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L302) — `POST` (action)
    - [`storageTaskAssignmentsInstancesReportList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L327) — `GET` (action)
    - [`testProposedConnection`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/storage/resource-manager/Microsoft.Storage/Storage/BlobAccessPointConfiguration.tsp#L557) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L130) — `PATCH` (update)

### MAR-CFBCF781C610445B

**Operation:** [`Microsoft.Storage.StorageTaskAssignments.storageTaskAssignmentInstancesReportList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageTaskAssignment.tsp#L116)  
**Location:** [`specification/storage/resource-manager/Microsoft.Storage/Storage/StorageTaskAssignment.tsp:116:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageTaskAssignment.tsp#L116)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/storageTaskAssignments/{storageTaskAssignmentName}/reports`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/storageTaskAssignments/{storageTaskAssignmentName}/reports`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Storage/storageAccounts/storageTaskAssignments`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageTaskAssignment.tsp#L16)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/storageTaskAssignments/{storageTaskAssignmentName}`
  - Operations:
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageTaskAssignment.tsp#L37) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageTaskAssignment.tsp#L70) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageTaskAssignment.tsp#L31) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageTaskAssignment.tsp#L92) — `GET` (list)
    - [`stopAssignment`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageTaskAssignment.tsp#L136) — `POST` (action)
    - [`storageTaskAssignmentInstancesReportList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageTaskAssignment.tsp#L109) — `GET` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageTaskAssignment.tsp#L54) — `PATCH` (update)
