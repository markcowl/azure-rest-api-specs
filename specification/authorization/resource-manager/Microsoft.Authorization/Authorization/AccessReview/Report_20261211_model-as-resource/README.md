# model-as-resource details

- Spec: `specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview`
- Source commit: `9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/model-as-resource`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../../documentation/typespec-arm-resource-data/Report_20261211_model-as-resource/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### MAR-B0314B7C2DF289E3

**Operation:** [`Microsoft.AttributeNamespaces.AccessReviewHistoryDefinitions.accessReviewHistoryDefinitionInstancesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp#L123)  
**Location:** [`specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp:123:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp#L123)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Authorization/accessReviewHistoryDefinitions/{historyDefinitionId}/instances`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.Authorization/accessReviewHistoryDefinitions/{historyDefinitionId}/instances`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Authorization/accessReviewHistoryDefinitions`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp#L13)
  - Scope: subscription scope
  - Resource instance path: `/subscriptions/{subscriptionId}/providers/Microsoft.Authorization/accessReviewHistoryDefinitions/{historyDefinitionId}`
  - Operations:
    - [`accessReviewHistoryDefinitionInstancesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp#L116) — `GET` (action)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp#L59) — `PUT` (createOrUpdate)
    - [`deleteById`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp#L72) — `DELETE` (delete)
    - [`generateDownloadUri`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp#L97) — `POST` (action)
    - [`getById`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp#L50) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp#L81) — `GET` (list)

### MAR-70E415D71D1119AA

**Operation:** [`Microsoft.AttributeNamespaces.ScopeAccessReviewHistoryDefinitions.scopeAccessReviewHistoryDefinitionInstancesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp#L231)  
**Location:** [`specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp:231:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp#L231)  
**HTTP:** `GET /{scope}/providers/Microsoft.Authorization/accessReviewHistoryDefinitions/{historyDefinitionId}/instances`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /{scope}/providers/Microsoft.Authorization/accessReviewHistoryDefinitions/{historyDefinitionId}/instances`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Authorization/accessReviewHistoryDefinitions`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp#L13)
  - Scope: tenant or provider scope
  - Resource instance path: `/{scope}/providers/Microsoft.Authorization/accessReviewHistoryDefinitions/{historyDefinitionId}`
  - Operations:
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp#L167) — `PUT` (createOrUpdate)
    - [`deleteById`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp#L180) — `DELETE` (delete)
    - [`generateDownloadUri`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp#L205) — `POST` (action)
    - [`getById`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp#L158) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp#L189) — `GET` (list)
    - [`scopeAccessReviewHistoryDefinitionInstancesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp#L224) — `GET` (action)

### MAR-4B8CF46A6F66C2A7

**Operation:** [`Microsoft.AttributeNamespaces.AccessReviewInstances.accessReviewInstanceDecisionsList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L148)  
**Location:** [`specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp:148:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L148)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Authorization/accessReviewScheduleDefinitions/{scheduleDefinitionId}/instances/{id}/decisions`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.Authorization/accessReviewScheduleDefinitions/{scheduleDefinitionId}/instances/{id}/decisions`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Authorization/accessReviewScheduleDefinitions/instances`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L14)
  - Scope: subscription scope
  - Resource instance path: `/subscriptions/{subscriptionId}/providers/Microsoft.Authorization/accessReviewScheduleDefinitions/{scheduleDefinitionId}/instances/{id}`
  - Operations:
    - [`accessReviewInstanceContactedReviewersList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L162) — `GET` (action)
    - [`accessReviewInstanceDecisionsList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L139) — `GET` (action)
    - [`applyDecisions`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L117) — `POST` (action)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L67) — `PUT` (createOrUpdate)
    - [`getById`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L58) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L79) — `GET` (list)
    - [`resetDecisions`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L106) — `POST` (action)
    - [`sendReminders`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L128) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L95) — `POST` (action)

### MAR-10B6819C10B33993

**Operation:** [`Microsoft.AttributeNamespaces.AccessReviewInstances.accessReviewInstanceContactedReviewersList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L169)  
**Location:** [`specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp:169:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L169)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Authorization/accessReviewScheduleDefinitions/{scheduleDefinitionId}/instances/{id}/contactedReviewers`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.Authorization/accessReviewScheduleDefinitions/{scheduleDefinitionId}/instances/{id}/contactedReviewers`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Authorization/accessReviewScheduleDefinitions/instances`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L14)
  - Scope: subscription scope
  - Resource instance path: `/subscriptions/{subscriptionId}/providers/Microsoft.Authorization/accessReviewScheduleDefinitions/{scheduleDefinitionId}/instances/{id}`
  - Operations:
    - [`accessReviewInstanceContactedReviewersList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L162) — `GET` (action)
    - [`accessReviewInstanceDecisionsList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L139) — `GET` (action)
    - [`applyDecisions`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L117) — `POST` (action)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L67) — `PUT` (createOrUpdate)
    - [`getById`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L58) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L79) — `GET` (list)
    - [`resetDecisions`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L106) — `POST` (action)
    - [`sendReminders`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L128) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L95) — `POST` (action)

### MAR-440630778A786123

**Operation:** [`Microsoft.AttributeNamespaces.ScopeAccessReviewInstances.scopeAccessReviewInstanceDecisionsList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L311)  
**Location:** [`specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp:311:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L311)  
**HTTP:** `GET /{scope}/providers/Microsoft.Authorization/accessReviewScheduleDefinitions/{scheduleDefinitionId}/instances/{id}/decisions`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /{scope}/providers/Microsoft.Authorization/accessReviewScheduleDefinitions/{scheduleDefinitionId}/instances/{id}/decisions`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Authorization/accessReviewScheduleDefinitions/instances`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L14)
  - Scope: tenant or provider scope
  - Resource instance path: `/{scope}/providers/Microsoft.Authorization/accessReviewScheduleDefinitions/{scheduleDefinitionId}/instances/{id}`
  - Operations:
    - [`applyDecisions`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L280) — `POST` (action)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L219) — `PUT` (createOrUpdate)
    - [`getById`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L210) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L231) — `GET` (list)
    - [`recordAllDecisions`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L258) — `POST` (action)
    - [`resetDecisions`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L269) — `POST` (action)
    - [`scopeAccessReviewInstanceContactedReviewersList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L325) — `GET` (action)
    - [`scopeAccessReviewInstanceDecisionsList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L302) — `GET` (action)
    - [`sendReminders`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L291) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L247) — `POST` (action)

### MAR-F4BEB8D54F64D52F

**Operation:** [`Microsoft.AttributeNamespaces.ScopeAccessReviewInstances.scopeAccessReviewInstanceContactedReviewersList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L332)  
**Location:** [`specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp:332:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L332)  
**HTTP:** `GET /{scope}/providers/Microsoft.Authorization/accessReviewScheduleDefinitions/{scheduleDefinitionId}/instances/{id}/contactedReviewers`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /{scope}/providers/Microsoft.Authorization/accessReviewScheduleDefinitions/{scheduleDefinitionId}/instances/{id}/contactedReviewers`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Authorization/accessReviewScheduleDefinitions/instances`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L14)
  - Scope: tenant or provider scope
  - Resource instance path: `/{scope}/providers/Microsoft.Authorization/accessReviewScheduleDefinitions/{scheduleDefinitionId}/instances/{id}`
  - Operations:
    - [`applyDecisions`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L280) — `POST` (action)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L219) — `PUT` (createOrUpdate)
    - [`getById`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L210) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L231) — `GET` (list)
    - [`recordAllDecisions`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L258) — `POST` (action)
    - [`resetDecisions`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L269) — `POST` (action)
    - [`scopeAccessReviewInstanceContactedReviewersList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L325) — `GET` (action)
    - [`scopeAccessReviewInstanceDecisionsList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L302) — `GET` (action)
    - [`sendReminders`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L291) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L247) — `POST` (action)

### MAR-B60DB1A83FE9800C

**Operation:** [`Microsoft.AttributeNamespaces.AccessReviewInstancesAssignedForMyApproval.reviewersList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L412)  
**Location:** [`specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp:412:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L412)  
**HTTP:** `GET /providers/Microsoft.Authorization/accessReviewScheduleDefinitions/{scheduleDefinitionId}/instances/{id}/contactedReviewers`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /providers/Microsoft.Authorization/accessReviewScheduleDefinitions/{scheduleDefinitionId}/instances/{id}/contactedReviewers`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Authorization/accessReviewScheduleDefinitions/instances`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L14)
  - Scope: tenant or provider scope
  - Resource instance path: `/providers/Microsoft.Authorization/accessReviewScheduleDefinitions/{scheduleDefinitionId}/instances/{id}`
  - Operations:
    - [`acceptRecommendations`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L376) — `POST` (action)
    - [`getById`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L367) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L387) — `GET` (list)
    - [`reviewersList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L405) — `GET` (action)
