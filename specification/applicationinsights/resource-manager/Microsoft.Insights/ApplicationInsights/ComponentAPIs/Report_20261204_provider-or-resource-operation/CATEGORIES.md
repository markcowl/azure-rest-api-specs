# Categorized ARM operation findings

- Spec: `specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Needs review (20)

### PORO-9AC935E772FBDA94 — Needs review

**Operation:** [`ComponentAPIs.AnnotationsOperationGroup.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L24)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/Annotations`  
**Origin:** [Rule diagnostic](README.md#poro-9ac935e772fbda94)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `ComponentAPIs.AnnotationsListResult` (other).

### PORO-D405DBF33E966F3E — Needs review

**Operation:** [`ComponentAPIs.AnnotationsOperationGroup.create`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L53)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/Annotations`  
**Origin:** [Rule diagnostic](README.md#poro-d405dbf33e966f3e)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `ComponentAPIs.Annotation[]` (other).

### PORO-E6CEF270CC01F45F — Needs review

**Operation:** [`ComponentAPIs.AnnotationsOperationGroup.delete`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L80)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/Annotations/{annotationId}`  
**Origin:** [Rule diagnostic](README.md#poro-e6cef270cc01f45f)  
**Diagnostic:** This delete operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.

### PORO-B1758C645348D148 — Needs review

**Operation:** [`ComponentAPIs.AnnotationsOperationGroup.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L103)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/Annotations/{annotationId}`  
**Origin:** [Rule diagnostic](README.md#poro-b1758c645348d148)  
**Diagnostic:** This read operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `ComponentAPIs.Annotation[]` (other).

### PORO-07C3D340DE9A6897 — Needs review

**Operation:** [`ComponentAPIs.APIKeysOperationGroup.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L131)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/ApiKeys`  
**Origin:** [Rule diagnostic](README.md#poro-07c3d340de9a6897)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `ComponentAPIs.ApplicationInsightsComponentAPIKeyListResult` (other).

### PORO-B57051C2732C536D — Needs review

**Operation:** [`ComponentAPIs.APIKeysOperationGroup.create`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L148)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/ApiKeys`  
**Origin:** [Rule diagnostic](README.md#poro-b57051c2732c536d)  
**Diagnostic:** This action operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.

### PORO-48F64C3EA4F51D6E — Needs review

**Operation:** [`ComponentAPIs.APIKeysOperationGroup.delete`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L169)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/APIKeys/{keyId}`  
**Origin:** [Rule diagnostic](README.md#poro-48f64c3ea4f51d6e)  
**Diagnostic:** This delete operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.

### PORO-01D28991F0FDC7EE — Needs review

**Operation:** [`ComponentAPIs.APIKeysOperationGroup.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L192)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/APIKeys/{keyId}`  
**Origin:** [Rule diagnostic](README.md#poro-01d28991f0fdc7ee)  
**Diagnostic:** This read operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `ComponentAPIs.ApplicationInsightsComponentAPIKey` (other).

### PORO-473F4889BA5F5390 — Needs review

**Operation:** [`ComponentAPIs.ExportConfigurationsOperationGroup.delete`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L264)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/exportconfiguration/{exportId}`  
**Origin:** [Rule diagnostic](README.md#poro-473f4889ba5f5390)  
**Diagnostic:** This delete operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.

### PORO-F890B38A36B9E8EF — Needs review

**Operation:** [`ComponentAPIs.ExportConfigurationsOperationGroup.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L287)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/exportconfiguration/{exportId}`  
**Origin:** [Rule diagnostic](README.md#poro-f890b38a36b9e8ef)  
**Diagnostic:** This read operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `ComponentAPIs.ApplicationInsightsComponentExportConfiguration` (other).

### PORO-BED133822C68020A — Needs review

**Operation:** [`ComponentAPIs.ExportConfigurationsOperationGroup.update`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L310)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/exportconfiguration/{exportId}`  
**Origin:** [Rule diagnostic](README.md#poro-bed133822c68020a)  
**Diagnostic:** This createOrUpdate operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `ComponentAPIs.ApplicationInsightsComponentExportConfiguration` (other).

### PORO-FAFFD68FA5E3EC4B — Needs review

**Operation:** [`ComponentAPIs.ProactiveDetectionConfigurationsOperationGroup.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L455)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/ProactiveDetectionConfigs`  
**Origin:** [Rule diagnostic](README.md#poro-faffd68fa5e3ec4b)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `ComponentAPIs.ApplicationInsightsComponentProactiveDetectionConfiguration[]` (other).

### PORO-5E73962069BB6314 — Needs review

**Operation:** [`ComponentAPIs.ProactiveDetectionConfigurationsOperationGroup.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L477)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/ProactiveDetectionConfigs/{ConfigurationId}`  
**Origin:** [Rule diagnostic](README.md#poro-5e73962069bb6314)  
**Diagnostic:** This read operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `ComponentAPIs.ApplicationInsightsComponentProactiveDetectionConfiguration` (other).

### PORO-62B8AB2018AC1F9F — Needs review

**Operation:** [`ComponentAPIs.ProactiveDetectionConfigurationsOperationGroup.update`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L503)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/ProactiveDetectionConfigs/{ConfigurationId}`  
**Origin:** [Rule diagnostic](README.md#poro-62b8ab2018ac1f9f)  
**Diagnostic:** This createOrUpdate operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `ComponentAPIs.ApplicationInsightsComponentProactiveDetectionConfiguration` (other).

### PORO-8DC32D94B63A24A3 — Needs review

**Operation:** [`ComponentAPIs.WorkItemConfigurationsOperationGroup.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L540)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/WorkItemConfigs`  
**Origin:** [Rule diagnostic](README.md#poro-8dc32d94b63a24a3)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `ComponentAPIs.WorkItemConfigurationsListResult` (other).

### PORO-48EF377041450A8B — Needs review

**Operation:** [`ComponentAPIs.WorkItemConfigurationsOperationGroup.create`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L557)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/WorkItemConfigs`  
**Origin:** [Rule diagnostic](README.md#poro-48ef377041450a8b)  
**Diagnostic:** This action operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.

### PORO-6FBB6BA996C512B3 — Needs review

**Operation:** [`ComponentAPIs.WorkItemConfigurationsOperationGroup.getDefault`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L578)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/DefaultWorkItemConfig`  
**Origin:** [Rule diagnostic](README.md#poro-6fbb6ba996c512b3)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `ComponentAPIs.WorkItemConfiguration` (other).

### PORO-D37F2857F770116C — Needs review

**Operation:** [`ComponentAPIs.WorkItemConfigurationsOperationGroup.delete`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L594)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/WorkItemConfigs/{workItemConfigId}`  
**Origin:** [Rule diagnostic](README.md#poro-d37f2857f770116c)  
**Diagnostic:** This delete operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.

### PORO-5093C2AC74E22CBC — Needs review

**Operation:** [`ComponentAPIs.WorkItemConfigurationsOperationGroup.getItem`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L617)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/WorkItemConfigs/{workItemConfigId}`  
**Origin:** [Rule diagnostic](README.md#poro-5093c2ac74e22cbc)  
**Diagnostic:** This read operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `ComponentAPIs.WorkItemConfiguration` (other).

### PORO-F0F8114F68D8B273 — Needs review

**Operation:** [`ComponentAPIs.WorkItemConfigurationsOperationGroup.updateItem`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L641)  
**HTTP:** `PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/WorkItemConfigs/{workItemConfigId}`  
**Origin:** [Rule diagnostic](README.md#poro-f0f8114f68d8b273)  
**Diagnostic:** This update operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `ComponentAPIs.WorkItemConfiguration` (other).
