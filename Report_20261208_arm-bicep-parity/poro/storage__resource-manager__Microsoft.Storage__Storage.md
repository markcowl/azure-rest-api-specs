# PORO violations: storage › Microsoft.Storage/Storage

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [storage › Microsoft.Storage/Storage](../specs/storage__resource-manager__Microsoft.Storage__Storage.md)

## No change to Bicep types (6)

- [AUDIT-A52F8C317DCFC088](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/storage/resource-manager/Microsoft.Storage/Storage/BlobServiceProperties.tsp#L66) `wrong-resource` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/blobServices/default/containers` — `blobContainersList`
  - GET on a collection path; Bicep types do not use collection operations.
- [AUDIT-A52F8C317DCFC088](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/storage/resource-manager/Microsoft.Storage/Storage/BlobServiceProperties.tsp#L66) `wrong-operation-decorator` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/blobServices/default/containers` — `blobContainersList`
  - GET on a collection path; Bicep types do not use collection operations.
- [AUDIT-7BBABB3DDB33F893](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/storage/resource-manager/Microsoft.Storage/Storage/FileServiceProperties.tsp#L67) `wrong-resource` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/fileServices/default/shares` — `fileSharesList`
  - GET on a collection path; Bicep types do not use collection operations.
- [AUDIT-7BBABB3DDB33F893](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/storage/resource-manager/Microsoft.Storage/Storage/FileServiceProperties.tsp#L67) `wrong-operation-decorator` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/fileServices/default/shares` — `fileSharesList`
  - GET on a collection path; Bicep types do not use collection operations.
- [AUDIT-1D13023E1BEFAD3C](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/storage/resource-manager/Microsoft.Storage/Storage/QueueServiceProperties.tsp#L59) `wrong-resource` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/queueServices/default/queues` — `queueList`
  - GET on a collection path; Bicep types do not use collection operations.
- [AUDIT-1D13023E1BEFAD3C](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/storage/resource-manager/Microsoft.Storage/Storage/QueueServiceProperties.tsp#L59) `wrong-operation-decorator` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/queueServices/default/queues` — `queueList`
  - GET on a collection path; Bicep types do not use collection operations.
