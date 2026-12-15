# model-as-resource details

- Spec: `specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview`
- Source commit: `27731940fbefb9f976cc56b92e67d51983c471d6`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/model-as-resource`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../../documentation/typespec-arm-resource-data/Report_20261214_model-as-resource/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### MAR-C3A7BA8A7EEA8D89

**Operation:** [`Microsoft.AttributeNamespaces.AccessReviewHistoryDefinitions.accessReviewHistoryDefinitionInstancesList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp#L129)  
**Location:** [`specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp:129:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp#L129)  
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

- [`Microsoft.Authorization/accessReviewHistoryDefinitions`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp#L13)
  - Scope: subscription scope
  - Resource instance path: `/subscriptions/{subscriptionId}/providers/Microsoft.Authorization/accessReviewHistoryDefinitions/{historyDefinitionId}`
  - Operations:
    - [`accessReviewHistoryDefinitionInstancesList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp#L121) — `GET` (action)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp#L60) — `PUT` (createOrUpdate)
    - [`deleteById`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp#L74) — `DELETE` (delete)
    - [`generateDownloadUri`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp#L101) — `POST` (action)
    - [`getById`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp#L50) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp#L84) — `GET` (list)

### MAR-7DA03C45F6889530

**Operation:** [`Microsoft.AttributeNamespaces.ScopeAccessReviewHistoryDefinitions.scopeAccessReviewHistoryDefinitionInstancesList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp#L243)  
**Location:** [`specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp:243:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp#L243)  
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

- [`Microsoft.Authorization/accessReviewHistoryDefinitions`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp#L13)
  - Scope: tenant or provider scope
  - Resource instance path: `/{scope}/providers/Microsoft.Authorization/accessReviewHistoryDefinitions/{historyDefinitionId}`
  - Operations:
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp#L174) — `PUT` (createOrUpdate)
    - [`deleteById`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp#L188) — `DELETE` (delete)
    - [`generateDownloadUri`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp#L215) — `POST` (action)
    - [`getById`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp#L164) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp#L198) — `GET` (list)
    - [`scopeAccessReviewHistoryDefinitionInstancesList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp#L235) — `GET` (action)

### MAR-0D3341207A2CE67F

**Operation:** [`Microsoft.AttributeNamespaces.AccessReviewInstances.accessReviewInstanceDecisionsList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L156)  
**Location:** [`specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp:156:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L156)  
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

- [`Microsoft.Authorization/accessReviewScheduleDefinitions/instances`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L14)
  - Scope: subscription scope
  - Resource instance path: `/subscriptions/{subscriptionId}/providers/Microsoft.Authorization/accessReviewScheduleDefinitions/{scheduleDefinitionId}/instances/{id}`
  - Operations:
    - [`accessReviewInstanceContactedReviewersList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L170) — `GET` (action)
    - [`accessReviewInstanceDecisionsList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L146) — `GET` (action)
    - [`applyDecisions`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L122) — `POST` (action)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L68) — `PUT` (createOrUpdate)
    - [`getById`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L58) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L81) — `GET` (list)
    - [`resetDecisions`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L110) — `POST` (action)
    - [`sendReminders`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L134) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L98) — `POST` (action)

### MAR-908B06F98E0AA59D

**Operation:** [`Microsoft.AttributeNamespaces.AccessReviewInstances.accessReviewInstanceContactedReviewersList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L178)  
**Location:** [`specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp:178:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L178)  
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

- [`Microsoft.Authorization/accessReviewScheduleDefinitions/instances`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L14)
  - Scope: subscription scope
  - Resource instance path: `/subscriptions/{subscriptionId}/providers/Microsoft.Authorization/accessReviewScheduleDefinitions/{scheduleDefinitionId}/instances/{id}`
  - Operations:
    - [`accessReviewInstanceContactedReviewersList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L170) — `GET` (action)
    - [`accessReviewInstanceDecisionsList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L146) — `GET` (action)
    - [`applyDecisions`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L122) — `POST` (action)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L68) — `PUT` (createOrUpdate)
    - [`getById`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L58) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L81) — `GET` (list)
    - [`resetDecisions`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L110) — `POST` (action)
    - [`sendReminders`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L134) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L98) — `POST` (action)

### MAR-966CBA958EE88FB3

**Operation:** [`Microsoft.AttributeNamespaces.ScopeAccessReviewInstances.scopeAccessReviewInstanceDecisionsList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L329)  
**Location:** [`specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp:329:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L329)  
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

- [`Microsoft.Authorization/accessReviewScheduleDefinitions/instances`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L14)
  - Scope: tenant or provider scope
  - Resource instance path: `/{scope}/providers/Microsoft.Authorization/accessReviewScheduleDefinitions/{scheduleDefinitionId}/instances/{id}`
  - Operations:
    - [`applyDecisions`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L295) — `POST` (action)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L229) — `PUT` (createOrUpdate)
    - [`getById`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L219) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L242) — `GET` (list)
    - [`recordAllDecisions`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L271) — `POST` (action)
    - [`resetDecisions`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L283) — `POST` (action)
    - [`scopeAccessReviewInstanceContactedReviewersList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L343) — `GET` (action)
    - [`scopeAccessReviewInstanceDecisionsList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L319) — `GET` (action)
    - [`sendReminders`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L307) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L259) — `POST` (action)

### MAR-5AABBA563914E39D

**Operation:** [`Microsoft.AttributeNamespaces.ScopeAccessReviewInstances.scopeAccessReviewInstanceContactedReviewersList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L351)  
**Location:** [`specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp:351:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L351)  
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

- [`Microsoft.Authorization/accessReviewScheduleDefinitions/instances`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L14)
  - Scope: tenant or provider scope
  - Resource instance path: `/{scope}/providers/Microsoft.Authorization/accessReviewScheduleDefinitions/{scheduleDefinitionId}/instances/{id}`
  - Operations:
    - [`applyDecisions`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L295) — `POST` (action)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L229) — `PUT` (createOrUpdate)
    - [`getById`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L219) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L242) — `GET` (list)
    - [`recordAllDecisions`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L271) — `POST` (action)
    - [`resetDecisions`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L283) — `POST` (action)
    - [`scopeAccessReviewInstanceContactedReviewersList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L343) — `GET` (action)
    - [`scopeAccessReviewInstanceDecisionsList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L319) — `GET` (action)
    - [`sendReminders`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L307) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L259) — `POST` (action)

### MAR-3B2E12D042D95593

**Operation:** [`Microsoft.AttributeNamespaces.AccessReviewInstancesAssignedForMyApproval.reviewersList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L435)  
**Location:** [`specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp:435:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L435)  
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

- [`Microsoft.Authorization/accessReviewScheduleDefinitions/instances`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L14)
  - Scope: tenant or provider scope
  - Resource instance path: `/providers/Microsoft.Authorization/accessReviewScheduleDefinitions/{scheduleDefinitionId}/instances/{id}`
  - Operations:
    - [`acceptRecommendations`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L396) — `POST` (action)
    - [`getById`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L386) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L408) — `GET` (list)
    - [`reviewersList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewInstance.tsp#L427) — `GET` (action)
