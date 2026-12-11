# model-as-resource details

- Spec: `specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB`
- Source commit: `9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/model-as-resource`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261211_model-as-resource/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### MAR-18EE4AA9F22BA0CF

**Operation:** [`Microsoft.DocumentDB.DatabaseAccounts.createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/DatabaseAccountGetResults.tsp#L58)  
**Location:** [`specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/DatabaseAccountGetResults.tsp:58:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/DatabaseAccountGetResults.tsp#L58)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}`  
**Diagnostic (warning, model-as-resource):** This PUT operation looks like a resource operation. Use @armResourceCreateOrUpdate or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceCreateOrUpdate` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `PUT`.
- The rule recommends `@armResourceCreateOrUpdate` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-0BA5061A482D11EB

**Operation:** [`Microsoft.DocumentDB.NotebookWorkspaces.createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/NotebookWorkspace.tsp#L43)  
**Location:** [`specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/NotebookWorkspace.tsp:43:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/NotebookWorkspace.tsp#L43)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/notebookWorkspaces/{notebookWorkspaceName}`  
**Diagnostic (warning, model-as-resource):** This PUT operation looks like a resource operation. Use @armResourceCreateOrUpdate or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceCreateOrUpdate` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/databaseAccounts/{accountName}/notebookWorkspaces/{notebookWorkspaceName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `PUT`.
- The rule recommends `@armResourceCreateOrUpdate` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-6FB3A6E790B4C908

**Operation:** [`Microsoft.DocumentDB.RestorableDatabaseAccountGetResults.list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L63)  
**Location:** [`specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp:63:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L63)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.DocumentDB/locations/{location}/restorableDatabaseAccounts/{instanceId}/restorableSqlDatabases`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.DocumentDB/locations/{location}/restorableDatabaseAccounts/{instanceId}/restorableSqlDatabases`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.DocumentDB/locations/restorableDatabaseAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L14)
  - Scope: subscription scope
  - Resource instance path: `/subscriptions/{subscriptionId}/providers/Microsoft.DocumentDB/locations/{location}/restorableDatabaseAccounts/{instanceId}`
  - Operations:
    - [`getByLocation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L37) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L57) — `GET` (action)
    - [`listByLocation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L46) — `GET` (list)
    - [`restorableGremlinDatabasesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L163) — `GET` (action)
    - [`restorableGremlinGraphsList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L177) — `GET` (action)
    - [`restorableGremlinResourcesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L210) — `GET` (action)
    - [`restorableMongodbCollectionsList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L133) — `GET` (action)
    - [`restorableMongodbDatabasesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L119) — `GET` (action)
    - [`restorableMongodbResourcesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L148) — `GET` (action)
    - [`restorableSqlContainersList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L71) — `GET` (action)
    - [`restorableSqlResourcesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L104) — `GET` (action)
    - [`restorableTableResourcesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L252) — `GET` (action)
    - [`restorableTablesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L225) — `GET` (action)

### MAR-F482DAF098FA7D65

**Operation:** [`Microsoft.DocumentDB.RestorableDatabaseAccountGetResults.restorableSqlContainersList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L77)  
**Location:** [`specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp:77:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L77)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.DocumentDB/locations/{location}/restorableDatabaseAccounts/{instanceId}/restorableSqlContainers`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.DocumentDB/locations/{location}/restorableDatabaseAccounts/{instanceId}/restorableSqlContainers`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.DocumentDB/locations/restorableDatabaseAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L14)
  - Scope: subscription scope
  - Resource instance path: `/subscriptions/{subscriptionId}/providers/Microsoft.DocumentDB/locations/{location}/restorableDatabaseAccounts/{instanceId}`
  - Operations:
    - [`getByLocation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L37) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L57) — `GET` (action)
    - [`listByLocation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L46) — `GET` (list)
    - [`restorableGremlinDatabasesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L163) — `GET` (action)
    - [`restorableGremlinGraphsList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L177) — `GET` (action)
    - [`restorableGremlinResourcesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L210) — `GET` (action)
    - [`restorableMongodbCollectionsList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L133) — `GET` (action)
    - [`restorableMongodbDatabasesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L119) — `GET` (action)
    - [`restorableMongodbResourcesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L148) — `GET` (action)
    - [`restorableSqlContainersList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L71) — `GET` (action)
    - [`restorableSqlResourcesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L104) — `GET` (action)
    - [`restorableTableResourcesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L252) — `GET` (action)
    - [`restorableTablesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L225) — `GET` (action)

### MAR-108E2BF708FFD6C2

**Operation:** [`Microsoft.DocumentDB.RestorableDatabaseAccountGetResults.restorableSqlResourcesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L110)  
**Location:** [`specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp:110:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L110)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.DocumentDB/locations/{location}/restorableDatabaseAccounts/{instanceId}/restorableSqlResources`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.DocumentDB/locations/{location}/restorableDatabaseAccounts/{instanceId}/restorableSqlResources`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.DocumentDB/locations/restorableDatabaseAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L14)
  - Scope: subscription scope
  - Resource instance path: `/subscriptions/{subscriptionId}/providers/Microsoft.DocumentDB/locations/{location}/restorableDatabaseAccounts/{instanceId}`
  - Operations:
    - [`getByLocation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L37) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L57) — `GET` (action)
    - [`listByLocation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L46) — `GET` (list)
    - [`restorableGremlinDatabasesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L163) — `GET` (action)
    - [`restorableGremlinGraphsList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L177) — `GET` (action)
    - [`restorableGremlinResourcesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L210) — `GET` (action)
    - [`restorableMongodbCollectionsList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L133) — `GET` (action)
    - [`restorableMongodbDatabasesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L119) — `GET` (action)
    - [`restorableMongodbResourcesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L148) — `GET` (action)
    - [`restorableSqlContainersList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L71) — `GET` (action)
    - [`restorableSqlResourcesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L104) — `GET` (action)
    - [`restorableTableResourcesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L252) — `GET` (action)
    - [`restorableTablesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L225) — `GET` (action)

### MAR-66ADC8656AC86C3B

**Operation:** [`Microsoft.DocumentDB.RestorableDatabaseAccountGetResults.restorableMongodbDatabasesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L125)  
**Location:** [`specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp:125:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L125)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.DocumentDB/locations/{location}/restorableDatabaseAccounts/{instanceId}/restorableMongodbDatabases`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.DocumentDB/locations/{location}/restorableDatabaseAccounts/{instanceId}/restorableMongodbDatabases`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.DocumentDB/locations/restorableDatabaseAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L14)
  - Scope: subscription scope
  - Resource instance path: `/subscriptions/{subscriptionId}/providers/Microsoft.DocumentDB/locations/{location}/restorableDatabaseAccounts/{instanceId}`
  - Operations:
    - [`getByLocation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L37) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L57) — `GET` (action)
    - [`listByLocation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L46) — `GET` (list)
    - [`restorableGremlinDatabasesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L163) — `GET` (action)
    - [`restorableGremlinGraphsList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L177) — `GET` (action)
    - [`restorableGremlinResourcesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L210) — `GET` (action)
    - [`restorableMongodbCollectionsList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L133) — `GET` (action)
    - [`restorableMongodbDatabasesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L119) — `GET` (action)
    - [`restorableMongodbResourcesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L148) — `GET` (action)
    - [`restorableSqlContainersList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L71) — `GET` (action)
    - [`restorableSqlResourcesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L104) — `GET` (action)
    - [`restorableTableResourcesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L252) — `GET` (action)
    - [`restorableTablesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L225) — `GET` (action)

### MAR-E6870F4F514EB8A3

**Operation:** [`Microsoft.DocumentDB.RestorableDatabaseAccountGetResults.restorableMongodbCollectionsList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L139)  
**Location:** [`specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp:139:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L139)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.DocumentDB/locations/{location}/restorableDatabaseAccounts/{instanceId}/restorableMongodbCollections`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.DocumentDB/locations/{location}/restorableDatabaseAccounts/{instanceId}/restorableMongodbCollections`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.DocumentDB/locations/restorableDatabaseAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L14)
  - Scope: subscription scope
  - Resource instance path: `/subscriptions/{subscriptionId}/providers/Microsoft.DocumentDB/locations/{location}/restorableDatabaseAccounts/{instanceId}`
  - Operations:
    - [`getByLocation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L37) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L57) — `GET` (action)
    - [`listByLocation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L46) — `GET` (list)
    - [`restorableGremlinDatabasesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L163) — `GET` (action)
    - [`restorableGremlinGraphsList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L177) — `GET` (action)
    - [`restorableGremlinResourcesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L210) — `GET` (action)
    - [`restorableMongodbCollectionsList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L133) — `GET` (action)
    - [`restorableMongodbDatabasesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L119) — `GET` (action)
    - [`restorableMongodbResourcesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L148) — `GET` (action)
    - [`restorableSqlContainersList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L71) — `GET` (action)
    - [`restorableSqlResourcesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L104) — `GET` (action)
    - [`restorableTableResourcesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L252) — `GET` (action)
    - [`restorableTablesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L225) — `GET` (action)

### MAR-DDD305A37CB82D1E

**Operation:** [`Microsoft.DocumentDB.RestorableDatabaseAccountGetResults.restorableMongodbResourcesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L154)  
**Location:** [`specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp:154:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L154)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.DocumentDB/locations/{location}/restorableDatabaseAccounts/{instanceId}/restorableMongodbResources`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.DocumentDB/locations/{location}/restorableDatabaseAccounts/{instanceId}/restorableMongodbResources`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.DocumentDB/locations/restorableDatabaseAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L14)
  - Scope: subscription scope
  - Resource instance path: `/subscriptions/{subscriptionId}/providers/Microsoft.DocumentDB/locations/{location}/restorableDatabaseAccounts/{instanceId}`
  - Operations:
    - [`getByLocation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L37) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L57) — `GET` (action)
    - [`listByLocation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L46) — `GET` (list)
    - [`restorableGremlinDatabasesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L163) — `GET` (action)
    - [`restorableGremlinGraphsList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L177) — `GET` (action)
    - [`restorableGremlinResourcesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L210) — `GET` (action)
    - [`restorableMongodbCollectionsList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L133) — `GET` (action)
    - [`restorableMongodbDatabasesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L119) — `GET` (action)
    - [`restorableMongodbResourcesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L148) — `GET` (action)
    - [`restorableSqlContainersList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L71) — `GET` (action)
    - [`restorableSqlResourcesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L104) — `GET` (action)
    - [`restorableTableResourcesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L252) — `GET` (action)
    - [`restorableTablesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L225) — `GET` (action)

### MAR-17715245CF4042C7

**Operation:** [`Microsoft.DocumentDB.RestorableDatabaseAccountGetResults.restorableGremlinDatabasesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L169)  
**Location:** [`specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp:169:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L169)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.DocumentDB/locations/{location}/restorableDatabaseAccounts/{instanceId}/restorableGremlinDatabases`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.DocumentDB/locations/{location}/restorableDatabaseAccounts/{instanceId}/restorableGremlinDatabases`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.DocumentDB/locations/restorableDatabaseAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L14)
  - Scope: subscription scope
  - Resource instance path: `/subscriptions/{subscriptionId}/providers/Microsoft.DocumentDB/locations/{location}/restorableDatabaseAccounts/{instanceId}`
  - Operations:
    - [`getByLocation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L37) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L57) — `GET` (action)
    - [`listByLocation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L46) — `GET` (list)
    - [`restorableGremlinDatabasesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L163) — `GET` (action)
    - [`restorableGremlinGraphsList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L177) — `GET` (action)
    - [`restorableGremlinResourcesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L210) — `GET` (action)
    - [`restorableMongodbCollectionsList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L133) — `GET` (action)
    - [`restorableMongodbDatabasesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L119) — `GET` (action)
    - [`restorableMongodbResourcesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L148) — `GET` (action)
    - [`restorableSqlContainersList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L71) — `GET` (action)
    - [`restorableSqlResourcesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L104) — `GET` (action)
    - [`restorableTableResourcesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L252) — `GET` (action)
    - [`restorableTablesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L225) — `GET` (action)

### MAR-D2AEC8F1AE0D7285

**Operation:** [`Microsoft.DocumentDB.RestorableDatabaseAccountGetResults.restorableGremlinGraphsList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L183)  
**Location:** [`specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp:183:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L183)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.DocumentDB/locations/{location}/restorableDatabaseAccounts/{instanceId}/restorableGraphs`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.DocumentDB/locations/{location}/restorableDatabaseAccounts/{instanceId}/restorableGraphs`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.DocumentDB/locations/restorableDatabaseAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L14)
  - Scope: subscription scope
  - Resource instance path: `/subscriptions/{subscriptionId}/providers/Microsoft.DocumentDB/locations/{location}/restorableDatabaseAccounts/{instanceId}`
  - Operations:
    - [`getByLocation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L37) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L57) — `GET` (action)
    - [`listByLocation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L46) — `GET` (list)
    - [`restorableGremlinDatabasesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L163) — `GET` (action)
    - [`restorableGremlinGraphsList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L177) — `GET` (action)
    - [`restorableGremlinResourcesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L210) — `GET` (action)
    - [`restorableMongodbCollectionsList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L133) — `GET` (action)
    - [`restorableMongodbDatabasesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L119) — `GET` (action)
    - [`restorableMongodbResourcesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L148) — `GET` (action)
    - [`restorableSqlContainersList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L71) — `GET` (action)
    - [`restorableSqlResourcesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L104) — `GET` (action)
    - [`restorableTableResourcesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L252) — `GET` (action)
    - [`restorableTablesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L225) — `GET` (action)

### MAR-CE94F6EF5E49AA75

**Operation:** [`Microsoft.DocumentDB.RestorableDatabaseAccountGetResults.restorableGremlinResourcesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L216)  
**Location:** [`specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp:216:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L216)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.DocumentDB/locations/{location}/restorableDatabaseAccounts/{instanceId}/restorableGremlinResources`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.DocumentDB/locations/{location}/restorableDatabaseAccounts/{instanceId}/restorableGremlinResources`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.DocumentDB/locations/restorableDatabaseAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L14)
  - Scope: subscription scope
  - Resource instance path: `/subscriptions/{subscriptionId}/providers/Microsoft.DocumentDB/locations/{location}/restorableDatabaseAccounts/{instanceId}`
  - Operations:
    - [`getByLocation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L37) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L57) — `GET` (action)
    - [`listByLocation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L46) — `GET` (list)
    - [`restorableGremlinDatabasesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L163) — `GET` (action)
    - [`restorableGremlinGraphsList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L177) — `GET` (action)
    - [`restorableGremlinResourcesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L210) — `GET` (action)
    - [`restorableMongodbCollectionsList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L133) — `GET` (action)
    - [`restorableMongodbDatabasesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L119) — `GET` (action)
    - [`restorableMongodbResourcesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L148) — `GET` (action)
    - [`restorableSqlContainersList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L71) — `GET` (action)
    - [`restorableSqlResourcesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L104) — `GET` (action)
    - [`restorableTableResourcesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L252) — `GET` (action)
    - [`restorableTablesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L225) — `GET` (action)

### MAR-99E36E4D276DD3DE

**Operation:** [`Microsoft.DocumentDB.RestorableDatabaseAccountGetResults.restorableTablesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L231)  
**Location:** [`specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp:231:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L231)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.DocumentDB/locations/{location}/restorableDatabaseAccounts/{instanceId}/restorableTables`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.DocumentDB/locations/{location}/restorableDatabaseAccounts/{instanceId}/restorableTables`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.DocumentDB/locations/restorableDatabaseAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L14)
  - Scope: subscription scope
  - Resource instance path: `/subscriptions/{subscriptionId}/providers/Microsoft.DocumentDB/locations/{location}/restorableDatabaseAccounts/{instanceId}`
  - Operations:
    - [`getByLocation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L37) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L57) — `GET` (action)
    - [`listByLocation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L46) — `GET` (list)
    - [`restorableGremlinDatabasesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L163) — `GET` (action)
    - [`restorableGremlinGraphsList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L177) — `GET` (action)
    - [`restorableGremlinResourcesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L210) — `GET` (action)
    - [`restorableMongodbCollectionsList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L133) — `GET` (action)
    - [`restorableMongodbDatabasesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L119) — `GET` (action)
    - [`restorableMongodbResourcesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L148) — `GET` (action)
    - [`restorableSqlContainersList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L71) — `GET` (action)
    - [`restorableSqlResourcesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L104) — `GET` (action)
    - [`restorableTableResourcesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L252) — `GET` (action)
    - [`restorableTablesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L225) — `GET` (action)

### MAR-2E507A2CFEC5E657

**Operation:** [`Microsoft.DocumentDB.RestorableDatabaseAccountGetResults.restorableTableResourcesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L258)  
**Location:** [`specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp:258:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L258)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.DocumentDB/locations/{location}/restorableDatabaseAccounts/{instanceId}/restorableTableResources`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.DocumentDB/locations/{location}/restorableDatabaseAccounts/{instanceId}/restorableTableResources`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.DocumentDB/locations/restorableDatabaseAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L14)
  - Scope: subscription scope
  - Resource instance path: `/subscriptions/{subscriptionId}/providers/Microsoft.DocumentDB/locations/{location}/restorableDatabaseAccounts/{instanceId}`
  - Operations:
    - [`getByLocation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L37) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L57) — `GET` (action)
    - [`listByLocation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L46) — `GET` (list)
    - [`restorableGremlinDatabasesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L163) — `GET` (action)
    - [`restorableGremlinGraphsList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L177) — `GET` (action)
    - [`restorableGremlinResourcesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L210) — `GET` (action)
    - [`restorableMongodbCollectionsList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L133) — `GET` (action)
    - [`restorableMongodbDatabasesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L119) — `GET` (action)
    - [`restorableMongodbResourcesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L148) — `GET` (action)
    - [`restorableSqlContainersList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L71) — `GET` (action)
    - [`restorableSqlResourcesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L104) — `GET` (action)
    - [`restorableTableResourcesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L252) — `GET` (action)
    - [`restorableTablesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/RestorableDatabaseAccountGetResult.tsp#L225) — `GET` (action)

### MAR-6AE0B16F547A1A73

**Operation:** [`Microsoft.DocumentDB.RestorableDatabaseAccountsOperationGroup.list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/routes.tsp#L51)  
**Location:** [`specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/routes.tsp:51:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/routes.tsp#L51)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.DocumentDB/restorableDatabaseAccounts`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.DocumentDB/restorableDatabaseAccounts`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-C3DAC0E6A7442A69

**Operation:** [`Microsoft.DocumentDB.SoftDeletedDatabaseAccounts.get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L293)  
**Location:** [`specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp:293:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L293)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/locations/{location}/softDeletedDatabaseAccounts/{accountName}`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceRead or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceRead` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/locations/{location}/softDeletedDatabaseAccounts/{accountName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceRead` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-772AB266F2F13A52

**Operation:** [`Microsoft.DocumentDB.SoftDeletedDatabaseAccounts.listByLocation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L322)  
**Location:** [`specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp:322:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L322)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.DocumentDB/locations/{location}/softDeletedDatabaseAccounts`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.DocumentDB/locations/{location}/softDeletedDatabaseAccounts`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-C3B13206E130A48B

**Operation:** [`Microsoft.DocumentDB.SoftDeletedDatabaseAccounts.listByResourceGroupAndLocation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L338)  
**Location:** [`specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp:338:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L338)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/locations/{location}/softDeletedDatabaseAccounts`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/locations/{location}/softDeletedDatabaseAccounts`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-2B5A9451213DA916

**Operation:** [`Microsoft.DocumentDB.SoftDeletedDatabaseAccounts.restore`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L354)  
**Location:** [`specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp:354:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L354)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/locations/{location}/softDeletedDatabaseAccounts/{accountName}?softDeleteActionKind=RestoreSoftDeletedResource`  
**Diagnostic (warning, model-as-resource):** This DELETE operation looks like a resource operation. Use @armResourceDelete or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceDelete` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/locations/{location}/softDeletedDatabaseAccounts/{accountName}?softDeleteActionKind=RestoreSoftDeletedResource`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `DELETE`.
- The rule recommends `@armResourceDelete` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-DEB252CBAD918284

**Operation:** [`Microsoft.DocumentDB.SoftDeletedDatabaseAccounts.purge`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L387)  
**Location:** [`specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp:387:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L387)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/locations/{location}/softDeletedDatabaseAccounts/{accountName}?softDeleteActionKind=PermanentDeleteResource`  
**Diagnostic (warning, model-as-resource):** This DELETE operation looks like a resource operation. Use @armResourceDelete or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceDelete` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/locations/{location}/softDeletedDatabaseAccounts/{accountName}?softDeleteActionKind=PermanentDeleteResource`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `DELETE`.
- The rule recommends `@armResourceDelete` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-6FC2CBB0060D725D

**Operation:** [`Microsoft.DocumentDB.SoftDeletedSqlDatabases.get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L430)  
**Location:** [`specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp:430:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L430)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/locations/{location}/softDeletedDatabaseAccounts/{accountName}/softDeletedSqlDatabases/{databaseName}`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceRead or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceRead` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/locations/{location}/softDeletedDatabaseAccounts/{accountName}/softDeletedSqlDatabases/{databaseName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceRead` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-46BBEFF9E0836720

**Operation:** [`Microsoft.DocumentDB.SoftDeletedSqlDatabases.list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L463)  
**Location:** [`specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp:463:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L463)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/locations/{location}/softDeletedDatabaseAccounts/{accountName}/softDeletedSqlDatabases`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/locations/{location}/softDeletedDatabaseAccounts/{accountName}/softDeletedSqlDatabases`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-57E7C3990988C233

**Operation:** [`Microsoft.DocumentDB.SoftDeletedSqlDatabases.restore`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L488)  
**Location:** [`specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp:488:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L488)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/locations/{location}/softDeletedDatabaseAccounts/{accountName}/softDeletedSqlDatabases/{databaseName}?softDeleteActionKind=RestoreSoftDeletedResource`  
**Diagnostic (warning, model-as-resource):** This DELETE operation looks like a resource operation. Use @armResourceDelete or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceDelete` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/locations/{location}/softDeletedDatabaseAccounts/{accountName}/softDeletedSqlDatabases/{databaseName}?softDeleteActionKind=RestoreSoftDeletedResource`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `DELETE`.
- The rule recommends `@armResourceDelete` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-0914BD3BA04BAB88

**Operation:** [`Microsoft.DocumentDB.SoftDeletedSqlDatabases.purge`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L528)  
**Location:** [`specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp:528:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L528)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/locations/{location}/softDeletedDatabaseAccounts/{accountName}/softDeletedSqlDatabases/{databaseName}?softDeleteActionKind=PermanentDeleteResource`  
**Diagnostic (warning, model-as-resource):** This DELETE operation looks like a resource operation. Use @armResourceDelete or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceDelete` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/locations/{location}/softDeletedDatabaseAccounts/{accountName}/softDeletedSqlDatabases/{databaseName}?softDeleteActionKind=PermanentDeleteResource`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `DELETE`.
- The rule recommends `@armResourceDelete` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-D51C84E3E9645CCA

**Operation:** [`Microsoft.DocumentDB.SoftDeletedSqlContainers.get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L578)  
**Location:** [`specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp:578:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L578)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/locations/{location}/softDeletedDatabaseAccounts/{accountName}/softDeletedSqlDatabases/{databaseName}/softDeletedSqlContainers/{containerName}`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceRead or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceRead` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/locations/{location}/softDeletedDatabaseAccounts/{accountName}/softDeletedSqlDatabases/{databaseName}/softDeletedSqlContainers/{containerName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceRead` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-757461FE9D454B65

**Operation:** [`Microsoft.DocumentDB.SoftDeletedSqlContainers.list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L618)  
**Location:** [`specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp:618:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L618)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/locations/{location}/softDeletedDatabaseAccounts/{accountName}/softDeletedSqlDatabases/{databaseName}/softDeletedSqlContainers`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/locations/{location}/softDeletedDatabaseAccounts/{accountName}/softDeletedSqlDatabases/{databaseName}/softDeletedSqlContainers`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-7064EA3747FC4988

**Operation:** [`Microsoft.DocumentDB.SoftDeletedSqlContainers.restore`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L650)  
**Location:** [`specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp:650:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L650)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/locations/{location}/softDeletedDatabaseAccounts/{accountName}/softDeletedSqlDatabases/{databaseName}/softDeletedSqlContainers/{containerName}?softDeleteActionKind=RestoreSoftDeletedResource`  
**Diagnostic (warning, model-as-resource):** This DELETE operation looks like a resource operation. Use @armResourceDelete or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceDelete` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/locations/{location}/softDeletedDatabaseAccounts/{accountName}/softDeletedSqlDatabases/{databaseName}/softDeletedSqlContainers/{containerName}?softDeleteActionKind=RestoreSoftDeletedResource`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `DELETE`.
- The rule recommends `@armResourceDelete` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-97851D4A9758EED2

**Operation:** [`Microsoft.DocumentDB.SoftDeletedSqlContainers.purge`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L697)  
**Location:** [`specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp:697:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L697)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/locations/{location}/softDeletedDatabaseAccounts/{accountName}/softDeletedSqlDatabases/{databaseName}/softDeletedSqlContainers/{containerName}?softDeleteActionKind=PermanentDeleteResource`  
**Diagnostic (warning, model-as-resource):** This DELETE operation looks like a resource operation. Use @armResourceDelete or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceDelete` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/locations/{location}/softDeletedDatabaseAccounts/{accountName}/softDeletedSqlDatabases/{databaseName}/softDeletedSqlContainers/{containerName}?softDeleteActionKind=PermanentDeleteResource`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `DELETE`.
- The rule recommends `@armResourceDelete` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.
