# provider-or-resource-operation details

- Spec: `specification/resources/resource-manager/Microsoft.Resources/resources`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/provider-or-resource-operation`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### PORO-1D14F24401EE0E75

**Operation:** [`Microsoft.Resources.Operations.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/resources/main.tsp#L60)  
**Location:** [`specification/resources/resource-manager/Microsoft.Resources/resources/main.tsp:60:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/resources/main.tsp#L60)  
**HTTP:** `GET /providers/Microsoft.Resources/operations`  
**Diagnostic (warning, unclassified):** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (review-operation-classification):** Review the operation's intended role. Use `@providerOperation` or a standard provider template only for a genuine provider operation. If it belongs to a resource, use `@armResourceRead` or `@armResourceList` or a matching template with its registered model. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /providers/Microsoft.Resources/operations`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-ED299D6CB44579BE

**Operation:** [`Microsoft.Resources.ProvidersOperationGroup.listAtTenantScope`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L23)  
**Location:** [`specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp:23:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L23)  
**HTTP:** `GET /providers`  
**Diagnostic (warning, unclassified):** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (review-operation-classification):** Review the operation's intended role. Use `@providerOperation` or a standard provider template only for a genuine provider operation. If it belongs to a resource, use `@armResourceRead` or `@armResourceList` or a matching template with its registered model. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /providers`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-33B2C7D7CDA18ED1

**Operation:** [`Microsoft.Resources.ProvidersOperationGroup.unregister`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L37)  
**Location:** [`specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp:37:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L37)  
**HTTP:** `POST /subscriptions/{subscriptionId}/providers/{resourceProviderNamespace}/unregister`  
**Diagnostic (warning, unclassified):** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (review-operation-classification):** Review the operation's intended role. Use `@providerOperation` or a standard provider template only for a genuine provider operation. If it belongs to a resource, use `@armResourceAction` or a matching template with its registered model. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `POST /subscriptions/{subscriptionId}/providers/{resourceProviderNamespace}/unregister`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-A7E38C13925ACFF7

**Operation:** [`Microsoft.Resources.ProvidersOperationGroup.registerAtManagementGroupScope`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L51)  
**Location:** [`specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp:51:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L51)  
**HTTP:** `POST /providers/Microsoft.Management/managementGroups/{groupId}/providers/{resourceProviderNamespace}/register`  
**Diagnostic (warning, unclassified):** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (review-operation-classification):** Review the operation's intended role. Use `@providerOperation` or a standard provider template only for a genuine provider operation. If it belongs to a resource, use `@armResourceAction` or a matching template with its registered model. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `POST /providers/Microsoft.Management/managementGroups/{groupId}/providers/{resourceProviderNamespace}/register`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-EB878909E2A940ED

**Operation:** [`Microsoft.Resources.ProvidersOperationGroup.providerPermissions`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L71)  
**Location:** [`specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp:71:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L71)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/{resourceProviderNamespace}/providerPermissions`  
**Diagnostic (warning, unclassified):** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (review-operation-classification):** Review the operation's intended role. Use `@providerOperation` or a standard provider template only for a genuine provider operation. If it belongs to a resource, use `@armResourceRead` or `@armResourceList` or a matching template with its registered model. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/{resourceProviderNamespace}/providerPermissions`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-3D627B1821B9A642

**Operation:** [`Microsoft.Resources.ProvidersOperationGroup.register`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L85)  
**Location:** [`specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp:85:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L85)  
**HTTP:** `POST /subscriptions/{subscriptionId}/providers/{resourceProviderNamespace}/register`  
**Diagnostic (warning, unclassified):** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (review-operation-classification):** Review the operation's intended role. Use `@providerOperation` or a standard provider template only for a genuine provider operation. If it belongs to a resource, use `@armResourceAction` or a matching template with its registered model. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `POST /subscriptions/{subscriptionId}/providers/{resourceProviderNamespace}/register`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-A285E26C3C511BB3

**Operation:** [`Microsoft.Resources.ProvidersOperationGroup.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L107)  
**Location:** [`specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp:107:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L107)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers`  
**Diagnostic (warning, unclassified):** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (review-operation-classification):** Review the operation's intended role. Use `@providerOperation` or a standard provider template only for a genuine provider operation. If it belongs to a resource, use `@armResourceRead` or `@armResourceList` or a matching template with its registered model. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-BD2D56AD14549627

**Operation:** [`Microsoft.Resources.ProvidersOperationGroup.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L128)  
**Location:** [`specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp:128:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L128)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/{resourceProviderNamespace}`  
**Diagnostic (warning, unclassified):** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (review-operation-classification):** Review the operation's intended role. Use `@providerOperation` or a standard provider template only for a genuine provider operation. If it belongs to a resource, use `@armResourceRead` or `@armResourceList` or a matching template with its registered model. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/{resourceProviderNamespace}`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-2AC36320BF3F2381

**Operation:** [`Microsoft.Resources.ProvidersOperationGroup.getAtTenantScope`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L152)  
**Location:** [`specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp:152:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L152)  
**HTTP:** `GET /providers/{resourceProviderNamespace}`  
**Diagnostic (warning, unclassified):** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (review-operation-classification):** Review the operation's intended role. Use `@providerOperation` or a standard provider template only for a genuine provider operation. If it belongs to a resource, use `@armResourceRead` or `@armResourceList` or a matching template with its registered model. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /providers/{resourceProviderNamespace}`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-B0D6C01ED180E74D

**Operation:** [`Microsoft.Resources.ProviderResourceTypesOperationGroup.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L177)  
**Location:** [`specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp:177:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L177)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/{resourceProviderNamespace}/resourceTypes`  
**Diagnostic (warning, unclassified):** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (review-operation-classification):** Review the operation's intended role. Use `@providerOperation` or a standard provider template only for a genuine provider operation. If it belongs to a resource, use `@armResourceRead` or `@armResourceList` or a matching template with its registered model. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/{resourceProviderNamespace}/resourceTypes`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-F81A743BC41B81B9

**Operation:** [`Microsoft.Resources.ResourcesOperationGroup.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L200)  
**Location:** [`specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp:200:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L200)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resources`  
**Diagnostic (warning, unclassified):** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (review-operation-classification):** Review the operation's intended role. Use `@providerOperation` or a standard provider template only for a genuine provider operation. If it belongs to a resource, use `@armResourceRead` or `@armResourceList` or a matching template with its registered model. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resources`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-9DFD0AFB6BB1BD5A

**Operation:** [`Microsoft.Resources.TagsOperationGroup.deleteValue`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L230)  
**Location:** [`specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp:230:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L230)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/tagNames/{tagName}/tagValues/{tagValue}`  
**Diagnostic (warning, unclassified):** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (review-operation-classification):** Review the operation's intended role. Use `@providerOperation` or a standard provider template only for a genuine provider operation. If it belongs to a resource, use `@armResourceDelete` or a matching template with its registered model. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `DELETE /subscriptions/{subscriptionId}/tagNames/{tagName}/tagValues/{tagValue}`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-7A209B15E079ED7E

**Operation:** [`Microsoft.Resources.TagsOperationGroup.createOrUpdateValue`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L258)  
**Location:** [`specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp:258:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L258)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/tagNames/{tagName}/tagValues/{tagValue}`  
**Diagnostic (warning, unclassified):** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (review-operation-classification):** Review the operation's intended role. Use `@providerOperation` or a standard provider template only for a genuine provider operation. If it belongs to a resource, use `@armResourceCreateOrUpdate` or a matching template with its registered model. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `PUT /subscriptions/{subscriptionId}/tagNames/{tagName}/tagValues/{tagValue}`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-5AA076A5737B5B4B

**Operation:** [`Microsoft.Resources.TagsOperationGroup.createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L289)  
**Location:** [`specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp:289:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L289)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/tagNames/{tagName}`  
**Diagnostic (warning, unclassified):** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (review-operation-classification):** Review the operation's intended role. Use `@providerOperation` or a standard provider template only for a genuine provider operation. If it belongs to a resource, use `@armResourceCreateOrUpdate` or a matching template with its registered model. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `PUT /subscriptions/{subscriptionId}/tagNames/{tagName}`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-8A02E4FBB6F7CF80

**Operation:** [`Microsoft.Resources.TagsOperationGroup.delete`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L314)  
**Location:** [`specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp:314:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L314)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/tagNames/{tagName}`  
**Diagnostic (warning, unclassified):** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (review-operation-classification):** Review the operation's intended role. Use `@providerOperation` or a standard provider template only for a genuine provider operation. If it belongs to a resource, use `@armResourceDelete` or a matching template with its registered model. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `DELETE /subscriptions/{subscriptionId}/tagNames/{tagName}`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-2D6086F0B1FF330A

**Operation:** [`Microsoft.Resources.TagsOperationGroup.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L337)  
**Location:** [`specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp:337:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L337)  
**HTTP:** `GET /subscriptions/{subscriptionId}/tagNames`  
**Diagnostic (warning, unclassified):** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (review-operation-classification):** Review the operation's intended role. Use `@providerOperation` or a standard provider template only for a genuine provider operation. If it belongs to a resource, use `@armResourceRead` or `@armResourceList` or a matching template with its registered model. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/tagNames`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.
