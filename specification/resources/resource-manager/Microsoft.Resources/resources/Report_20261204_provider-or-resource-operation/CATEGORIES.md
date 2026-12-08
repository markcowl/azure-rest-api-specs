# Categorized ARM operation findings

- Spec: `specification/resources/resource-manager/Microsoft.Resources/resources`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Provider operation (5)

### PORO-1D14F24401EE0E75 — Provider operation

**Operation:** [`Microsoft.Resources.Operations.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/resources/main.tsp#L60)  
**HTTP:** `GET /providers/Microsoft.Resources/operations`  
**Origin:** [Rule diagnostic](README.md#poro-1d14f24401ee0e75)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** If this operation is genuinely provider-scoped, add `@providerOperation` or use a provider operation template.

**Evidence:**

- Tenant provider route; no registered resource instance matched.
- Successful response 200 body: `Azure.ResourceManager.CommonTypes.OperationListResult` (other).

### PORO-33B2C7D7CDA18ED1 — Provider operation

**Operation:** [`Microsoft.Resources.ProvidersOperationGroup.unregister`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L37)  
**HTTP:** `POST /subscriptions/{subscriptionId}/providers/{resourceProviderNamespace}/unregister`  
**Origin:** [Rule diagnostic](README.md#poro-33b2c7d7cda18ed1)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** If this operation is genuinely provider-scoped, add `@providerOperation` or use a provider operation template.

**Evidence:**

- Subscription provider route; no registered resource instance matched.
- Successful response 200 body: `Microsoft.Resources.Provider` (other).

### PORO-EB878909E2A940ED — Provider operation

**Operation:** [`Microsoft.Resources.ProvidersOperationGroup.providerPermissions`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L71)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/{resourceProviderNamespace}/providerPermissions`  
**Origin:** [Rule diagnostic](README.md#poro-eb878909e2a940ed)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** If this operation is genuinely provider-scoped, add `@providerOperation` or use a provider operation template.

**Evidence:**

- Subscription provider route; no registered resource instance matched.
- Successful response 200 body: `Microsoft.Resources.ProviderPermissionListResult` (other).

### PORO-3D627B1821B9A642 — Provider operation

**Operation:** [`Microsoft.Resources.ProvidersOperationGroup.register`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L85)  
**HTTP:** `POST /subscriptions/{subscriptionId}/providers/{resourceProviderNamespace}/register`  
**Origin:** [Rule diagnostic](README.md#poro-3d627b1821b9a642)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** If this operation is genuinely provider-scoped, add `@providerOperation` or use a provider operation template.

**Evidence:**

- Subscription provider route; no registered resource instance matched.
- Successful response 200 body: `Microsoft.Resources.Provider` (other).

### PORO-B0D6C01ED180E74D — Provider operation

**Operation:** [`Microsoft.Resources.ProviderResourceTypesOperationGroup.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L177)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/{resourceProviderNamespace}/resourceTypes`  
**Origin:** [Rule diagnostic](README.md#poro-b0d6c01ed180e74d)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** If this operation is genuinely provider-scoped, add `@providerOperation` or use a provider operation template.

**Evidence:**

- Subscription provider route; no registered resource instance matched.
- Successful response 200 body: `Microsoft.Resources.ProviderResourceTypeListResult` (other).

## Needs review (11)

### PORO-ED299D6CB44579BE — Needs review

**Operation:** [`Microsoft.Resources.ProvidersOperationGroup.listAtTenantScope`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L23)  
**HTTP:** `GET /providers`  
**Origin:** [Rule diagnostic](README.md#poro-ed299d6cb44579be)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Microsoft.Resources.ProviderListResult` (other).

### PORO-A7E38C13925ACFF7 — Needs review

**Operation:** [`Microsoft.Resources.ProvidersOperationGroup.registerAtManagementGroupScope`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L51)  
**HTTP:** `POST /providers/Microsoft.Management/managementGroups/{groupId}/providers/{resourceProviderNamespace}/register`  
**Origin:** [Rule diagnostic](README.md#poro-a7e38c13925acff7)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.

### PORO-A285E26C3C511BB3 — Needs review

**Operation:** [`Microsoft.Resources.ProvidersOperationGroup.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L107)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers`  
**Origin:** [Rule diagnostic](README.md#poro-a285e26c3c511bb3)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Microsoft.Resources.ProviderListResult` (other).

### PORO-BD2D56AD14549627 — Needs review

**Operation:** [`Microsoft.Resources.ProvidersOperationGroup.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L128)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/{resourceProviderNamespace}`  
**Origin:** [Rule diagnostic](README.md#poro-bd2d56ad14549627)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Microsoft.Resources.Provider` (other).

### PORO-2AC36320BF3F2381 — Needs review

**Operation:** [`Microsoft.Resources.ProvidersOperationGroup.getAtTenantScope`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L152)  
**HTTP:** `GET /providers/{resourceProviderNamespace}`  
**Origin:** [Rule diagnostic](README.md#poro-2ac36320bf3f2381)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Microsoft.Resources.Provider` (other).

### PORO-F81A743BC41B81B9 — Needs review

**Operation:** [`Microsoft.Resources.ResourcesOperationGroup.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L200)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resources`  
**Origin:** [Rule diagnostic](README.md#poro-f81a743bc41b81b9)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Microsoft.Resources.ResourceListResult` (resource-list).

### PORO-9DFD0AFB6BB1BD5A — Needs review

**Operation:** [`Microsoft.Resources.TagsOperationGroup.deleteValue`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L230)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/tagNames/{tagName}/tagValues/{tagValue}`  
**Origin:** [Rule diagnostic](README.md#poro-9dfd0afb6bb1bd5a)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.

### PORO-7A209B15E079ED7E — Needs review

**Operation:** [`Microsoft.Resources.TagsOperationGroup.createOrUpdateValue`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L258)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/tagNames/{tagName}/tagValues/{tagValue}`  
**Origin:** [Rule diagnostic](README.md#poro-7a209b15e079ed7e)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Microsoft.Resources.TagValue` (other).
- Successful response 201 body: `Microsoft.Resources.TagValue` (other).

### PORO-5AA076A5737B5B4B — Needs review

**Operation:** [`Microsoft.Resources.TagsOperationGroup.createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L289)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/tagNames/{tagName}`  
**Origin:** [Rule diagnostic](README.md#poro-5aa076a5737b5b4b)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Microsoft.Resources.TagDetails` (other).
- Successful response 201 body: `Microsoft.Resources.TagDetails` (other).

### PORO-8A02E4FBB6F7CF80 — Needs review

**Operation:** [`Microsoft.Resources.TagsOperationGroup.delete`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L314)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/tagNames/{tagName}`  
**Origin:** [Rule diagnostic](README.md#poro-8a02e4fbb6f7cf80)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.

### PORO-2D6086F0B1FF330A — Needs review

**Operation:** [`Microsoft.Resources.TagsOperationGroup.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L337)  
**HTTP:** `GET /subscriptions/{subscriptionId}/tagNames`  
**Origin:** [Rule diagnostic](README.md#poro-2d6086f0b1ff330a)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Microsoft.Resources.TagsListResult` (other).
