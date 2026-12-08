# Categorized ARM operation findings

- Spec: `specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Unregistered resource (18)

### PORO-BF3048AA1DE5B322 — Unregistered resource

**Operation:** [`Microsoft.Kusto.Databases.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L53)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}`  
**Origin:** [Rule diagnostic](README.md#poro-bf3048aa1de5b322)  
**Diagnostic:** The resource "Database" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `Database` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `Database` is not registered.

### PORO-E33E191121FA71E3 — Unregistered resource

**Operation:** [`Microsoft.Kusto.Databases.createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L61)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}`  
**Origin:** [Rule diagnostic](README.md#poro-e33e191121fa71e3)  
**Diagnostic:** The resource "Database" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `Database` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `Database` is not registered.

### PORO-9B73CCA8BDBA3251 — Unregistered resource

**Operation:** [`Microsoft.Kusto.Databases.update`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L90)  
**HTTP:** `PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}`  
**Origin:** [Rule diagnostic](README.md#poro-9b73cca8bdba3251)  
**Diagnostic:** The resource "Database" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `Database` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `Database` is not registered.

### PORO-1593CFF064A1252B — Unregistered resource

**Operation:** [`Microsoft.Kusto.Databases.delete`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L121)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}`  
**Origin:** [Rule diagnostic](README.md#poro-1593cff064a1252b)  
**Diagnostic:** The resource "Database" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `Database` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `Database` is not registered.

### PORO-4E0928A8CFD6D7AF — Unregistered resource

**Operation:** [`Microsoft.Kusto.Databases.listByCluster`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L135)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases`  
**Origin:** [Rule diagnostic](README.md#poro-4e0928a8cfd6d7af)  
**Diagnostic:** The resource "Database" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `Database` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `Database` is not registered.

### PORO-BF4AA4CDFA72CA7F — Unregistered resource

**Operation:** [`Microsoft.Kusto.Databases.listPrincipals`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L159)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/listPrincipals`  
**Origin:** [Rule diagnostic](README.md#poro-bf4aa4cdfa72ca7f)  
**Diagnostic:** The resource "Database" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `Database` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `Database` is not registered.

### PORO-F825561D1F7D90AD — Unregistered resource

**Operation:** [`Microsoft.Kusto.Databases.addPrincipals`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L169)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/addPrincipals`  
**Origin:** [Rule diagnostic](README.md#poro-f825561d1f7d90ad)  
**Diagnostic:** The resource "Database" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `Database` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `Database` is not registered.

### PORO-5708AFA408AE8865 — Unregistered resource

**Operation:** [`Microsoft.Kusto.Databases.removePrincipals`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L179)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/removePrincipals`  
**Origin:** [Rule diagnostic](README.md#poro-5708afa408ae8865)  
**Diagnostic:** The resource "Database" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `Database` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `Database` is not registered.

### PORO-2984176539520320 — Unregistered resource

**Operation:** [`Microsoft.Kusto.Databases.inviteFollower`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L189)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/inviteFollower`  
**Origin:** [Rule diagnostic](README.md#poro-2984176539520320)  
**Diagnostic:** The resource "Database" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `Database` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `Database` is not registered.

### PORO-B4AC9ACFC8DB86BF — Unregistered resource

**Operation:** [`Microsoft.Kusto.Databases.checkNameAvailability`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L200)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/checkPrincipalAssignmentNameAvailability`  
**Origin:** [Rule diagnostic](README.md#poro-b4ac9acfc8db86bf)  
**Diagnostic:** The resource "Database" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `Database` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `Database` is not registered.

### PORO-2A7EED2467A0FF68 — Unregistered resource

**Operation:** [`Microsoft.Kusto.Databases.scriptsCheckNameAvailability`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L210)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/scriptsCheckNameAvailability`  
**Origin:** [Rule diagnostic](README.md#poro-2a7eed2467a0ff68)  
**Diagnostic:** The resource "Database" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `Database` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `Database` is not registered.

### PORO-C33947B1652F5C38 — Unregistered resource

**Operation:** [`Microsoft.Kusto.Databases.dataConnectionValidation`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L222)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/dataConnectionValidation`  
**Origin:** [Rule diagnostic](README.md#poro-c33947b1652f5c38)  
**Diagnostic:** The resource "Database" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `Database` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `Database` is not registered.

### PORO-26A4A83E26D3CFCD — Unregistered resource

**Operation:** [`Microsoft.Kusto.Databases.dataConnectionsCheckNameAvailability`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/Database.tsp#L240)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/checkNameAvailability`  
**Origin:** [Rule diagnostic](README.md#poro-26a4a83e26d3cfcd)  
**Diagnostic:** The resource "Database" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `Database` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `Database` is not registered.

### PORO-2153DA6A853D3FED — Unregistered resource

**Operation:** [`Microsoft.Kusto.DataConnections.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/DataConnection.tsp#L52)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/dataConnections/{dataConnectionName}`  
**Origin:** [Rule diagnostic](README.md#poro-2153da6a853d3fed)  
**Diagnostic:** The resource "DataConnection" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `DataConnection` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `DataConnection` is not registered.

### PORO-AF225937E0C32EDD — Unregistered resource

**Operation:** [`Microsoft.Kusto.DataConnections.createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/DataConnection.tsp#L59)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/dataConnections/{dataConnectionName}`  
**Origin:** [Rule diagnostic](README.md#poro-af225937e0c32edd)  
**Diagnostic:** The resource "DataConnection" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `DataConnection` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `DataConnection` is not registered.

### PORO-DE670C1F92E6D0CC — Unregistered resource

**Operation:** [`Microsoft.Kusto.DataConnections.update`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/DataConnection.tsp#L81)  
**HTTP:** `PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/dataConnections/{dataConnectionName}`  
**Origin:** [Rule diagnostic](README.md#poro-de670c1f92e6d0cc)  
**Diagnostic:** The resource "DataConnection" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `DataConnection` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `DataConnection` is not registered.

### PORO-4CA2F08CBCAEE1F3 — Unregistered resource

**Operation:** [`Microsoft.Kusto.DataConnections.delete`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/DataConnection.tsp#L107)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/dataConnections/{dataConnectionName}`  
**Origin:** [Rule diagnostic](README.md#poro-4ca2f08cbcaee1f3)  
**Diagnostic:** The resource "DataConnection" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `DataConnection` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `DataConnection` is not registered.

### PORO-F3D22EC6C6E1307B — Unregistered resource

**Operation:** [`Microsoft.Kusto.DataConnections.listByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/DataConnection.tsp#L120)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/dataConnections`  
**Origin:** [Rule diagnostic](README.md#poro-f3d22ec6c6e1307b)  
**Diagnostic:** The resource "DataConnection" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `DataConnection` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `DataConnection` is not registered.

## Provider operation (2)

### PORO-42CE6773E313CFAE — Provider operation

**Operation:** [`Microsoft.Kusto.OperationsResultsOperationGroup.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/routes.tsp#L68)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Kusto/locations/{location}/operationResults/{operationId}`  
**Origin:** [Rule diagnostic](README.md#poro-42ce6773e313cfae)  
**Diagnostic:** This read operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** If this operation is genuinely provider-scoped, add `@providerOperation` or use a provider operation template.

**Evidence:**

- Subscription, location-qualified provider route; no registered resource instance matched.
- Successful response 200 body: `Microsoft.Kusto.OperationResult` (other).

### PORO-366FB372520DB766 — Provider operation

**Operation:** [`Microsoft.Kusto.OperationsResultsOperationGroup.getLocation`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/azure-kusto/resource-manager/Microsoft.Kusto/Kusto/routes.tsp#L90)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Kusto/locations/{location}/operationResults/{operationId}?operationResultResponseType=Location`  
**Origin:** [Rule diagnostic](README.md#poro-366fb372520db766)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** If this operation is genuinely provider-scoped, add `@providerOperation` or use a provider operation template.

**Evidence:**

- Subscription, location-qualified provider route; no registered resource instance matched.
- Successful response 200 has no body.
- Successful response 202 has no body.
