# use-operation-decorator details

- Spec: `specification/sql/resource-manager/Microsoft.Sql/SQL`
- Source commit: `4cc015901d05fa33f72a4c24f0fcd6b1ba441e64`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/use-operation-decorator`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261211_use-operation-decorator/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### UOD-6CBF889D87D062B3

**Operation:** [`Microsoft.Sql.Databases.sensitivityLabelsUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L466)  
**Location:** [`specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp:466:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L466)  
**HTTP:** `PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/currentSensitivityLabels`  
**Diagnostic (warning, missing-resource-decorator):** Resource PATCH operation must be decorated with @armResourceUpdate or @extensionResourceOperation or @legacyResourceOperation or @builtInResourceOperation or @legacyExtensionResourceOperation. Generic ARM resource operation decorators must use operationType "update".  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Confirm this is a resource operation and preserve its intended wire contract. For the reported verb, use `@armResourceUpdate` or `@extensionResourceOperation` or `@legacyResourceOperation` or `@builtInResourceOperation` or `@legacyExtensionResourceOperation` with the exact appropriate resource model(s), or use a matching standard template. For a generic decorator, select operationType `"update"`. Inspect inherited decorators and correct conflicting registrations rather than stacking decorators. If the operation is genuinely provider-scoped, review its parameter and decorator classification first. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/currentSensitivityLabels`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `PATCH`.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Sql/servers/databases`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L15)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}`
  - Operations:
    - [`cancel`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L283) — `POST` (action)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L405) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L93) — `PUT` (createOrUpdate)
    - [`databaseOperationsListByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L268) — `GET` (action)
    - [`databaseUsagesListByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L390) — `GET` (action)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L121) — `DELETE` (delete)
    - [`export`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L305) — `POST` (action)
    - [`failover`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L317) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L70) — `GET` (read)
    - [`importDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L338) — `POST` (action)
    - [`listByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L180) — `GET` (action)
    - [`listByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L560) — `GET` (action)
    - [`listByQuery`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L579) — `GET` (action)
    - [`listByQuery`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L608) — `GET` (action)
    - [`listByServer`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L136) — `GET` (list)
    - [`listCurrentByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L426) — `GET` (action)
    - [`listRecommendedByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L472) — `GET` (action)
    - [`pause`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L361) — `POST` (action)
    - [`recommendedSensitivityLabelsUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L504) — `PATCH` (action)
    - [`rename`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L351) — `POST` (action)
    - [`resume`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L369) — `POST` (action)
    - [`revalidate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L222) — `POST` (action)
    - [`revert`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L245) — `POST` (action)
    - [`sensitivityLabelsListByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L520) — `GET` (action)
    - [`sensitivityLabelsUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L456) — `PATCH` (action)
    - [`synapseLinkWorkspacesListByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L542) — `GET` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L112) — `PATCH` (update)
    - [`upgradeDataWarehouse`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L377) — `POST` (action)

### UOD-78389A33C90E3679

**Operation:** [`Microsoft.Sql.Databases.recommendedSensitivityLabelsUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L514)  
**Location:** [`specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp:514:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L514)  
**HTTP:** `PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/recommendedSensitivityLabels`  
**Diagnostic (warning, missing-resource-decorator):** Resource PATCH operation must be decorated with @armResourceUpdate or @extensionResourceOperation or @legacyResourceOperation or @builtInResourceOperation or @legacyExtensionResourceOperation. Generic ARM resource operation decorators must use operationType "update".  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Confirm this is a resource operation and preserve its intended wire contract. For the reported verb, use `@armResourceUpdate` or `@extensionResourceOperation` or `@legacyResourceOperation` or `@builtInResourceOperation` or `@legacyExtensionResourceOperation` with the exact appropriate resource model(s), or use a matching standard template. For a generic decorator, select operationType `"update"`. Inspect inherited decorators and correct conflicting registrations rather than stacking decorators. If the operation is genuinely provider-scoped, review its parameter and decorator classification first. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/recommendedSensitivityLabels`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `PATCH`.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Sql/servers/databases`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L15)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}`
  - Operations:
    - [`cancel`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L283) — `POST` (action)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L405) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L93) — `PUT` (createOrUpdate)
    - [`databaseOperationsListByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L268) — `GET` (action)
    - [`databaseUsagesListByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L390) — `GET` (action)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L121) — `DELETE` (delete)
    - [`export`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L305) — `POST` (action)
    - [`failover`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L317) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L70) — `GET` (read)
    - [`importDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L338) — `POST` (action)
    - [`listByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L180) — `GET` (action)
    - [`listByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L560) — `GET` (action)
    - [`listByQuery`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L579) — `GET` (action)
    - [`listByQuery`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L608) — `GET` (action)
    - [`listByServer`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L136) — `GET` (list)
    - [`listCurrentByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L426) — `GET` (action)
    - [`listRecommendedByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L472) — `GET` (action)
    - [`pause`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L361) — `POST` (action)
    - [`recommendedSensitivityLabelsUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L504) — `PATCH` (action)
    - [`rename`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L351) — `POST` (action)
    - [`resume`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L369) — `POST` (action)
    - [`revalidate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L222) — `POST` (action)
    - [`revert`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L245) — `POST` (action)
    - [`sensitivityLabelsListByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L520) — `GET` (action)
    - [`sensitivityLabelsUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L456) — `PATCH` (action)
    - [`synapseLinkWorkspacesListByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L542) — `GET` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L112) — `PATCH` (update)
    - [`upgradeDataWarehouse`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L377) — `POST` (action)

### UOD-137191588712BFB9

**Operation:** [`Microsoft.Sql.DataMaskingPolicies.dataMaskingRulesCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/DataMaskingPolicy.tsp#L144)  
**Location:** [`specification/sql/resource-manager/Microsoft.Sql/SQL/DataMaskingPolicy.tsp:144:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/DataMaskingPolicy.tsp#L144)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/dataMaskingPolicies/{dataMaskingPolicyName}/rules/{dataMaskingRuleName}`  
**Diagnostic (warning, invalid-operation-type):** Resource PUT operation decorator @legacyResourceOperation must use operationType "createOrUpdate".  
**Correlation:** `matched`  
**Recommendation (correct-generic-operation-type):** If the resource classification and HTTP verb are intended, correct operationType on `@legacyResourceOperation` to `"createOrUpdate"`. Choose the value matching actual semantics (GET permits read, list, or action), retain the exact resource model arguments, and inspect inherited template registrations. Do not add a public decorator alone: every generic decorator's operationType is checked. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/dataMaskingPolicies/{dataMaskingPolicyName}/rules/{dataMaskingRuleName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `PUT`.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Sql/servers/databases/dataMaskingPolicies`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/DataMaskingPolicy.tsp#L15)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/dataMaskingPolicies/{dataMaskingPolicyName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/DataMaskingPolicy.tsp#L105) — `PUT` (createOrUpdate)
    - [`dataMaskingRulesCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/DataMaskingPolicy.tsp#L136) — `PUT` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/DataMaskingPolicy.tsp#L97) — `GET` (read)
    - [`listByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/DataMaskingPolicy.tsp#L113) — `GET` (action)

### UOD-7E31E4437D9E93A9

**Operation:** [`Microsoft.Sql.ManagedDatabases.managedDatabaseSensitivityLabelsUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L284)  
**Location:** [`specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp:284:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L284)  
**HTTP:** `PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/databases/{databaseName}/currentSensitivityLabels`  
**Diagnostic (warning, missing-resource-decorator):** Resource PATCH operation must be decorated with @armResourceUpdate or @extensionResourceOperation or @legacyResourceOperation or @builtInResourceOperation or @legacyExtensionResourceOperation. Generic ARM resource operation decorators must use operationType "update".  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Confirm this is a resource operation and preserve its intended wire contract. For the reported verb, use `@armResourceUpdate` or `@extensionResourceOperation` or `@legacyResourceOperation` or `@builtInResourceOperation` or `@legacyExtensionResourceOperation` with the exact appropriate resource model(s), or use a matching standard template. For a generic decorator, select operationType `"update"`. Inspect inherited decorators and correct conflicting registrations rather than stacking decorators. If the operation is genuinely provider-scoped, review its parameter and decorator classification first. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/databases/{databaseName}/currentSensitivityLabels`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `PATCH`.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Sql/managedInstances/databases`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/databases/{databaseName}`
  - Operations:
    - [`cancelMove`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L136) — `POST` (action)
    - [`completeMove`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L149) — `POST` (action)
    - [`completeRestore`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L162) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L40) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L71) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L32) — `GET` (read)
    - [`listByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L94) — `GET` (action)
    - [`listByInstance`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L86) — `GET` (list)
    - [`listCurrentByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L240) — `GET` (action)
    - [`listRecommendedByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L290) — `GET` (action)
    - [`managedDatabaseRecommendedSensitivityLabelsUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L324) — `PATCH` (action)
    - [`managedDatabaseSecurityEventsListByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L200) — `GET` (action)
    - [`managedDatabaseSensitivityLabelsListByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L342) — `GET` (action)
    - [`managedDatabaseSensitivityLabelsUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L272) — `PATCH` (action)
    - [`reevaluateInaccessibleDatabaseState`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L175) — `POST` (action)
    - [`startMove`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L187) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L59) — `PATCH` (update)

### UOD-976F91055EFAF720

**Operation:** [`Microsoft.Sql.ManagedDatabases.managedDatabaseRecommendedSensitivityLabelsUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L336)  
**Location:** [`specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp:336:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L336)  
**HTTP:** `PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/databases/{databaseName}/recommendedSensitivityLabels`  
**Diagnostic (warning, missing-resource-decorator):** Resource PATCH operation must be decorated with @armResourceUpdate or @extensionResourceOperation or @legacyResourceOperation or @builtInResourceOperation or @legacyExtensionResourceOperation. Generic ARM resource operation decorators must use operationType "update".  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Confirm this is a resource operation and preserve its intended wire contract. For the reported verb, use `@armResourceUpdate` or `@extensionResourceOperation` or `@legacyResourceOperation` or `@builtInResourceOperation` or `@legacyExtensionResourceOperation` with the exact appropriate resource model(s), or use a matching standard template. For a generic decorator, select operationType `"update"`. Inspect inherited decorators and correct conflicting registrations rather than stacking decorators. If the operation is genuinely provider-scoped, review its parameter and decorator classification first. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/databases/{databaseName}/recommendedSensitivityLabels`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `PATCH`.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Sql/managedInstances/databases`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/databases/{databaseName}`
  - Operations:
    - [`cancelMove`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L136) — `POST` (action)
    - [`completeMove`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L149) — `POST` (action)
    - [`completeRestore`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L162) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L40) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L71) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L32) — `GET` (read)
    - [`listByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L94) — `GET` (action)
    - [`listByInstance`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L86) — `GET` (list)
    - [`listCurrentByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L240) — `GET` (action)
    - [`listRecommendedByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L290) — `GET` (action)
    - [`managedDatabaseRecommendedSensitivityLabelsUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L324) — `PATCH` (action)
    - [`managedDatabaseSecurityEventsListByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L200) — `GET` (action)
    - [`managedDatabaseSensitivityLabelsListByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L342) — `GET` (action)
    - [`managedDatabaseSensitivityLabelsUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L272) — `PATCH` (action)
    - [`reevaluateInaccessibleDatabaseState`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L175) — `POST` (action)
    - [`startMove`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L187) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L59) — `PATCH` (update)

### UOD-EEEF86F42D3400A2

**Operation:** [`Microsoft.Sql.ReaderEndpointsList.listByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/ReaderEndpoint.tsp#L264)  
**Location:** [`specification/sql/resource-manager/Microsoft.Sql/SQL/ReaderEndpoint.tsp:264:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/ReaderEndpoint.tsp#L264)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/readerEndpoints`  
**Diagnostic (warning, missing-resource-decorator):** Resource GET operation must be decorated with @armResourceRead or @armResourceList or @armResourceAction or @extensionResourceOperation or @legacyResourceOperation or @builtInResourceOperation or @legacyExtensionResourceOperation. Generic ARM resource operation decorators must use operationType "read" or "list" or "action".  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Confirm this is a resource operation and preserve its intended wire contract. For the reported verb, use `@armResourceRead` or `@armResourceList` or `@armResourceAction` or `@extensionResourceOperation` or `@legacyResourceOperation` or `@builtInResourceOperation` or `@legacyExtensionResourceOperation` with the exact appropriate resource model(s), or use a matching standard template. For a generic decorator, select operationType `"read"` or `"list"` or `"action"`. Inspect inherited decorators and correct conflicting registrations rather than stacking decorators. If the operation is genuinely provider-scoped, review its parameter and decorator classification first. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/readerEndpoints`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### UOD-8377D5C9BBA6F4DA

**Operation:** [`Microsoft.Sql.Servers.replace`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L161)  
**Location:** [`specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp:161:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L161)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/firewallRules`  
**Diagnostic (warning, missing-resource-decorator):** Resource PUT operation must be decorated with @armResourceCreateOrUpdate or @extensionResourceOperation or @legacyResourceOperation or @builtInResourceOperation or @legacyExtensionResourceOperation. Generic ARM resource operation decorators must use operationType "createOrUpdate".  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Confirm this is a resource operation and preserve its intended wire contract. For the reported verb, use `@armResourceCreateOrUpdate` or `@extensionResourceOperation` or `@legacyResourceOperation` or `@builtInResourceOperation` or `@legacyExtensionResourceOperation` with the exact appropriate resource model(s), or use a matching standard template. For a generic decorator, select operationType `"createOrUpdate"`. Inspect inherited decorators and correct conflicting registrations rather than stacking decorators. If the operation is genuinely provider-scoped, review its parameter and decorator classification first. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/firewallRules`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `PUT`.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Sql/servers`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}`
  - Operations:
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L238) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L59) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L87) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L42) — `GET` (read)
    - [`importDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L197) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L119) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L102) — `GET` (list)
    - [`listByServer`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L167) — `GET` (action)
    - [`listInaccessibleByServer`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L136) — `GET` (action)
    - [`refreshStatus`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L210) — `POST` (action)
    - [`replace`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L151) — `PUT` (action)
    - [`serverOperationsListByServer`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L182) — `GET` (action)
    - [`serverUsagesListByServer`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L223) — `GET` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L78) — `PATCH` (update)
