# use-operation-decorator details

- Spec: `specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights`
- Source commit: `4cc015901d05fa33f72a4c24f0fcd6b1ba441e64`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/use-operation-decorator`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Supplemental_Report_20261211_use-operation-decorator/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### UOD-AB2F05020DDA65AC

**Operation:** [`AnalyticsItems.AnalyticsItemsOperationGroup.list`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/AnalyticsItems/routes.tsp#L20)  
**Location:** [`specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/AnalyticsItems/routes.tsp:20:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/AnalyticsItems/routes.tsp#L20)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/microsoft.insights/components/{resourceName}/{scopePath}`  
**Diagnostic (warning, missing-resource-decorator):** Resource GET operation must be decorated with @armResourceRead or @armResourceList or @armResourceAction or @extensionResourceOperation or @legacyResourceOperation or @builtInResourceOperation or @legacyExtensionResourceOperation. Generic ARM resource operation decorators must use operationType "read" or "list" or "action".  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Confirm this is a resource operation and preserve its intended wire contract. For the reported verb, use `@armResourceRead` or `@armResourceList` or `@armResourceAction` or `@extensionResourceOperation` or `@legacyResourceOperation` or `@builtInResourceOperation` or `@legacyExtensionResourceOperation` with the exact appropriate resource model(s), or use a matching standard template. For a generic decorator, select operationType `"read"` or `"list"` or `"action"`. Inspect inherited decorators and correct conflicting registrations rather than stacking decorators. If the operation is genuinely provider-scoped, review its parameter and decorator classification first. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/microsoft.insights/components/{resourceName}/{scopePath}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### UOD-FA46B45389382D9C

**Operation:** [`AnalyticsItems.AnalyticsItemsOperationGroup.get`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/AnalyticsItems/routes.tsp#L61)  
**Location:** [`specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/AnalyticsItems/routes.tsp:61:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/AnalyticsItems/routes.tsp#L61)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/microsoft.insights/components/{resourceName}/{scopePath}/item`  
**Diagnostic (warning, missing-resource-decorator):** Resource GET operation must be decorated with @armResourceRead or @armResourceList or @armResourceAction or @extensionResourceOperation or @legacyResourceOperation or @builtInResourceOperation or @legacyExtensionResourceOperation. Generic ARM resource operation decorators must use operationType "read" or "list" or "action".  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Confirm this is a resource operation and preserve its intended wire contract. For the reported verb, use `@armResourceRead` or `@armResourceList` or `@armResourceAction` or `@extensionResourceOperation` or `@legacyResourceOperation` or `@builtInResourceOperation` or `@legacyExtensionResourceOperation` with the exact appropriate resource model(s), or use a matching standard template. For a generic decorator, select operationType `"read"` or `"list"` or `"action"`. Inspect inherited decorators and correct conflicting registrations rather than stacking decorators. If the operation is genuinely provider-scoped, review its parameter and decorator classification first. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/microsoft.insights/components/{resourceName}/{scopePath}/item`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### UOD-8BA351F823D4EDDA

**Operation:** [`AnalyticsItems.AnalyticsItemsOperationGroup.put`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/AnalyticsItems/routes.tsp#L95)  
**Location:** [`specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/AnalyticsItems/routes.tsp:95:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/AnalyticsItems/routes.tsp#L95)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/microsoft.insights/components/{resourceName}/{scopePath}/item`  
**Diagnostic (warning, missing-resource-decorator):** Resource PUT operation must be decorated with @armResourceCreateOrUpdate or @extensionResourceOperation or @legacyResourceOperation or @builtInResourceOperation or @legacyExtensionResourceOperation. Generic ARM resource operation decorators must use operationType "createOrUpdate".  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Confirm this is a resource operation and preserve its intended wire contract. For the reported verb, use `@armResourceCreateOrUpdate` or `@extensionResourceOperation` or `@legacyResourceOperation` or `@builtInResourceOperation` or `@legacyExtensionResourceOperation` with the exact appropriate resource model(s), or use a matching standard template. For a generic decorator, select operationType `"createOrUpdate"`. Inspect inherited decorators and correct conflicting registrations rather than stacking decorators. If the operation is genuinely provider-scoped, review its parameter and decorator classification first. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/microsoft.insights/components/{resourceName}/{scopePath}/item`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `PUT`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### UOD-F53B841AD04DC40D

**Operation:** [`AnalyticsItems.AnalyticsItemsOperationGroup.delete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/AnalyticsItems/routes.tsp#L129)  
**Location:** [`specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/AnalyticsItems/routes.tsp:129:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/AnalyticsItems/routes.tsp#L129)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/microsoft.insights/components/{resourceName}/{scopePath}/item`  
**Diagnostic (warning, missing-resource-decorator):** Resource DELETE operation must be decorated with @armResourceDelete or @extensionResourceOperation or @legacyResourceOperation or @builtInResourceOperation or @legacyExtensionResourceOperation. Generic ARM resource operation decorators must use operationType "delete".  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Confirm this is a resource operation and preserve its intended wire contract. For the reported verb, use `@armResourceDelete` or `@extensionResourceOperation` or `@legacyResourceOperation` or `@builtInResourceOperation` or `@legacyExtensionResourceOperation` with the exact appropriate resource model(s), or use a matching standard template. For a generic decorator, select operationType `"delete"`. Inspect inherited decorators and correct conflicting registrations rather than stacking decorators. If the operation is genuinely provider-scoped, review its parameter and decorator classification first. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/microsoft.insights/components/{resourceName}/{scopePath}/item`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `DELETE`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### UOD-48F2E782C418C83C

**Operation:** [`ComponentAPIs.AnnotationsOperationGroup.list`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L24)  
**Location:** [`specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp:24:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L24)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/Annotations`  
**Diagnostic (warning, missing-resource-decorator):** Resource GET operation must be decorated with @armResourceRead or @armResourceList or @armResourceAction or @extensionResourceOperation or @legacyResourceOperation or @builtInResourceOperation or @legacyExtensionResourceOperation. Generic ARM resource operation decorators must use operationType "read" or "list" or "action".  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Confirm this is a resource operation and preserve its intended wire contract. For the reported verb, use `@armResourceRead` or `@armResourceList` or `@armResourceAction` or `@extensionResourceOperation` or `@legacyResourceOperation` or `@builtInResourceOperation` or `@legacyExtensionResourceOperation` with the exact appropriate resource model(s), or use a matching standard template. For a generic decorator, select operationType `"read"` or `"list"` or `"action"`. Inspect inherited decorators and correct conflicting registrations rather than stacking decorators. If the operation is genuinely provider-scoped, review its parameter and decorator classification first. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/Annotations`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### UOD-C58FAB2862B3E0F4

**Operation:** [`ComponentAPIs.AnnotationsOperationGroup.create`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L53)  
**Location:** [`specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp:53:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L53)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/Annotations`  
**Diagnostic (warning, missing-resource-decorator):** Resource PUT operation must be decorated with @armResourceCreateOrUpdate or @extensionResourceOperation or @legacyResourceOperation or @builtInResourceOperation or @legacyExtensionResourceOperation. Generic ARM resource operation decorators must use operationType "createOrUpdate".  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Confirm this is a resource operation and preserve its intended wire contract. For the reported verb, use `@armResourceCreateOrUpdate` or `@extensionResourceOperation` or `@legacyResourceOperation` or `@builtInResourceOperation` or `@legacyExtensionResourceOperation` with the exact appropriate resource model(s), or use a matching standard template. For a generic decorator, select operationType `"createOrUpdate"`. Inspect inherited decorators and correct conflicting registrations rather than stacking decorators. If the operation is genuinely provider-scoped, review its parameter and decorator classification first. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/Annotations`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `PUT`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### UOD-12C225CF1AE95795

**Operation:** [`ComponentAPIs.AnnotationsOperationGroup.delete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L80)  
**Location:** [`specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp:80:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L80)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/Annotations/{annotationId}`  
**Diagnostic (warning, missing-resource-decorator):** Resource DELETE operation must be decorated with @armResourceDelete or @extensionResourceOperation or @legacyResourceOperation or @builtInResourceOperation or @legacyExtensionResourceOperation. Generic ARM resource operation decorators must use operationType "delete".  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Confirm this is a resource operation and preserve its intended wire contract. For the reported verb, use `@armResourceDelete` or `@extensionResourceOperation` or `@legacyResourceOperation` or `@builtInResourceOperation` or `@legacyExtensionResourceOperation` with the exact appropriate resource model(s), or use a matching standard template. For a generic decorator, select operationType `"delete"`. Inspect inherited decorators and correct conflicting registrations rather than stacking decorators. If the operation is genuinely provider-scoped, review its parameter and decorator classification first. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/Annotations/{annotationId}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `DELETE`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### UOD-A1E1D968F840972A

**Operation:** [`ComponentAPIs.AnnotationsOperationGroup.get`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L103)  
**Location:** [`specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp:103:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L103)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/Annotations/{annotationId}`  
**Diagnostic (warning, missing-resource-decorator):** Resource GET operation must be decorated with @armResourceRead or @armResourceList or @armResourceAction or @extensionResourceOperation or @legacyResourceOperation or @builtInResourceOperation or @legacyExtensionResourceOperation. Generic ARM resource operation decorators must use operationType "read" or "list" or "action".  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Confirm this is a resource operation and preserve its intended wire contract. For the reported verb, use `@armResourceRead` or `@armResourceList` or `@armResourceAction` or `@extensionResourceOperation` or `@legacyResourceOperation` or `@builtInResourceOperation` or `@legacyExtensionResourceOperation` with the exact appropriate resource model(s), or use a matching standard template. For a generic decorator, select operationType `"read"` or `"list"` or `"action"`. Inspect inherited decorators and correct conflicting registrations rather than stacking decorators. If the operation is genuinely provider-scoped, review its parameter and decorator classification first. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/Annotations/{annotationId}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### UOD-0BAC1502D150DE2D

**Operation:** [`ComponentAPIs.APIKeysOperationGroup.list`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L131)  
**Location:** [`specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp:131:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L131)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/ApiKeys`  
**Diagnostic (warning, missing-resource-decorator):** Resource GET operation must be decorated with @armResourceRead or @armResourceList or @armResourceAction or @extensionResourceOperation or @legacyResourceOperation or @builtInResourceOperation or @legacyExtensionResourceOperation. Generic ARM resource operation decorators must use operationType "read" or "list" or "action".  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Confirm this is a resource operation and preserve its intended wire contract. For the reported verb, use `@armResourceRead` or `@armResourceList` or `@armResourceAction` or `@extensionResourceOperation` or `@legacyResourceOperation` or `@builtInResourceOperation` or `@legacyExtensionResourceOperation` with the exact appropriate resource model(s), or use a matching standard template. For a generic decorator, select operationType `"read"` or `"list"` or `"action"`. Inspect inherited decorators and correct conflicting registrations rather than stacking decorators. If the operation is genuinely provider-scoped, review its parameter and decorator classification first. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/ApiKeys`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### UOD-01449B8EB0C9EB97

**Operation:** [`ComponentAPIs.APIKeysOperationGroup.create`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L148)  
**Location:** [`specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp:148:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L148)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/ApiKeys`  
**Diagnostic (warning, missing-resource-decorator):** Resource POST operation must be decorated with @armResourceAction or @extensionResourceOperation or @legacyResourceOperation or @builtInResourceOperation or @legacyExtensionResourceOperation. Generic ARM resource operation decorators must use operationType "action".  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Confirm this is a resource operation and preserve its intended wire contract. For the reported verb, use `@armResourceAction` or `@extensionResourceOperation` or `@legacyResourceOperation` or `@builtInResourceOperation` or `@legacyExtensionResourceOperation` with the exact appropriate resource model(s), or use a matching standard template. For a generic decorator, select operationType `"action"`. Inspect inherited decorators and correct conflicting registrations rather than stacking decorators. If the operation is genuinely provider-scoped, review its parameter and decorator classification first. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/ApiKeys`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `POST`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### UOD-55E8FBD3A621450C

**Operation:** [`ComponentAPIs.APIKeysOperationGroup.delete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L169)  
**Location:** [`specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp:169:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L169)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/APIKeys/{keyId}`  
**Diagnostic (warning, missing-resource-decorator):** Resource DELETE operation must be decorated with @armResourceDelete or @extensionResourceOperation or @legacyResourceOperation or @builtInResourceOperation or @legacyExtensionResourceOperation. Generic ARM resource operation decorators must use operationType "delete".  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Confirm this is a resource operation and preserve its intended wire contract. For the reported verb, use `@armResourceDelete` or `@extensionResourceOperation` or `@legacyResourceOperation` or `@builtInResourceOperation` or `@legacyExtensionResourceOperation` with the exact appropriate resource model(s), or use a matching standard template. For a generic decorator, select operationType `"delete"`. Inspect inherited decorators and correct conflicting registrations rather than stacking decorators. If the operation is genuinely provider-scoped, review its parameter and decorator classification first. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/APIKeys/{keyId}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `DELETE`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### UOD-C3C40971F15B8296

**Operation:** [`ComponentAPIs.APIKeysOperationGroup.get`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L192)  
**Location:** [`specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp:192:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L192)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/APIKeys/{keyId}`  
**Diagnostic (warning, missing-resource-decorator):** Resource GET operation must be decorated with @armResourceRead or @armResourceList or @armResourceAction or @extensionResourceOperation or @legacyResourceOperation or @builtInResourceOperation or @legacyExtensionResourceOperation. Generic ARM resource operation decorators must use operationType "read" or "list" or "action".  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Confirm this is a resource operation and preserve its intended wire contract. For the reported verb, use `@armResourceRead` or `@armResourceList` or `@armResourceAction` or `@extensionResourceOperation` or `@legacyResourceOperation` or `@builtInResourceOperation` or `@legacyExtensionResourceOperation` with the exact appropriate resource model(s), or use a matching standard template. For a generic decorator, select operationType `"read"` or `"list"` or `"action"`. Inspect inherited decorators and correct conflicting registrations rather than stacking decorators. If the operation is genuinely provider-scoped, review its parameter and decorator classification first. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/APIKeys/{keyId}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### UOD-1578EC276ACC5A34

**Operation:** [`ComponentAPIs.ExportConfigurationsOperationGroup.delete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L264)  
**Location:** [`specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp:264:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L264)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/exportconfiguration/{exportId}`  
**Diagnostic (warning, missing-resource-decorator):** Resource DELETE operation must be decorated with @armResourceDelete or @extensionResourceOperation or @legacyResourceOperation or @builtInResourceOperation or @legacyExtensionResourceOperation. Generic ARM resource operation decorators must use operationType "delete".  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Confirm this is a resource operation and preserve its intended wire contract. For the reported verb, use `@armResourceDelete` or `@extensionResourceOperation` or `@legacyResourceOperation` or `@builtInResourceOperation` or `@legacyExtensionResourceOperation` with the exact appropriate resource model(s), or use a matching standard template. For a generic decorator, select operationType `"delete"`. Inspect inherited decorators and correct conflicting registrations rather than stacking decorators. If the operation is genuinely provider-scoped, review its parameter and decorator classification first. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/exportconfiguration/{exportId}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `DELETE`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### UOD-E68EF4327708A70A

**Operation:** [`ComponentAPIs.ExportConfigurationsOperationGroup.get`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L287)  
**Location:** [`specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp:287:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L287)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/exportconfiguration/{exportId}`  
**Diagnostic (warning, missing-resource-decorator):** Resource GET operation must be decorated with @armResourceRead or @armResourceList or @armResourceAction or @extensionResourceOperation or @legacyResourceOperation or @builtInResourceOperation or @legacyExtensionResourceOperation. Generic ARM resource operation decorators must use operationType "read" or "list" or "action".  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Confirm this is a resource operation and preserve its intended wire contract. For the reported verb, use `@armResourceRead` or `@armResourceList` or `@armResourceAction` or `@extensionResourceOperation` or `@legacyResourceOperation` or `@builtInResourceOperation` or `@legacyExtensionResourceOperation` with the exact appropriate resource model(s), or use a matching standard template. For a generic decorator, select operationType `"read"` or `"list"` or `"action"`. Inspect inherited decorators and correct conflicting registrations rather than stacking decorators. If the operation is genuinely provider-scoped, review its parameter and decorator classification first. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/exportconfiguration/{exportId}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### UOD-6528B7DC54530A1B

**Operation:** [`ComponentAPIs.ExportConfigurationsOperationGroup.update`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L310)  
**Location:** [`specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp:310:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L310)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/exportconfiguration/{exportId}`  
**Diagnostic (warning, missing-resource-decorator):** Resource PUT operation must be decorated with @armResourceCreateOrUpdate or @extensionResourceOperation or @legacyResourceOperation or @builtInResourceOperation or @legacyExtensionResourceOperation. Generic ARM resource operation decorators must use operationType "createOrUpdate".  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Confirm this is a resource operation and preserve its intended wire contract. For the reported verb, use `@armResourceCreateOrUpdate` or `@extensionResourceOperation` or `@legacyResourceOperation` or `@builtInResourceOperation` or `@legacyExtensionResourceOperation` with the exact appropriate resource model(s), or use a matching standard template. For a generic decorator, select operationType `"createOrUpdate"`. Inspect inherited decorators and correct conflicting registrations rather than stacking decorators. If the operation is genuinely provider-scoped, review its parameter and decorator classification first. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/exportconfiguration/{exportId}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `PUT`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### UOD-01363F37D4A56A3F

**Operation:** [`ComponentAPIs.ComponentCurrentBillingFeaturesOperationGroup.update`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L363)  
**Location:** [`specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp:363:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L363)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/currentbillingfeatures`  
**Diagnostic (warning, invalid-provider-verb):** Provider PUT operation must use GET or POST.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (review-provider-operation-verb):** Confirm provider scope and the intended wire contract. A provider operation must use GET or POST; do not change the HTTP verb merely to silence the rule. If the reported `PUT` operation is resource-scoped, correct its classification and use the matching resource decorator/template. Otherwise review the provider API design. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/currentbillingfeatures`.
- The rule classified this operation as provider-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `PUT`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### UOD-7043C5B2F0547365

**Operation:** [`ComponentAPIs.ProactiveDetectionConfigurationsOperationGroup.list`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L455)  
**Location:** [`specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp:455:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L455)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/ProactiveDetectionConfigs`  
**Diagnostic (warning, missing-resource-decorator):** Resource GET operation must be decorated with @armResourceRead or @armResourceList or @armResourceAction or @extensionResourceOperation or @legacyResourceOperation or @builtInResourceOperation or @legacyExtensionResourceOperation. Generic ARM resource operation decorators must use operationType "read" or "list" or "action".  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Confirm this is a resource operation and preserve its intended wire contract. For the reported verb, use `@armResourceRead` or `@armResourceList` or `@armResourceAction` or `@extensionResourceOperation` or `@legacyResourceOperation` or `@builtInResourceOperation` or `@legacyExtensionResourceOperation` with the exact appropriate resource model(s), or use a matching standard template. For a generic decorator, select operationType `"read"` or `"list"` or `"action"`. Inspect inherited decorators and correct conflicting registrations rather than stacking decorators. If the operation is genuinely provider-scoped, review its parameter and decorator classification first. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/ProactiveDetectionConfigs`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### UOD-2F6481AD577D978B

**Operation:** [`ComponentAPIs.ProactiveDetectionConfigurationsOperationGroup.get`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L477)  
**Location:** [`specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp:477:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L477)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/ProactiveDetectionConfigs/{ConfigurationId}`  
**Diagnostic (warning, missing-resource-decorator):** Resource GET operation must be decorated with @armResourceRead or @armResourceList or @armResourceAction or @extensionResourceOperation or @legacyResourceOperation or @builtInResourceOperation or @legacyExtensionResourceOperation. Generic ARM resource operation decorators must use operationType "read" or "list" or "action".  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Confirm this is a resource operation and preserve its intended wire contract. For the reported verb, use `@armResourceRead` or `@armResourceList` or `@armResourceAction` or `@extensionResourceOperation` or `@legacyResourceOperation` or `@builtInResourceOperation` or `@legacyExtensionResourceOperation` with the exact appropriate resource model(s), or use a matching standard template. For a generic decorator, select operationType `"read"` or `"list"` or `"action"`. Inspect inherited decorators and correct conflicting registrations rather than stacking decorators. If the operation is genuinely provider-scoped, review its parameter and decorator classification first. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/ProactiveDetectionConfigs/{ConfigurationId}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### UOD-3F225BEA773B864E

**Operation:** [`ComponentAPIs.ProactiveDetectionConfigurationsOperationGroup.update`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L503)  
**Location:** [`specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp:503:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L503)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/ProactiveDetectionConfigs/{ConfigurationId}`  
**Diagnostic (warning, missing-resource-decorator):** Resource PUT operation must be decorated with @armResourceCreateOrUpdate or @extensionResourceOperation or @legacyResourceOperation or @builtInResourceOperation or @legacyExtensionResourceOperation. Generic ARM resource operation decorators must use operationType "createOrUpdate".  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Confirm this is a resource operation and preserve its intended wire contract. For the reported verb, use `@armResourceCreateOrUpdate` or `@extensionResourceOperation` or `@legacyResourceOperation` or `@builtInResourceOperation` or `@legacyExtensionResourceOperation` with the exact appropriate resource model(s), or use a matching standard template. For a generic decorator, select operationType `"createOrUpdate"`. Inspect inherited decorators and correct conflicting registrations rather than stacking decorators. If the operation is genuinely provider-scoped, review its parameter and decorator classification first. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/ProactiveDetectionConfigs/{ConfigurationId}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `PUT`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### UOD-2A8DF4837334FFED

**Operation:** [`ComponentAPIs.WorkItemConfigurationsOperationGroup.list`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L540)  
**Location:** [`specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp:540:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L540)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/WorkItemConfigs`  
**Diagnostic (warning, missing-resource-decorator):** Resource GET operation must be decorated with @armResourceRead or @armResourceList or @armResourceAction or @extensionResourceOperation or @legacyResourceOperation or @builtInResourceOperation or @legacyExtensionResourceOperation. Generic ARM resource operation decorators must use operationType "read" or "list" or "action".  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Confirm this is a resource operation and preserve its intended wire contract. For the reported verb, use `@armResourceRead` or `@armResourceList` or `@armResourceAction` or `@extensionResourceOperation` or `@legacyResourceOperation` or `@builtInResourceOperation` or `@legacyExtensionResourceOperation` with the exact appropriate resource model(s), or use a matching standard template. For a generic decorator, select operationType `"read"` or `"list"` or `"action"`. Inspect inherited decorators and correct conflicting registrations rather than stacking decorators. If the operation is genuinely provider-scoped, review its parameter and decorator classification first. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/WorkItemConfigs`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### UOD-4314FC19C42E2E4B

**Operation:** [`ComponentAPIs.WorkItemConfigurationsOperationGroup.create`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L557)  
**Location:** [`specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp:557:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L557)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/WorkItemConfigs`  
**Diagnostic (warning, missing-resource-decorator):** Resource POST operation must be decorated with @armResourceAction or @extensionResourceOperation or @legacyResourceOperation or @builtInResourceOperation or @legacyExtensionResourceOperation. Generic ARM resource operation decorators must use operationType "action".  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Confirm this is a resource operation and preserve its intended wire contract. For the reported verb, use `@armResourceAction` or `@extensionResourceOperation` or `@legacyResourceOperation` or `@builtInResourceOperation` or `@legacyExtensionResourceOperation` with the exact appropriate resource model(s), or use a matching standard template. For a generic decorator, select operationType `"action"`. Inspect inherited decorators and correct conflicting registrations rather than stacking decorators. If the operation is genuinely provider-scoped, review its parameter and decorator classification first. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/WorkItemConfigs`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `POST`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### UOD-ED5FEDA2F10D0574

**Operation:** [`ComponentAPIs.WorkItemConfigurationsOperationGroup.getDefault`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L578)  
**Location:** [`specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp:578:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L578)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/DefaultWorkItemConfig`  
**Diagnostic (warning, missing-resource-decorator):** Resource GET operation must be decorated with @armResourceRead or @armResourceList or @armResourceAction or @extensionResourceOperation or @legacyResourceOperation or @builtInResourceOperation or @legacyExtensionResourceOperation. Generic ARM resource operation decorators must use operationType "read" or "list" or "action".  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Confirm this is a resource operation and preserve its intended wire contract. For the reported verb, use `@armResourceRead` or `@armResourceList` or `@armResourceAction` or `@extensionResourceOperation` or `@legacyResourceOperation` or `@builtInResourceOperation` or `@legacyExtensionResourceOperation` with the exact appropriate resource model(s), or use a matching standard template. For a generic decorator, select operationType `"read"` or `"list"` or `"action"`. Inspect inherited decorators and correct conflicting registrations rather than stacking decorators. If the operation is genuinely provider-scoped, review its parameter and decorator classification first. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/DefaultWorkItemConfig`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### UOD-237261CB425B4E82

**Operation:** [`ComponentAPIs.WorkItemConfigurationsOperationGroup.delete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L594)  
**Location:** [`specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp:594:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L594)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/WorkItemConfigs/{workItemConfigId}`  
**Diagnostic (warning, missing-resource-decorator):** Resource DELETE operation must be decorated with @armResourceDelete or @extensionResourceOperation or @legacyResourceOperation or @builtInResourceOperation or @legacyExtensionResourceOperation. Generic ARM resource operation decorators must use operationType "delete".  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Confirm this is a resource operation and preserve its intended wire contract. For the reported verb, use `@armResourceDelete` or `@extensionResourceOperation` or `@legacyResourceOperation` or `@builtInResourceOperation` or `@legacyExtensionResourceOperation` with the exact appropriate resource model(s), or use a matching standard template. For a generic decorator, select operationType `"delete"`. Inspect inherited decorators and correct conflicting registrations rather than stacking decorators. If the operation is genuinely provider-scoped, review its parameter and decorator classification first. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/WorkItemConfigs/{workItemConfigId}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `DELETE`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### UOD-998225F740B08EA1

**Operation:** [`ComponentAPIs.WorkItemConfigurationsOperationGroup.getItem`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L617)  
**Location:** [`specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp:617:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L617)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/WorkItemConfigs/{workItemConfigId}`  
**Diagnostic (warning, missing-resource-decorator):** Resource GET operation must be decorated with @armResourceRead or @armResourceList or @armResourceAction or @extensionResourceOperation or @legacyResourceOperation or @builtInResourceOperation or @legacyExtensionResourceOperation. Generic ARM resource operation decorators must use operationType "read" or "list" or "action".  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Confirm this is a resource operation and preserve its intended wire contract. For the reported verb, use `@armResourceRead` or `@armResourceList` or `@armResourceAction` or `@extensionResourceOperation` or `@legacyResourceOperation` or `@builtInResourceOperation` or `@legacyExtensionResourceOperation` with the exact appropriate resource model(s), or use a matching standard template. For a generic decorator, select operationType `"read"` or `"list"` or `"action"`. Inspect inherited decorators and correct conflicting registrations rather than stacking decorators. If the operation is genuinely provider-scoped, review its parameter and decorator classification first. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/WorkItemConfigs/{workItemConfigId}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### UOD-C86D2F44C38E2488

**Operation:** [`ComponentAPIs.WorkItemConfigurationsOperationGroup.updateItem`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L641)  
**Location:** [`specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp:641:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/ComponentAPIs/routes.tsp#L641)  
**HTTP:** `PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/WorkItemConfigs/{workItemConfigId}`  
**Diagnostic (warning, missing-resource-decorator):** Resource PATCH operation must be decorated with @armResourceUpdate or @extensionResourceOperation or @legacyResourceOperation or @builtInResourceOperation or @legacyExtensionResourceOperation. Generic ARM resource operation decorators must use operationType "update".  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Confirm this is a resource operation and preserve its intended wire contract. For the reported verb, use `@armResourceUpdate` or `@extensionResourceOperation` or `@legacyResourceOperation` or `@builtInResourceOperation` or `@legacyExtensionResourceOperation` with the exact appropriate resource model(s), or use a matching standard template. For a generic decorator, select operationType `"update"`. Inspect inherited decorators and correct conflicting registrations rather than stacking decorators. If the operation is genuinely provider-scoped, review its parameter and decorator classification first. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/WorkItemConfigs/{workItemConfigId}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `PATCH`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### UOD-3922CBE249EF8DA4

**Operation:** [`Components.ComponentPurgeStatusOperationGroup.getPurgeStatus`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp#L128)  
**Location:** [`specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp:128:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Components/ApplicationInsightsComponent.tsp#L128)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/operations/{purgeId}`  
**Diagnostic (warning, missing-resource-decorator):** Resource GET operation must be decorated with @armResourceRead or @armResourceList or @armResourceAction or @extensionResourceOperation or @legacyResourceOperation or @builtInResourceOperation or @legacyExtensionResourceOperation. Generic ARM resource operation decorators must use operationType "read" or "list" or "action".  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Confirm this is a resource operation and preserve its intended wire contract. For the reported verb, use `@armResourceRead` or `@armResourceList` or `@armResourceAction` or `@extensionResourceOperation` or `@legacyResourceOperation` or `@builtInResourceOperation` or `@legacyExtensionResourceOperation` with the exact appropriate resource model(s), or use a matching standard template. For a generic decorator, select operationType `"read"` or `"list"` or `"action"`. Inspect inherited decorators and correct conflicting registrations rather than stacking decorators. If the operation is genuinely provider-scoped, review its parameter and decorator classification first. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/operations/{purgeId}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### UOD-57ABABD28186D5C3

**Operation:** [`Favorites.FavoritesOperationGroup.get`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Favorites/routes.tsp#L68)  
**Location:** [`specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Favorites/routes.tsp:68:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Favorites/routes.tsp#L68)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/favorites/{favoriteId}`  
**Diagnostic (warning, missing-resource-decorator):** Resource GET operation must be decorated with @armResourceRead or @armResourceList or @armResourceAction or @extensionResourceOperation or @legacyResourceOperation or @builtInResourceOperation or @legacyExtensionResourceOperation. Generic ARM resource operation decorators must use operationType "read" or "list" or "action".  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Confirm this is a resource operation and preserve its intended wire contract. For the reported verb, use `@armResourceRead` or `@armResourceList` or `@armResourceAction` or `@extensionResourceOperation` or `@legacyResourceOperation` or `@builtInResourceOperation` or `@legacyExtensionResourceOperation` with the exact appropriate resource model(s), or use a matching standard template. For a generic decorator, select operationType `"read"` or `"list"` or `"action"`. Inspect inherited decorators and correct conflicting registrations rather than stacking decorators. If the operation is genuinely provider-scoped, review its parameter and decorator classification first. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/favorites/{favoriteId}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### UOD-3237541E1A613067

**Operation:** [`Favorites.FavoritesOperationGroup.add`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Favorites/routes.tsp#L91)  
**Location:** [`specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Favorites/routes.tsp:91:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Favorites/routes.tsp#L91)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/favorites/{favoriteId}`  
**Diagnostic (warning, missing-resource-decorator):** Resource PUT operation must be decorated with @armResourceCreateOrUpdate or @extensionResourceOperation or @legacyResourceOperation or @builtInResourceOperation or @legacyExtensionResourceOperation. Generic ARM resource operation decorators must use operationType "createOrUpdate".  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Confirm this is a resource operation and preserve its intended wire contract. For the reported verb, use `@armResourceCreateOrUpdate` or `@extensionResourceOperation` or `@legacyResourceOperation` or `@builtInResourceOperation` or `@legacyExtensionResourceOperation` with the exact appropriate resource model(s), or use a matching standard template. For a generic decorator, select operationType `"createOrUpdate"`. Inspect inherited decorators and correct conflicting registrations rather than stacking decorators. If the operation is genuinely provider-scoped, review its parameter and decorator classification first. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/favorites/{favoriteId}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `PUT`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### UOD-17392DA339BD6612

**Operation:** [`Favorites.FavoritesOperationGroup.update`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Favorites/routes.tsp#L121)  
**Location:** [`specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Favorites/routes.tsp:121:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Favorites/routes.tsp#L121)  
**HTTP:** `PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/favorites/{favoriteId}`  
**Diagnostic (warning, missing-resource-decorator):** Resource PATCH operation must be decorated with @armResourceUpdate or @extensionResourceOperation or @legacyResourceOperation or @builtInResourceOperation or @legacyExtensionResourceOperation. Generic ARM resource operation decorators must use operationType "update".  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Confirm this is a resource operation and preserve its intended wire contract. For the reported verb, use `@armResourceUpdate` or `@extensionResourceOperation` or `@legacyResourceOperation` or `@builtInResourceOperation` or `@legacyExtensionResourceOperation` with the exact appropriate resource model(s), or use a matching standard template. For a generic decorator, select operationType `"update"`. Inspect inherited decorators and correct conflicting registrations rather than stacking decorators. If the operation is genuinely provider-scoped, review its parameter and decorator classification first. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/favorites/{favoriteId}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `PATCH`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### UOD-22C42915375BD9D1

**Operation:** [`Favorites.FavoritesOperationGroup.delete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Favorites/routes.tsp#L150)  
**Location:** [`specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Favorites/routes.tsp:150:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/applicationinsights/resource-manager/Microsoft.Insights/ApplicationInsights/Favorites/routes.tsp#L150)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/favorites/{favoriteId}`  
**Diagnostic (warning, missing-resource-decorator):** Resource DELETE operation must be decorated with @armResourceDelete or @extensionResourceOperation or @legacyResourceOperation or @builtInResourceOperation or @legacyExtensionResourceOperation. Generic ARM resource operation decorators must use operationType "delete".  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Confirm this is a resource operation and preserve its intended wire contract. For the reported verb, use `@armResourceDelete` or `@extensionResourceOperation` or `@legacyResourceOperation` or `@builtInResourceOperation` or `@legacyExtensionResourceOperation` with the exact appropriate resource model(s), or use a matching standard template. For a generic decorator, select operationType `"delete"`. Inspect inherited decorators and correct conflicting registrations rather than stacking decorators. If the operation is genuinely provider-scoped, review its parameter and decorator classification first. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/components/{resourceName}/favorites/{favoriteId}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `DELETE`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.
