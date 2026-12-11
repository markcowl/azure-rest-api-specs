# model-as-resource details

- Spec: `specification/security/resource-manager/Microsoft.Security/Security/SecureScoreAPI`
- Source commit: `9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/model-as-resource`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../../documentation/typespec-arm-resource-data/Report_20261211_model-as-resource/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### MAR-BDA8985546EBADF0

**Operation:** [`SecureScoreAPI.SecureScoreControlsOperationGroup.list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/security/resource-manager/Microsoft.Security/Security/SecureScoreAPI/routes.tsp#L28)  
**Location:** [`specification/security/resource-manager/Microsoft.Security/Security/SecureScoreAPI/routes.tsp:28:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/security/resource-manager/Microsoft.Security/Security/SecureScoreAPI/routes.tsp#L28)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Security/secureScoreControls`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.Security/secureScoreControls`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-C7F3233D41EB6F6E

**Operation:** [`SecureScoreAPI.SecureScoreControlDefinitionsOperationGroup.list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/security/resource-manager/Microsoft.Security/Security/SecureScoreAPI/routes.tsp#L52)  
**Location:** [`specification/security/resource-manager/Microsoft.Security/Security/SecureScoreAPI/routes.tsp:52:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/security/resource-manager/Microsoft.Security/Security/SecureScoreAPI/routes.tsp#L52)  
**HTTP:** `GET /providers/Microsoft.Security/secureScoreControlDefinitions`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /providers/Microsoft.Security/secureScoreControlDefinitions`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-ADBDAA5CC43B6D13

**Operation:** [`SecureScoreAPI.SecureScoreControlDefinitionsOperationGroup.listBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/security/resource-manager/Microsoft.Security/Security/SecureScoreAPI/routes.tsp#L63)  
**Location:** [`specification/security/resource-manager/Microsoft.Security/Security/SecureScoreAPI/routes.tsp:63:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/security/resource-manager/Microsoft.Security/Security/SecureScoreAPI/routes.tsp#L63)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Security/secureScoreControlDefinitions`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.Security/secureScoreControlDefinitions`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-374D565B3046EFA3

**Operation:** [`SecureScoreAPI.SecureScoreItems.listBySecureScore`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/security/resource-manager/Microsoft.Security/Security/SecureScoreAPI/SecureScoreItem.tsp#L59)  
**Location:** [`specification/security/resource-manager/Microsoft.Security/Security/SecureScoreAPI/SecureScoreItem.tsp:59:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/security/resource-manager/Microsoft.Security/Security/SecureScoreAPI/SecureScoreItem.tsp#L59)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Security/secureScores/{secureScoreName}/secureScoreControls`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.Security/secureScores/{secureScoreName}/secureScoreControls`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Security/secureScores`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/security/resource-manager/Microsoft.Security/Security/SecureScoreAPI/SecureScoreItem.tsp#L15)
  - Scope: subscription scope
  - Resource instance path: `/subscriptions/{subscriptionId}/providers/Microsoft.Security/secureScores/{secureScoreName}`
  - Operations:
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/security/resource-manager/Microsoft.Security/Security/SecureScoreAPI/SecureScoreItem.tsp#L31) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/security/resource-manager/Microsoft.Security/Security/SecureScoreAPI/SecureScoreItem.tsp#L41) — `GET` (list)
    - [`listBySecureScore`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/security/resource-manager/Microsoft.Security/Security/SecureScoreAPI/SecureScoreItem.tsp#L52) — `GET` (action)
