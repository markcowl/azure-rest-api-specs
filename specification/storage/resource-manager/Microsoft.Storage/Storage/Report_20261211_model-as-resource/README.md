# model-as-resource details

- Spec: `specification/storage/resource-manager/Microsoft.Storage/Storage`
- Source commit: `9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/model-as-resource`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261211_model-as-resource/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### MAR-A2933629F90ED4AC

**Operation:** [`Microsoft.Storage.DeletedAccountsOperationGroup.list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/storage/resource-manager/Microsoft.Storage/Storage/routes.tsp#L42)  
**Location:** [`specification/storage/resource-manager/Microsoft.Storage/Storage/routes.tsp:42:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/storage/resource-manager/Microsoft.Storage/Storage/routes.tsp#L42)  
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

### MAR-E18504B3EEF60EAF

**Operation:** [`Microsoft.Storage.StorageAccounts.listByStorageAccount`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L302)  
**Location:** [`specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp:302:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L302)  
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

- [`Microsoft.Storage/storageAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}`
  - Operations:
    - [`abortHierarchicalNamespaceMigration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L238) — `POST` (action)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L107) — `PUT` (createOrUpdate)
    - [`customerInitiatedMigration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L253) — `POST` (action)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L137) — `DELETE` (delete)
    - [`failover`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L200) — `POST` (action)
    - [`getProperties`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L91) — `GET` (read)
    - [`hierarchicalNamespaceMigration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L215) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L150) — `GET` (list)
    - [`listAccountSAS`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L176) — `POST` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L142) — `GET` (list)
    - [`listByStorageAccount`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L297) — `GET` (action)
    - [`listKeys`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L155) — `POST` (action)
    - [`listServiceSAS`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L188) — `POST` (action)
    - [`regenerateKey`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L166) — `POST` (action)
    - [`restoreBlobRanges`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L268) — `POST` (action)
    - [`revokeUserDelegationKeys`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L286) — `POST` (action)
    - [`storageTaskAssignmentsInstancesReportList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L309) — `GET` (action)
    - [`testProposedConnection`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/storage/resource-manager/Microsoft.Storage/Storage/BlobAccessPointConfiguration.tsp#L557) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L127) — `PATCH` (update)

### MAR-481270A00E7B61E0

**Operation:** [`Microsoft.Storage.StorageAccounts.storageTaskAssignmentsInstancesReportList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L315)  
**Location:** [`specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp:315:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L315)  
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

- [`Microsoft.Storage/storageAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}`
  - Operations:
    - [`abortHierarchicalNamespaceMigration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L238) — `POST` (action)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L107) — `PUT` (createOrUpdate)
    - [`customerInitiatedMigration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L253) — `POST` (action)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L137) — `DELETE` (delete)
    - [`failover`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L200) — `POST` (action)
    - [`getProperties`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L91) — `GET` (read)
    - [`hierarchicalNamespaceMigration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L215) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L150) — `GET` (list)
    - [`listAccountSAS`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L176) — `POST` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L142) — `GET` (list)
    - [`listByStorageAccount`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L297) — `GET` (action)
    - [`listKeys`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L155) — `POST` (action)
    - [`listServiceSAS`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L188) — `POST` (action)
    - [`regenerateKey`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L166) — `POST` (action)
    - [`restoreBlobRanges`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L268) — `POST` (action)
    - [`revokeUserDelegationKeys`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L286) — `POST` (action)
    - [`storageTaskAssignmentsInstancesReportList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L309) — `GET` (action)
    - [`testProposedConnection`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/storage/resource-manager/Microsoft.Storage/Storage/BlobAccessPointConfiguration.tsp#L557) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageAccount.tsp#L127) — `PATCH` (update)

### MAR-0AF4F2C30DF4DB19

**Operation:** [`Microsoft.Storage.StorageTaskAssignments.storageTaskAssignmentInstancesReportList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageTaskAssignment.tsp#L110)  
**Location:** [`specification/storage/resource-manager/Microsoft.Storage/Storage/StorageTaskAssignment.tsp:110:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageTaskAssignment.tsp#L110)  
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

- [`Microsoft.Storage/storageAccounts/storageTaskAssignments`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageTaskAssignment.tsp#L16)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/storageTaskAssignments/{storageTaskAssignmentName}`
  - Operations:
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageTaskAssignment.tsp#L36) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageTaskAssignment.tsp#L67) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageTaskAssignment.tsp#L31) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageTaskAssignment.tsp#L88) — `GET` (list)
    - [`stopAssignment`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageTaskAssignment.tsp#L130) — `POST` (action)
    - [`storageTaskAssignmentInstancesReportList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageTaskAssignment.tsp#L104) — `GET` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageTaskAssignment.tsp#L52) — `PATCH` (update)
