# PORO violations: storage › Microsoft.Storage/Storage

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [storage › Microsoft.Storage/Storage](../specs/storage__resource-manager__Microsoft.Storage__Storage.md)

## No change to Bicep types (6)

- [AUDIT-9BE7EFEFFCCD5E3D](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/storage/resource-manager/Microsoft.Storage/Storage/BlobServiceProperties.tsp#L69) `wrong-resource` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/blobServices/default/containers` — `blobContainersList`
  - GET on a collection path; Bicep types do not use collection operations.
- [AUDIT-9BE7EFEFFCCD5E3D](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/storage/resource-manager/Microsoft.Storage/Storage/BlobServiceProperties.tsp#L69) `wrong-operation-decorator` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/blobServices/default/containers` — `blobContainersList`
  - GET on a collection path; Bicep types do not use collection operations.
- [AUDIT-F3A6D95050BDFFD8](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/storage/resource-manager/Microsoft.Storage/Storage/FileServiceProperties.tsp#L70) `wrong-resource` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/fileServices/default/shares` — `fileSharesList`
  - GET on a collection path; Bicep types do not use collection operations.
- [AUDIT-F3A6D95050BDFFD8](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/storage/resource-manager/Microsoft.Storage/Storage/FileServiceProperties.tsp#L70) `wrong-operation-decorator` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/fileServices/default/shares` — `fileSharesList`
  - GET on a collection path; Bicep types do not use collection operations.
- [AUDIT-0A5B75397542685E](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/storage/resource-manager/Microsoft.Storage/Storage/QueueServiceProperties.tsp#L62) `wrong-resource` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/queueServices/default/queues` — `queueList`
  - GET on a collection path; Bicep types do not use collection operations.
- [AUDIT-0A5B75397542685E](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/storage/resource-manager/Microsoft.Storage/Storage/QueueServiceProperties.tsp#L62) `wrong-operation-decorator` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/queueServices/default/queues` — `queueList`
  - GET on a collection path; Bicep types do not use collection operations.
