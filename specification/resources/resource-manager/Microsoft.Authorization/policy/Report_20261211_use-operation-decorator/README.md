# use-operation-decorator details

- Spec: `specification/resources/resource-manager/Microsoft.Authorization/policy`
- Source commit: `4cc015901d05fa33f72a4c24f0fcd6b1ba441e64`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/use-operation-decorator`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261211_use-operation-decorator/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### UOD-4E1DE408746414ED

**Operation:** [`Microsoft.Authorization.PolicyDefinitionVersionsOperationGroup.listAllBuiltins`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/resources/resource-manager/Microsoft.Authorization/policy/routes.tsp#L72)  
**Location:** [`specification/resources/resource-manager/Microsoft.Authorization/policy/routes.tsp:72:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/resources/resource-manager/Microsoft.Authorization/policy/routes.tsp#L72)  
**HTTP:** `POST /providers/Microsoft.Authorization/listPolicyDefinitionVersions`  
**Diagnostic (warning, invalid-operation-type):** Resource POST operation decorator @legacyExtensionResourceOperation must use operationType "action".  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-generic-operation-type):** If the resource classification and HTTP verb are intended, correct operationType on `@legacyExtensionResourceOperation` to `"action"`. Choose the value matching actual semantics (GET permits read, list, or action), retain the exact resource model arguments, and inspect inherited template registrations. Do not add a public decorator alone: every generic decorator's operationType is checked. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `POST /providers/Microsoft.Authorization/listPolicyDefinitionVersions`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `POST`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### UOD-E15A0A11317BBC00

**Operation:** [`Microsoft.Authorization.PolicyDefinitionVersionsOperationGroup.listAllAtManagementGroup`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/resources/resource-manager/Microsoft.Authorization/policy/routes.tsp#L80)  
**Location:** [`specification/resources/resource-manager/Microsoft.Authorization/policy/routes.tsp:80:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/resources/resource-manager/Microsoft.Authorization/policy/routes.tsp#L80)  
**HTTP:** `POST /providers/Microsoft.Management/managementGroups/{managementGroupName}/providers/Microsoft.Authorization/listPolicyDefinitionVersions`  
**Diagnostic (warning, invalid-operation-type):** Resource POST operation decorator @legacyExtensionResourceOperation must use operationType "action".  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-generic-operation-type):** If the resource classification and HTTP verb are intended, correct operationType on `@legacyExtensionResourceOperation` to `"action"`. Choose the value matching actual semantics (GET permits read, list, or action), retain the exact resource model arguments, and inspect inherited template registrations. Do not add a public decorator alone: every generic decorator's operationType is checked. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `POST /providers/Microsoft.Management/managementGroups/{managementGroupName}/providers/Microsoft.Authorization/listPolicyDefinitionVersions`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `POST`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### UOD-75F4244D7E7ECB26

**Operation:** [`Microsoft.Authorization.PolicyDefinitionVersionsOperationGroup.listAll`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/resources/resource-manager/Microsoft.Authorization/policy/routes.tsp#L88)  
**Location:** [`specification/resources/resource-manager/Microsoft.Authorization/policy/routes.tsp:88:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/resources/resource-manager/Microsoft.Authorization/policy/routes.tsp#L88)  
**HTTP:** `POST /subscriptions/{subscriptionId}/providers/Microsoft.Authorization/listPolicyDefinitionVersions`  
**Diagnostic (warning, invalid-operation-type):** Resource POST operation decorator @legacyExtensionResourceOperation must use operationType "action".  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-generic-operation-type):** If the resource classification and HTTP verb are intended, correct operationType on `@legacyExtensionResourceOperation` to `"action"`. Choose the value matching actual semantics (GET permits read, list, or action), retain the exact resource model arguments, and inspect inherited template registrations. Do not add a public decorator alone: every generic decorator's operationType is checked. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `POST /subscriptions/{subscriptionId}/providers/Microsoft.Authorization/listPolicyDefinitionVersions`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `POST`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### UOD-A72538BD395B9901

**Operation:** [`Microsoft.Authorization.PolicySetDefinitionVersionsOperationGroup.listAllBuiltins`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/resources/resource-manager/Microsoft.Authorization/policy/routes.tsp#L99)  
**Location:** [`specification/resources/resource-manager/Microsoft.Authorization/policy/routes.tsp:99:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/resources/resource-manager/Microsoft.Authorization/policy/routes.tsp#L99)  
**HTTP:** `POST /providers/Microsoft.Authorization/listPolicySetDefinitionVersions`  
**Diagnostic (warning, invalid-operation-type):** Resource POST operation decorator @legacyExtensionResourceOperation must use operationType "action".  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-generic-operation-type):** If the resource classification and HTTP verb are intended, correct operationType on `@legacyExtensionResourceOperation` to `"action"`. Choose the value matching actual semantics (GET permits read, list, or action), retain the exact resource model arguments, and inspect inherited template registrations. Do not add a public decorator alone: every generic decorator's operationType is checked. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `POST /providers/Microsoft.Authorization/listPolicySetDefinitionVersions`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `POST`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### UOD-B8695CF24A4F766B

**Operation:** [`Microsoft.Authorization.PolicySetDefinitionVersionsOperationGroup.listAllAtManagementGroup`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/resources/resource-manager/Microsoft.Authorization/policy/routes.tsp#L107)  
**Location:** [`specification/resources/resource-manager/Microsoft.Authorization/policy/routes.tsp:107:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/resources/resource-manager/Microsoft.Authorization/policy/routes.tsp#L107)  
**HTTP:** `POST /providers/Microsoft.Management/managementGroups/{managementGroupName}/providers/Microsoft.Authorization/listPolicySetDefinitionVersions`  
**Diagnostic (warning, invalid-operation-type):** Resource POST operation decorator @legacyExtensionResourceOperation must use operationType "action".  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-generic-operation-type):** If the resource classification and HTTP verb are intended, correct operationType on `@legacyExtensionResourceOperation` to `"action"`. Choose the value matching actual semantics (GET permits read, list, or action), retain the exact resource model arguments, and inspect inherited template registrations. Do not add a public decorator alone: every generic decorator's operationType is checked. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `POST /providers/Microsoft.Management/managementGroups/{managementGroupName}/providers/Microsoft.Authorization/listPolicySetDefinitionVersions`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `POST`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### UOD-84C3CDAFB6CE97EE

**Operation:** [`Microsoft.Authorization.PolicySetDefinitionVersionsOperationGroup.listAll`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/resources/resource-manager/Microsoft.Authorization/policy/routes.tsp#L115)  
**Location:** [`specification/resources/resource-manager/Microsoft.Authorization/policy/routes.tsp:115:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/resources/resource-manager/Microsoft.Authorization/policy/routes.tsp#L115)  
**HTTP:** `POST /subscriptions/{subscriptionId}/providers/Microsoft.Authorization/listPolicySetDefinitionVersions`  
**Diagnostic (warning, invalid-operation-type):** Resource POST operation decorator @legacyExtensionResourceOperation must use operationType "action".  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-generic-operation-type):** If the resource classification and HTTP verb are intended, correct operationType on `@legacyExtensionResourceOperation` to `"action"`. Choose the value matching actual semantics (GET permits read, list, or action), retain the exact resource model arguments, and inspect inherited template registrations. Do not add a public decorator alone: every generic decorator's operationType is checked. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `POST /subscriptions/{subscriptionId}/providers/Microsoft.Authorization/listPolicySetDefinitionVersions`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `POST`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.
