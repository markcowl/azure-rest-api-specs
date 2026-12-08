# Categorized ARM operation findings

- Spec: `specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## No operation decorator (3)

### PORO-F5C7122FD1DEF6C1 — No operation decorator

**Operation:** [`Microsoft.DocumentDB.DatabaseAccounts.createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/DatabaseAccountGetResults.tsp#L58)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}`  
**Origin:** [Rule diagnostic](README.md#poro-f5c7122fd1def6c1)  
**Diagnostic:** This createOrUpdate operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Associate this operation with `DatabaseAccountGetResults` using `@armResourceCreateOrUpdate` or a matching template. Confirm the intended lifecycle or action semantics before changing it.

**Evidence:**

- The instance route matches registered resource `DatabaseAccountGetResults` (`Microsoft.DocumentDB/databaseAccounts`).
- Registered resource: https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/DatabaseAccountGetResults.tsp#L13

### PORO-95581ECD67966525 — No operation decorator

**Operation:** [`Microsoft.DocumentDB.NotebookWorkspaces.createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/NotebookWorkspace.tsp#L43)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/notebookWorkspaces/{notebookWorkspaceName}`  
**Origin:** [Rule diagnostic](README.md#poro-95581ecd67966525)  
**Diagnostic:** This createOrUpdate operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Associate this operation with `NotebookWorkspace` using `@armResourceCreateOrUpdate` or a matching template. Confirm the intended lifecycle or action semantics before changing it.

**Evidence:**

- The instance route matches registered resource `NotebookWorkspace` (`Microsoft.DocumentDB/databaseAccounts/notebookWorkspaces`).
- Registered resource: https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/NotebookWorkspace.tsp#L14

### PORO-9ABBF8788D7144D3 — No operation decorator

**Operation:** [`Microsoft.DocumentDB.SoftDeletedDatabaseAccounts.listByLocation`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L321)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.DocumentDB/locations/{location}/softDeletedDatabaseAccounts`  
**Origin:** [Rule diagnostic](README.md#poro-9abbf8788d7144d3)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Associate this operation with `LocationGetResult` using `@armResourceAction` or a matching template. Confirm the intended lifecycle or action semantics before changing it.

**Evidence:**

- The action route matches registered resource `LocationGetResult` (`Microsoft.DocumentDB/locations`).
- Registered resource: https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/LocationGetResult.tsp#L13

## Needs review (13)

### PORO-37E4DFBE8DABEA09 — Needs review

**Operation:** [`Microsoft.DocumentDB.DatabaseAccountsOperationGroup.checkNameExists`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/routes.tsp#L23)  
**HTTP:** `HEAD /providers/Microsoft.DocumentDB/databaseAccountNames/{accountName}`  
**Origin:** [Rule diagnostic](README.md#poro-37e4dfbe8dabea09)  
**Diagnostic:** This checkExistence operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.

### PORO-D56A740BC6728C3C — Needs review

**Operation:** [`Microsoft.DocumentDB.SoftDeletedDatabaseAccounts.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L292)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/locations/{location}/softDeletedDatabaseAccounts/{accountName}`  
**Origin:** [Rule diagnostic](README.md#poro-d56a740bc6728c3c)  
**Diagnostic:** This read operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Microsoft.DocumentDB.SoftDeletedDatabaseAccountGetResult` (resource).

### PORO-19A7C4333EFC01A5 — Needs review

**Operation:** [`Microsoft.DocumentDB.SoftDeletedDatabaseAccounts.listByResourceGroupAndLocation`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L337)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/locations/{location}/softDeletedDatabaseAccounts`  
**Origin:** [Rule diagnostic](README.md#poro-19a7c4333efc01a5)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Microsoft.DocumentDB.SoftDeletedDatabaseAccountsListResult` (resource-list).

### PORO-4E0F5082E714F1A8 — Needs review

**Operation:** [`Microsoft.DocumentDB.SoftDeletedDatabaseAccounts.restore`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L353)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/locations/{location}/softDeletedDatabaseAccounts/{accountName}?softDeleteActionKind=RestoreSoftDeletedResource`  
**Origin:** [Rule diagnostic](README.md#poro-4e0f5082e714f1a8)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.

### PORO-F4CD299CE4747249 — Needs review

**Operation:** [`Microsoft.DocumentDB.SoftDeletedDatabaseAccounts.purge`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L386)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/locations/{location}/softDeletedDatabaseAccounts/{accountName}?softDeleteActionKind=PermanentDeleteResource`  
**Origin:** [Rule diagnostic](README.md#poro-f4cd299ce4747249)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.

### PORO-84A48AF44F52BDB0 — Needs review

**Operation:** [`Microsoft.DocumentDB.SoftDeletedSqlDatabases.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L428)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/locations/{location}/softDeletedDatabaseAccounts/{accountName}/softDeletedSqlDatabases/{databaseName}`  
**Origin:** [Rule diagnostic](README.md#poro-84a48af44f52bdb0)  
**Diagnostic:** This read operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Microsoft.DocumentDB.SoftDeletedSqlDatabaseGetResult` (resource).

### PORO-1C60FE5657C526FD — Needs review

**Operation:** [`Microsoft.DocumentDB.SoftDeletedSqlDatabases.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L461)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/locations/{location}/softDeletedDatabaseAccounts/{accountName}/softDeletedSqlDatabases`  
**Origin:** [Rule diagnostic](README.md#poro-1c60fe5657c526fd)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Microsoft.DocumentDB.SoftDeletedSqlDatabasesListResult` (resource-list).

### PORO-997BF3A271867D99 — Needs review

**Operation:** [`Microsoft.DocumentDB.SoftDeletedSqlDatabases.restore`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L486)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/locations/{location}/softDeletedDatabaseAccounts/{accountName}/softDeletedSqlDatabases/{databaseName}?softDeleteActionKind=RestoreSoftDeletedResource`  
**Origin:** [Rule diagnostic](README.md#poro-997bf3a271867d99)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.

### PORO-5E602A93812544F6 — Needs review

**Operation:** [`Microsoft.DocumentDB.SoftDeletedSqlDatabases.purge`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L526)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/locations/{location}/softDeletedDatabaseAccounts/{accountName}/softDeletedSqlDatabases/{databaseName}?softDeleteActionKind=PermanentDeleteResource`  
**Origin:** [Rule diagnostic](README.md#poro-5e602a93812544f6)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.

### PORO-03FB479374E2F682 — Needs review

**Operation:** [`Microsoft.DocumentDB.SoftDeletedSqlContainers.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L575)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/locations/{location}/softDeletedDatabaseAccounts/{accountName}/softDeletedSqlDatabases/{databaseName}/softDeletedSqlContainers/{containerName}`  
**Origin:** [Rule diagnostic](README.md#poro-03fb479374e2f682)  
**Diagnostic:** This read operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Microsoft.DocumentDB.SoftDeletedSqlContainerGetResult` (resource).

### PORO-FEF2E7567DE77976 — Needs review

**Operation:** [`Microsoft.DocumentDB.SoftDeletedSqlContainers.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L615)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/locations/{location}/softDeletedDatabaseAccounts/{accountName}/softDeletedSqlDatabases/{databaseName}/softDeletedSqlContainers`  
**Origin:** [Rule diagnostic](README.md#poro-fef2e7567de77976)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Microsoft.DocumentDB.SoftDeletedSqlContainersListResult` (resource-list).

### PORO-E8DCE05B1085CB8B — Needs review

**Operation:** [`Microsoft.DocumentDB.SoftDeletedSqlContainers.restore`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L647)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/locations/{location}/softDeletedDatabaseAccounts/{accountName}/softDeletedSqlDatabases/{databaseName}/softDeletedSqlContainers/{containerName}?softDeleteActionKind=RestoreSoftDeletedResource`  
**Origin:** [Rule diagnostic](README.md#poro-e8dce05b1085cb8b)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.

### PORO-0DCF30A9C02EEFF4 — Needs review

**Operation:** [`Microsoft.DocumentDB.SoftDeletedSqlContainers.purge`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L694)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/locations/{location}/softDeletedDatabaseAccounts/{accountName}/softDeletedSqlDatabases/{databaseName}/softDeletedSqlContainers/{containerName}?softDeleteActionKind=PermanentDeleteResource`  
**Origin:** [Rule diagnostic](README.md#poro-0dcf30a9c02eeff4)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
