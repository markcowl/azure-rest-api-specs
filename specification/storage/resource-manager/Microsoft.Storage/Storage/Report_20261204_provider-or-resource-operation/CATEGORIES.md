# Categorized ARM operation findings

- Spec: `specification/storage/resource-manager/Microsoft.Storage/Storage`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Wrong resource (3)

### AUDIT-0799E6D800B10759 — Wrong resource

**Operation:** [`Microsoft.Storage.BlobServices.blobContainersList`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/storage/resource-manager/Microsoft.Storage/Storage/BlobServiceProperties.tsp#L66)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/blobServices/default/containers`  
**Origin:** Supplementary potential finding; not emitted by the rule  
**Recommended fix:** Review whether the operation should be associated with child resource `BlobContainer` instead of parent `BlobServiceProperties`; if so, use the child resource in the appropriate ARM operation decorator or template.

**Evidence:**

- Currently associated resource: `BlobServiceProperties` (`Microsoft.Storage/storageAccounts/blobServices`).
- Matching registered resource: `BlobContainer` (`Microsoft.Storage/storageAccounts/blobServices/containers`); https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/storage/resource-manager/Microsoft.Storage/Storage/BlobContainer.tsp#L14
- Current operation category: `action`; route suggests `list`.
- Successful response 200 body: `Microsoft.Storage.ListContainerItems` (resource-list).

### AUDIT-D7B0EC245426BFA0 — Wrong resource

**Operation:** [`Microsoft.Storage.FileServices.fileSharesList`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/storage/resource-manager/Microsoft.Storage/Storage/FileServiceProperties.tsp#L67)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/fileServices/default/shares`  
**Origin:** Supplementary potential finding; not emitted by the rule  
**Recommended fix:** Review whether the operation should be associated with child resource `FileShare` instead of parent `FileServiceProperties`; if so, use the child resource in the appropriate ARM operation decorator or template.

**Evidence:**

- Currently associated resource: `FileServiceProperties` (`Microsoft.Storage/storageAccounts/fileServices`).
- Matching registered resource: `FileShare` (`Microsoft.Storage/storageAccounts/fileServices/shares`); https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/storage/resource-manager/Microsoft.Storage/Storage/FileShare.tsp#L14
- Current operation category: `action`; route suggests `list`.
- Successful response 200 body: `Microsoft.Storage.FileShareItems` (resource-list).

### AUDIT-4AF578E639D466F1 — Wrong resource

**Operation:** [`Microsoft.Storage.QueueServices.queueList`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/storage/resource-manager/Microsoft.Storage/Storage/QueueServiceProperties.tsp#L59)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/queueServices/default/queues`  
**Origin:** Supplementary potential finding; not emitted by the rule  
**Recommended fix:** Review whether the operation should be associated with child resource `StorageQueue` instead of parent `QueueServiceProperties`; if so, use the child resource in the appropriate ARM operation decorator or template.

**Evidence:**

- Currently associated resource: `QueueServiceProperties` (`Microsoft.Storage/storageAccounts/queueServices`).
- Matching registered resource: `StorageQueue` (`Microsoft.Storage/storageAccounts/queueServices/queues`); https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageQueue.tsp#L15
- Current operation category: `action`; route suggests `list`.
- Successful response 200 body: `Microsoft.Storage.ListQueueResource` (resource-list).

## Wrong operation decorator (3)

### AUDIT-0799E6D800B10759 — Wrong operation decorator

**Operation:** [`Microsoft.Storage.BlobServices.blobContainersList`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/storage/resource-manager/Microsoft.Storage/Storage/BlobServiceProperties.tsp#L66)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/blobServices/default/containers`  
**Origin:** Supplementary potential finding; not emitted by the rule  
**Recommended fix:** Review the intended semantics and use `@armResourceList` or the corresponding template for `BlobContainer` rather than the current `action` classification.

**Evidence:**

- Currently associated resource: `BlobServiceProperties` (`Microsoft.Storage/storageAccounts/blobServices`).
- Matching registered resource: `BlobContainer` (`Microsoft.Storage/storageAccounts/blobServices/containers`); https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/storage/resource-manager/Microsoft.Storage/Storage/BlobContainer.tsp#L14
- Current operation category: `action`; route suggests `list`.
- Successful response 200 body: `Microsoft.Storage.ListContainerItems` (resource-list).

### AUDIT-D7B0EC245426BFA0 — Wrong operation decorator

**Operation:** [`Microsoft.Storage.FileServices.fileSharesList`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/storage/resource-manager/Microsoft.Storage/Storage/FileServiceProperties.tsp#L67)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/fileServices/default/shares`  
**Origin:** Supplementary potential finding; not emitted by the rule  
**Recommended fix:** Review the intended semantics and use `@armResourceList` or the corresponding template for `FileShare` rather than the current `action` classification.

**Evidence:**

- Currently associated resource: `FileServiceProperties` (`Microsoft.Storage/storageAccounts/fileServices`).
- Matching registered resource: `FileShare` (`Microsoft.Storage/storageAccounts/fileServices/shares`); https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/storage/resource-manager/Microsoft.Storage/Storage/FileShare.tsp#L14
- Current operation category: `action`; route suggests `list`.
- Successful response 200 body: `Microsoft.Storage.FileShareItems` (resource-list).

### AUDIT-4AF578E639D466F1 — Wrong operation decorator

**Operation:** [`Microsoft.Storage.QueueServices.queueList`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/storage/resource-manager/Microsoft.Storage/Storage/QueueServiceProperties.tsp#L59)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/queueServices/default/queues`  
**Origin:** Supplementary potential finding; not emitted by the rule  
**Recommended fix:** Review the intended semantics and use `@armResourceList` or the corresponding template for `StorageQueue` rather than the current `action` classification.

**Evidence:**

- Currently associated resource: `QueueServiceProperties` (`Microsoft.Storage/storageAccounts/queueServices`).
- Matching registered resource: `StorageQueue` (`Microsoft.Storage/storageAccounts/queueServices/queues`); https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/storage/resource-manager/Microsoft.Storage/Storage/StorageQueue.tsp#L15
- Current operation category: `action`; route suggests `list`.
- Successful response 200 body: `Microsoft.Storage.ListQueueResource` (resource-list).
