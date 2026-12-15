# arm-resource-action-attachment details

- Spec: `specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview`
- Source commit: `7efda05c149aa3e70039cc4550335f58c321e763`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/arm-resource-action-attachment`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../../documentation/typespec-arm-resource-data/Report_20261214_action_attachment/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### ARAA-705689B2DD175A6D

**Operation:** [`Microsoft.AttributeNamespaces.AccessReviewHistoryDefinitions.generateDownloadUri`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp#L106)  
**Location:** [`specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp:106:3`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp#L106)  
**HTTP:** `POST /subscriptions/{subscriptionId}/providers/Microsoft.Authorization/accessReviewHistoryDefinitions/{historyDefinitionId}/instances/{instanceId}/generateDownloadUri`  
**Diagnostic (warning, ancestor-resource-action):** The action should be attached to the appropriate resource. The operation path contains the resource segment 'instances/{instanceId}' beyond the instance path of resource 'AccessReviewHistoryDefinition'. Correct the path, or attach the action operation to the appropriate resource, creating intermediate resources if necessary.  
**Correlation:** `matched`  
**Recommendation (reattach-resource-action):** The action should be attached to the appropriate resource, using the last child type/{name} segment `instances/{instanceId}` in the operation path. If the route is correct, attach the action to that child resource and register intermediate resources if necessary; if the extra segments are accidental, correct the route instead. Preserve the intended wire contract. The suggested remediation has not been validated.

**Bicep parity:** Matches the Bicep [“Action attached to an ancestor resource (extra resource segments in the route)”](https://github.com/markcowl/azure-rest-api-specs/blob/ca201401d16ab59a0049b49d113d2b6930abe6e6/Report_20261208_arm-bicep-parity/poro-gaps.md#registered-ancestor) candidate.

- Candidate: BPC-B33879F8E898D77D; Bicep issue [`Microsoft.Authorization/accessReviewHistoryDefinitions/instances`](https://github.com/markcowl/azure-rest-api-specs/blob/ca201401d16ab59a0049b49d113d2b6930abe6e6/Report_20261208_arm-bicep-parity/specs/authorization__resource-manager__Microsoft.Authorization__Authorization__AccessReview.md) — Bicep function `generateDownloadUri` on `Microsoft.Authorization/accessReviewHistoryDefinitions/instances`: the POST exists in TypeSpec but is an action on `Microsoft.Authorization/accessReviewHistoryDefinitions`.
- Bicep analysis: POST `Microsoft.Authorization/accessReviewHistoryDefinitions/{historyDefinitionId}/instances/{instanceId}/generateDownloadUri` is an action on `AccessReviewHistoryDefinition` (`Microsoft.Authorization/accessReviewHistoryDefinitions/{historyDefinitionId}`), but the action path has extra segments `/instances/{instanceId}` that are not modeled as a resource.
- Owner agreement (`agrees`): The rule reports this operation, and its terminal segment `instances/{instanceId}` names the same owner type as the Bicep issue (`Microsoft.Authorization/accessReviewHistoryDefinitions/instances`).
- [Source at Bicep specs commit `7008c2cc8b`](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp#L97)

**Evidence:**

- The semantic operation resolves to `POST /subscriptions/{subscriptionId}/providers/Microsoft.Authorization/accessReviewHistoryDefinitions/{historyDefinitionId}/instances/{instanceId}/generateDownloadUri`.
- The diagnostic names the referenced model `AccessReviewHistoryDefinition`.
- 1 resolved resource record(s) contain the exact semantic operation.
- Current registered owner(s): `Microsoft.Authorization/accessReviewHistoryDefinitions` at `/subscriptions/{subscriptionId}/providers/Microsoft.Authorization/accessReviewHistoryDefinitions/{historyDefinitionId}`.

**Correlated resource records and operations:**

- [`Microsoft.Authorization/accessReviewHistoryDefinitions`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp#L13)
  - Scope: subscription scope
  - Resource instance path: `/subscriptions/{subscriptionId}/providers/Microsoft.Authorization/accessReviewHistoryDefinitions/{historyDefinitionId}`
  - Operations:
    - [`accessReviewHistoryDefinitionInstancesList`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp#L121) — `GET` (action)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp#L60) — `PUT` (createOrUpdate)
    - [`deleteById`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp#L74) — `DELETE` (delete)
    - [`generateDownloadUri`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp#L101) — `POST` (action)
    - [`getById`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp#L50) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp#L84) — `GET` (list)

### ARAA-667DEA935D253531

**Operation:** [`Microsoft.AttributeNamespaces.ScopeAccessReviewHistoryDefinitions.generateDownloadUri`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp#L220)  
**Location:** [`specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp:220:3`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp#L220)  
**HTTP:** `POST /{scope}/providers/Microsoft.Authorization/accessReviewHistoryDefinitions/{historyDefinitionId}/instances/{instanceId}/generateDownloadUri`  
**Diagnostic (warning, ancestor-resource-action):** The action should be attached to the appropriate resource. The operation path contains the resource segment 'instances/{instanceId}' beyond the instance path of resource 'AccessReviewHistoryDefinition'. Correct the path, or attach the action operation to the appropriate resource, creating intermediate resources if necessary.  
**Correlation:** `matched`  
**Recommendation (reattach-resource-action):** The action should be attached to the appropriate resource, using the last child type/{name} segment `instances/{instanceId}` in the operation path. If the route is correct, attach the action to that child resource and register intermediate resources if necessary; if the extra segments are accidental, correct the route instead. Preserve the intended wire contract. The suggested remediation has not been validated.

**Bicep parity:** Matches the Bicep [“Action attached to an ancestor resource (extra resource segments in the route)”](https://github.com/markcowl/azure-rest-api-specs/blob/ca201401d16ab59a0049b49d113d2b6930abe6e6/Report_20261208_arm-bicep-parity/poro-gaps.md#registered-ancestor) candidate.

- Candidate: BPC-2738CA34BE76F3A1; Bicep issue [`Microsoft.Authorization/accessReviewHistoryDefinitions/instances`](https://github.com/markcowl/azure-rest-api-specs/blob/ca201401d16ab59a0049b49d113d2b6930abe6e6/Report_20261208_arm-bicep-parity/specs/authorization__resource-manager__Microsoft.Authorization__Authorization__AccessReview.md) — Bicep function `generateDownloadUri` on `Microsoft.Authorization/accessReviewHistoryDefinitions/instances`: the POST exists in TypeSpec but is an action on `Microsoft.Authorization/accessReviewHistoryDefinitions`.
- Bicep analysis: POST `Microsoft.Authorization/accessReviewHistoryDefinitions/{historyDefinitionId}/instances/{instanceId}/generateDownloadUri` is an action on `AccessReviewHistoryDefinition` (`Microsoft.Authorization/accessReviewHistoryDefinitions/{historyDefinitionId}`), but the action path has extra segments `/instances/{instanceId}` that are not modeled as a resource.
- Owner agreement (`agrees`): The rule reports this operation, and its terminal segment `instances/{instanceId}` names the same owner type as the Bicep issue (`Microsoft.Authorization/accessReviewHistoryDefinitions/instances`).
- [Source at Bicep specs commit `7008c2cc8b`](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp#L205)

**Evidence:**

- The semantic operation resolves to `POST /{scope}/providers/Microsoft.Authorization/accessReviewHistoryDefinitions/{historyDefinitionId}/instances/{instanceId}/generateDownloadUri`.
- The diagnostic names the referenced model `AccessReviewHistoryDefinition`.
- 1 resolved resource record(s) contain the exact semantic operation.
- Current registered owner(s): `Microsoft.Authorization/accessReviewHistoryDefinitions` at `/{scope}/providers/Microsoft.Authorization/accessReviewHistoryDefinitions/{historyDefinitionId}`.

**Correlated resource records and operations:**

- [`Microsoft.Authorization/accessReviewHistoryDefinitions`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp#L13)
  - Scope: tenant or provider scope
  - Resource instance path: `/{scope}/providers/Microsoft.Authorization/accessReviewHistoryDefinitions/{historyDefinitionId}`
  - Operations:
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp#L174) — `PUT` (createOrUpdate)
    - [`deleteById`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp#L188) — `DELETE` (delete)
    - [`generateDownloadUri`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp#L215) — `POST` (action)
    - [`getById`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp#L164) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp#L198) — `GET` (list)
    - [`scopeAccessReviewHistoryDefinitionInstancesList`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/AccessReview/AccessReviewHistoryDefinition.tsp#L235) — `GET` (action)
