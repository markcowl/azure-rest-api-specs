# model-as-resource details

- Spec: `specification/sql/resource-manager/Microsoft.Sql/SQL`
- Source commit: `9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/model-as-resource`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261211_model-as-resource/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### MAR-27C97E83B1C47916

**Operation:** [`Microsoft.Sql.Databases.listByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L191)  
**Location:** [`specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp:191:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L191)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/columns`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/columns`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Sql/servers/databases`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L15)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}`
  - Operations:
    - [`cancel`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L285) — `POST` (action)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L407) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L95) — `PUT` (createOrUpdate)
    - [`databaseOperationsListByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L270) — `GET` (action)
    - [`databaseUsagesListByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L392) — `GET` (action)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L123) — `DELETE` (delete)
    - [`export`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L307) — `POST` (action)
    - [`failover`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L319) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L70) — `GET` (read)
    - [`importDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L340) — `POST` (action)
    - [`listByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L182) — `GET` (action)
    - [`listByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L562) — `GET` (action)
    - [`listByQuery`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L581) — `GET` (action)
    - [`listByQuery`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L610) — `GET` (action)
    - [`listByServer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L138) — `GET` (list)
    - [`listCurrentByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L428) — `GET` (action)
    - [`listRecommendedByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L474) — `GET` (action)
    - [`pause`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L363) — `POST` (action)
    - [`recommendedSensitivityLabelsUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L506) — `PATCH` (action)
    - [`rename`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L353) — `POST` (action)
    - [`resume`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L371) — `POST` (action)
    - [`revalidate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L224) — `POST` (action)
    - [`revert`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L247) — `POST` (action)
    - [`sensitivityLabelsListByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L522) — `GET` (action)
    - [`sensitivityLabelsUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L458) — `PATCH` (action)
    - [`synapseLinkWorkspacesListByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L544) — `GET` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L114) — `PATCH` (update)
    - [`upgradeDataWarehouse`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L379) — `POST` (action)

### MAR-507116F45C7005C1

**Operation:** [`Microsoft.Sql.Databases.databaseOperationsListByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L279)  
**Location:** [`specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp:279:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L279)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/operations`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/operations`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Sql/servers/databases`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L15)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}`
  - Operations:
    - [`cancel`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L285) — `POST` (action)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L407) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L95) — `PUT` (createOrUpdate)
    - [`databaseOperationsListByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L270) — `GET` (action)
    - [`databaseUsagesListByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L392) — `GET` (action)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L123) — `DELETE` (delete)
    - [`export`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L307) — `POST` (action)
    - [`failover`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L319) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L70) — `GET` (read)
    - [`importDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L340) — `POST` (action)
    - [`listByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L182) — `GET` (action)
    - [`listByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L562) — `GET` (action)
    - [`listByQuery`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L581) — `GET` (action)
    - [`listByQuery`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L610) — `GET` (action)
    - [`listByServer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L138) — `GET` (list)
    - [`listCurrentByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L428) — `GET` (action)
    - [`listRecommendedByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L474) — `GET` (action)
    - [`pause`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L363) — `POST` (action)
    - [`recommendedSensitivityLabelsUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L506) — `PATCH` (action)
    - [`rename`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L353) — `POST` (action)
    - [`resume`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L371) — `POST` (action)
    - [`revalidate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L224) — `POST` (action)
    - [`revert`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L247) — `POST` (action)
    - [`sensitivityLabelsListByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L522) — `GET` (action)
    - [`sensitivityLabelsUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L458) — `PATCH` (action)
    - [`synapseLinkWorkspacesListByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L544) — `GET` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L114) — `PATCH` (update)
    - [`upgradeDataWarehouse`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L379) — `POST` (action)

### MAR-ED8313DC13220734

**Operation:** [`Microsoft.Sql.Databases.databaseUsagesListByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L401)  
**Location:** [`specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp:401:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L401)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/usages`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/usages`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Sql/servers/databases`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L15)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}`
  - Operations:
    - [`cancel`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L285) — `POST` (action)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L407) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L95) — `PUT` (createOrUpdate)
    - [`databaseOperationsListByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L270) — `GET` (action)
    - [`databaseUsagesListByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L392) — `GET` (action)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L123) — `DELETE` (delete)
    - [`export`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L307) — `POST` (action)
    - [`failover`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L319) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L70) — `GET` (read)
    - [`importDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L340) — `POST` (action)
    - [`listByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L182) — `GET` (action)
    - [`listByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L562) — `GET` (action)
    - [`listByQuery`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L581) — `GET` (action)
    - [`listByQuery`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L610) — `GET` (action)
    - [`listByServer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L138) — `GET` (list)
    - [`listCurrentByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L428) — `GET` (action)
    - [`listRecommendedByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L474) — `GET` (action)
    - [`pause`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L363) — `POST` (action)
    - [`recommendedSensitivityLabelsUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L506) — `PATCH` (action)
    - [`rename`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L353) — `POST` (action)
    - [`resume`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L371) — `POST` (action)
    - [`revalidate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L224) — `POST` (action)
    - [`revert`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L247) — `POST` (action)
    - [`sensitivityLabelsListByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L522) — `GET` (action)
    - [`sensitivityLabelsUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L458) — `PATCH` (action)
    - [`synapseLinkWorkspacesListByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L544) — `GET` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L114) — `PATCH` (update)
    - [`upgradeDataWarehouse`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L379) — `POST` (action)

### MAR-514A0A5F5D70060C

**Operation:** [`Microsoft.Sql.Databases.listCurrentByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L437)  
**Location:** [`specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp:437:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L437)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/currentSensitivityLabels`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/currentSensitivityLabels`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Sql/servers/databases`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L15)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}`
  - Operations:
    - [`cancel`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L285) — `POST` (action)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L407) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L95) — `PUT` (createOrUpdate)
    - [`databaseOperationsListByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L270) — `GET` (action)
    - [`databaseUsagesListByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L392) — `GET` (action)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L123) — `DELETE` (delete)
    - [`export`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L307) — `POST` (action)
    - [`failover`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L319) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L70) — `GET` (read)
    - [`importDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L340) — `POST` (action)
    - [`listByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L182) — `GET` (action)
    - [`listByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L562) — `GET` (action)
    - [`listByQuery`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L581) — `GET` (action)
    - [`listByQuery`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L610) — `GET` (action)
    - [`listByServer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L138) — `GET` (list)
    - [`listCurrentByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L428) — `GET` (action)
    - [`listRecommendedByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L474) — `GET` (action)
    - [`pause`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L363) — `POST` (action)
    - [`recommendedSensitivityLabelsUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L506) — `PATCH` (action)
    - [`rename`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L353) — `POST` (action)
    - [`resume`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L371) — `POST` (action)
    - [`revalidate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L224) — `POST` (action)
    - [`revert`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L247) — `POST` (action)
    - [`sensitivityLabelsListByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L522) — `GET` (action)
    - [`sensitivityLabelsUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L458) — `PATCH` (action)
    - [`synapseLinkWorkspacesListByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L544) — `GET` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L114) — `PATCH` (update)
    - [`upgradeDataWarehouse`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L379) — `POST` (action)

### MAR-6EC8E002BD816414

**Operation:** [`Microsoft.Sql.Databases.listRecommendedByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L483)  
**Location:** [`specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp:483:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L483)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/recommendedSensitivityLabels`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/recommendedSensitivityLabels`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Sql/servers/databases`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L15)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}`
  - Operations:
    - [`cancel`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L285) — `POST` (action)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L407) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L95) — `PUT` (createOrUpdate)
    - [`databaseOperationsListByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L270) — `GET` (action)
    - [`databaseUsagesListByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L392) — `GET` (action)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L123) — `DELETE` (delete)
    - [`export`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L307) — `POST` (action)
    - [`failover`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L319) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L70) — `GET` (read)
    - [`importDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L340) — `POST` (action)
    - [`listByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L182) — `GET` (action)
    - [`listByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L562) — `GET` (action)
    - [`listByQuery`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L581) — `GET` (action)
    - [`listByQuery`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L610) — `GET` (action)
    - [`listByServer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L138) — `GET` (list)
    - [`listCurrentByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L428) — `GET` (action)
    - [`listRecommendedByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L474) — `GET` (action)
    - [`pause`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L363) — `POST` (action)
    - [`recommendedSensitivityLabelsUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L506) — `PATCH` (action)
    - [`rename`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L353) — `POST` (action)
    - [`resume`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L371) — `POST` (action)
    - [`revalidate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L224) — `POST` (action)
    - [`revert`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L247) — `POST` (action)
    - [`sensitivityLabelsListByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L522) — `GET` (action)
    - [`sensitivityLabelsUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L458) — `PATCH` (action)
    - [`synapseLinkWorkspacesListByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L544) — `GET` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L114) — `PATCH` (update)
    - [`upgradeDataWarehouse`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L379) — `POST` (action)

### MAR-51F85B303394C22E

**Operation:** [`Microsoft.Sql.Databases.sensitivityLabelsListByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L531)  
**Location:** [`specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp:531:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L531)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/sensitivityLabels`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/sensitivityLabels`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Sql/servers/databases`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L15)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}`
  - Operations:
    - [`cancel`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L285) — `POST` (action)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L407) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L95) — `PUT` (createOrUpdate)
    - [`databaseOperationsListByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L270) — `GET` (action)
    - [`databaseUsagesListByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L392) — `GET` (action)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L123) — `DELETE` (delete)
    - [`export`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L307) — `POST` (action)
    - [`failover`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L319) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L70) — `GET` (read)
    - [`importDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L340) — `POST` (action)
    - [`listByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L182) — `GET` (action)
    - [`listByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L562) — `GET` (action)
    - [`listByQuery`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L581) — `GET` (action)
    - [`listByQuery`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L610) — `GET` (action)
    - [`listByServer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L138) — `GET` (list)
    - [`listCurrentByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L428) — `GET` (action)
    - [`listRecommendedByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L474) — `GET` (action)
    - [`pause`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L363) — `POST` (action)
    - [`recommendedSensitivityLabelsUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L506) — `PATCH` (action)
    - [`rename`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L353) — `POST` (action)
    - [`resume`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L371) — `POST` (action)
    - [`revalidate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L224) — `POST` (action)
    - [`revert`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L247) — `POST` (action)
    - [`sensitivityLabelsListByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L522) — `GET` (action)
    - [`sensitivityLabelsUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L458) — `PATCH` (action)
    - [`synapseLinkWorkspacesListByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L544) — `GET` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L114) — `PATCH` (update)
    - [`upgradeDataWarehouse`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L379) — `POST` (action)

### MAR-A1458647791430FB

**Operation:** [`Microsoft.Sql.Databases.synapseLinkWorkspacesListByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L553)  
**Location:** [`specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp:553:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L553)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/linkWorkspaces`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/linkWorkspaces`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Sql/servers/databases`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L15)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}`
  - Operations:
    - [`cancel`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L285) — `POST` (action)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L407) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L95) — `PUT` (createOrUpdate)
    - [`databaseOperationsListByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L270) — `GET` (action)
    - [`databaseUsagesListByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L392) — `GET` (action)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L123) — `DELETE` (delete)
    - [`export`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L307) — `POST` (action)
    - [`failover`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L319) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L70) — `GET` (read)
    - [`importDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L340) — `POST` (action)
    - [`listByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L182) — `GET` (action)
    - [`listByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L562) — `GET` (action)
    - [`listByQuery`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L581) — `GET` (action)
    - [`listByQuery`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L610) — `GET` (action)
    - [`listByServer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L138) — `GET` (list)
    - [`listCurrentByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L428) — `GET` (action)
    - [`listRecommendedByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L474) — `GET` (action)
    - [`pause`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L363) — `POST` (action)
    - [`recommendedSensitivityLabelsUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L506) — `PATCH` (action)
    - [`rename`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L353) — `POST` (action)
    - [`resume`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L371) — `POST` (action)
    - [`revalidate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L224) — `POST` (action)
    - [`revert`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L247) — `POST` (action)
    - [`sensitivityLabelsListByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L522) — `GET` (action)
    - [`sensitivityLabelsUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L458) — `PATCH` (action)
    - [`synapseLinkWorkspacesListByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L544) — `GET` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L114) — `PATCH` (update)
    - [`upgradeDataWarehouse`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Database.tsp#L379) — `POST` (action)

### MAR-F6B00D08B240971A

**Operation:** [`Microsoft.Sql.DataMaskingPolicies.listByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/DataMaskingPolicy.tsp#L122)  
**Location:** [`specification/sql/resource-manager/Microsoft.Sql/SQL/DataMaskingPolicy.tsp:122:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/DataMaskingPolicy.tsp#L122)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/dataMaskingPolicies/{dataMaskingPolicyName}/rules`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/dataMaskingPolicies/{dataMaskingPolicyName}/rules`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Sql/servers/databases/dataMaskingPolicies`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/DataMaskingPolicy.tsp#L15)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/dataMaskingPolicies/{dataMaskingPolicyName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/DataMaskingPolicy.tsp#L105) — `PUT` (createOrUpdate)
    - [`dataMaskingRulesCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/DataMaskingPolicy.tsp#L136) — `PUT` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/DataMaskingPolicy.tsp#L97) — `GET` (read)
    - [`listByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/DataMaskingPolicy.tsp#L113) — `GET` (action)

### MAR-2CEBBE08A2D33190

**Operation:** [`Microsoft.Sql.DataMaskingPolicies.dataMaskingRulesCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/DataMaskingPolicy.tsp#L144)  
**Location:** [`specification/sql/resource-manager/Microsoft.Sql/SQL/DataMaskingPolicy.tsp:144:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/DataMaskingPolicy.tsp#L144)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/dataMaskingPolicies/{dataMaskingPolicyName}/rules/{dataMaskingRuleName}`  
**Diagnostic (warning, model-as-resource):** This PUT operation looks like a resource operation. Use @armResourceCreateOrUpdate or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceCreateOrUpdate` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/dataMaskingPolicies/{dataMaskingPolicyName}/rules/{dataMaskingRuleName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `PUT`.
- The rule recommends `@armResourceCreateOrUpdate` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Sql/servers/databases/dataMaskingPolicies`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/DataMaskingPolicy.tsp#L15)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/dataMaskingPolicies/{dataMaskingPolicyName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/DataMaskingPolicy.tsp#L105) — `PUT` (createOrUpdate)
    - [`dataMaskingRulesCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/DataMaskingPolicy.tsp#L136) — `PUT` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/DataMaskingPolicy.tsp#L97) — `GET` (read)
    - [`listByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/DataMaskingPolicy.tsp#L113) — `GET` (action)

### MAR-8D0E83793B198B4F

**Operation:** [`Microsoft.Sql.ElasticPools.listByElasticPool`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ElasticPool.tsp#L129)  
**Location:** [`specification/sql/resource-manager/Microsoft.Sql/SQL/ElasticPool.tsp:129:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ElasticPool.tsp#L129)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/elasticPools/{elasticPoolName}/databases`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/elasticPools/{elasticPoolName}/databases`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Sql/servers/elasticPools`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ElasticPool.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/elasticPools/{elasticPoolName}`
  - Operations:
    - [`cancel`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ElasticPool.tsp#L150) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ElasticPool.tsp#L60) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ElasticPool.tsp#L88) — `DELETE` (delete)
    - [`elasticPoolOperationsListByElasticPool`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ElasticPool.tsp#L135) — `GET` (action)
    - [`failover`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ElasticPool.tsp#L172) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ElasticPool.tsp#L52) — `GET` (read)
    - [`listByElasticPool`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ElasticPool.tsp#L120) — `GET` (action)
    - [`listByServer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ElasticPool.tsp#L103) — `GET` (list)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ElasticPool.tsp#L79) — `PATCH` (update)

### MAR-C4899038AB7E702B

**Operation:** [`Microsoft.Sql.ElasticPools.elasticPoolOperationsListByElasticPool`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ElasticPool.tsp#L144)  
**Location:** [`specification/sql/resource-manager/Microsoft.Sql/SQL/ElasticPool.tsp:144:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ElasticPool.tsp#L144)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/elasticPools/{elasticPoolName}/operations`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/elasticPools/{elasticPoolName}/operations`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Sql/servers/elasticPools`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ElasticPool.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/elasticPools/{elasticPoolName}`
  - Operations:
    - [`cancel`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ElasticPool.tsp#L150) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ElasticPool.tsp#L60) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ElasticPool.tsp#L88) — `DELETE` (delete)
    - [`elasticPoolOperationsListByElasticPool`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ElasticPool.tsp#L135) — `GET` (action)
    - [`failover`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ElasticPool.tsp#L172) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ElasticPool.tsp#L52) — `GET` (read)
    - [`listByElasticPool`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ElasticPool.tsp#L120) — `GET` (action)
    - [`listByServer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ElasticPool.tsp#L103) — `GET` (list)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ElasticPool.tsp#L79) — `PATCH` (update)

### MAR-A5F3837D401AA992

**Operation:** [`Microsoft.Sql.InstancePools.listByInstancePool`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/InstancePool.tsp#L112)  
**Location:** [`specification/sql/resource-manager/Microsoft.Sql/SQL/InstancePool.tsp:112:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/InstancePool.tsp#L112)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/instancePools/{instancePoolName}/managedInstances`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/instancePools/{instancePoolName}/managedInstances`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Sql/instancePools`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/InstancePool.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/instancePools/{instancePoolName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/InstancePool.tsp#L44) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/InstancePool.tsp#L72) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/InstancePool.tsp#L36) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/InstancePool.tsp#L95) — `GET` (list)
    - [`listByInstancePool`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/InstancePool.tsp#L103) — `GET` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/InstancePool.tsp#L87) — `GET` (list)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/InstancePool.tsp#L63) — `PATCH` (update)
    - [`usagesListByInstancePool`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/InstancePool.tsp#L125) — `GET` (action)

### MAR-63035C47D551B521

**Operation:** [`Microsoft.Sql.InstancePools.usagesListByInstancePool`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/InstancePool.tsp#L134)  
**Location:** [`specification/sql/resource-manager/Microsoft.Sql/SQL/InstancePool.tsp:134:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/InstancePool.tsp#L134)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/instancePools/{instancePoolName}/usages`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/instancePools/{instancePoolName}/usages`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Sql/instancePools`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/InstancePool.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/instancePools/{instancePoolName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/InstancePool.tsp#L44) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/InstancePool.tsp#L72) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/InstancePool.tsp#L36) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/InstancePool.tsp#L95) — `GET` (list)
    - [`listByInstancePool`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/InstancePool.tsp#L103) — `GET` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/InstancePool.tsp#L87) — `GET` (list)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/InstancePool.tsp#L63) — `PATCH` (update)
    - [`usagesListByInstancePool`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/InstancePool.tsp#L125) — `GET` (action)

### MAR-6551F1FDB6048A3B

**Operation:** [`Microsoft.Sql.JobAgents.listByAgent`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/JobAgent.tsp#L111)  
**Location:** [`specification/sql/resource-manager/Microsoft.Sql/SQL/JobAgent.tsp:111:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/JobAgent.tsp#L111)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/jobAgents/{jobAgentName}/executions`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/jobAgents/{jobAgentName}/executions`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Sql/servers/jobAgents`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/JobAgent.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/jobAgents/{jobAgentName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/JobAgent.tsp#L51) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/JobAgent.tsp#L79) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/JobAgent.tsp#L43) — `GET` (read)
    - [`listByAgent`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/JobAgent.tsp#L102) — `GET` (action)
    - [`listByServer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/JobAgent.tsp#L94) — `GET` (list)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/JobAgent.tsp#L70) — `PATCH` (update)

### MAR-D9C00B329F62568D

**Operation:** [`Microsoft.Sql.JobTargetExecutions.listByJobExecution`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/JobExecution.tsp#L364)  
**Location:** [`specification/sql/resource-manager/Microsoft.Sql/SQL/JobExecution.tsp:364:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/JobExecution.tsp#L364)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/jobAgents/{jobAgentName}/jobs/{jobName}/executions/{jobExecutionId}/targets`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/jobAgents/{jobAgentName}/jobs/{jobName}/executions/{jobExecutionId}/targets`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Sql/servers/jobAgents/jobs/executions`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/JobExecution.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/jobAgents/{jobAgentName}/jobs/{jobName}/executions/{jobExecutionId}`
  - Operations:
    - [`cancel`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/JobExecution.tsp#L89) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/JobExecution.tsp#L72) — `PUT` (createOrUpdate)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/JobExecution.tsp#L67) — `GET` (read)
    - [`listByJob`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/JobExecution.tsp#L98) — `GET` (list)
    - [`listByJobExecution`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/JobExecution.tsp#L358) — `GET` (action)

### MAR-3C51911CA0894B90

**Operation:** [`Microsoft.Sql.ManagedDatabases.listByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L103)  
**Location:** [`specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp:103:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L103)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/databases/{databaseName}/columns`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/databases/{databaseName}/columns`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Sql/managedInstances/databases`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/databases/{databaseName}`
  - Operations:
    - [`cancelMove`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L136) — `POST` (action)
    - [`completeMove`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L149) — `POST` (action)
    - [`completeRestore`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L162) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L40) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L71) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L32) — `GET` (read)
    - [`listByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L94) — `GET` (action)
    - [`listByInstance`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L86) — `GET` (list)
    - [`listCurrentByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L240) — `GET` (action)
    - [`listRecommendedByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L290) — `GET` (action)
    - [`managedDatabaseRecommendedSensitivityLabelsUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L324) — `PATCH` (action)
    - [`managedDatabaseSecurityEventsListByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L200) — `GET` (action)
    - [`managedDatabaseSensitivityLabelsListByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L342) — `GET` (action)
    - [`managedDatabaseSensitivityLabelsUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L272) — `PATCH` (action)
    - [`reevaluateInaccessibleDatabaseState`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L175) — `POST` (action)
    - [`startMove`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L187) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L59) — `PATCH` (update)

### MAR-CCEBE305429CD459

**Operation:** [`Microsoft.Sql.ManagedDatabases.managedDatabaseSecurityEventsListByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L209)  
**Location:** [`specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp:209:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L209)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/databases/{databaseName}/securityEvents`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/databases/{databaseName}/securityEvents`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Sql/managedInstances/databases`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/databases/{databaseName}`
  - Operations:
    - [`cancelMove`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L136) — `POST` (action)
    - [`completeMove`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L149) — `POST` (action)
    - [`completeRestore`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L162) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L40) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L71) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L32) — `GET` (read)
    - [`listByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L94) — `GET` (action)
    - [`listByInstance`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L86) — `GET` (list)
    - [`listCurrentByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L240) — `GET` (action)
    - [`listRecommendedByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L290) — `GET` (action)
    - [`managedDatabaseRecommendedSensitivityLabelsUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L324) — `PATCH` (action)
    - [`managedDatabaseSecurityEventsListByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L200) — `GET` (action)
    - [`managedDatabaseSensitivityLabelsListByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L342) — `GET` (action)
    - [`managedDatabaseSensitivityLabelsUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L272) — `PATCH` (action)
    - [`reevaluateInaccessibleDatabaseState`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L175) — `POST` (action)
    - [`startMove`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L187) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L59) — `PATCH` (update)

### MAR-82534686576B64AD

**Operation:** [`Microsoft.Sql.ManagedDatabases.listCurrentByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L251)  
**Location:** [`specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp:251:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L251)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/databases/{databaseName}/currentSensitivityLabels`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/databases/{databaseName}/currentSensitivityLabels`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Sql/managedInstances/databases`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/databases/{databaseName}`
  - Operations:
    - [`cancelMove`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L136) — `POST` (action)
    - [`completeMove`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L149) — `POST` (action)
    - [`completeRestore`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L162) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L40) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L71) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L32) — `GET` (read)
    - [`listByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L94) — `GET` (action)
    - [`listByInstance`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L86) — `GET` (list)
    - [`listCurrentByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L240) — `GET` (action)
    - [`listRecommendedByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L290) — `GET` (action)
    - [`managedDatabaseRecommendedSensitivityLabelsUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L324) — `PATCH` (action)
    - [`managedDatabaseSecurityEventsListByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L200) — `GET` (action)
    - [`managedDatabaseSensitivityLabelsListByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L342) — `GET` (action)
    - [`managedDatabaseSensitivityLabelsUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L272) — `PATCH` (action)
    - [`reevaluateInaccessibleDatabaseState`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L175) — `POST` (action)
    - [`startMove`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L187) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L59) — `PATCH` (update)

### MAR-2F756E9F1AB96CCC

**Operation:** [`Microsoft.Sql.ManagedDatabases.listRecommendedByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L301)  
**Location:** [`specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp:301:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L301)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/databases/{databaseName}/recommendedSensitivityLabels`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/databases/{databaseName}/recommendedSensitivityLabels`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Sql/managedInstances/databases`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/databases/{databaseName}`
  - Operations:
    - [`cancelMove`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L136) — `POST` (action)
    - [`completeMove`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L149) — `POST` (action)
    - [`completeRestore`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L162) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L40) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L71) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L32) — `GET` (read)
    - [`listByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L94) — `GET` (action)
    - [`listByInstance`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L86) — `GET` (list)
    - [`listCurrentByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L240) — `GET` (action)
    - [`listRecommendedByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L290) — `GET` (action)
    - [`managedDatabaseRecommendedSensitivityLabelsUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L324) — `PATCH` (action)
    - [`managedDatabaseSecurityEventsListByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L200) — `GET` (action)
    - [`managedDatabaseSensitivityLabelsListByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L342) — `GET` (action)
    - [`managedDatabaseSensitivityLabelsUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L272) — `PATCH` (action)
    - [`reevaluateInaccessibleDatabaseState`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L175) — `POST` (action)
    - [`startMove`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L187) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L59) — `PATCH` (update)

### MAR-BA82410C33706086

**Operation:** [`Microsoft.Sql.ManagedDatabases.managedDatabaseSensitivityLabelsListByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L353)  
**Location:** [`specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp:353:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L353)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/databases/{databaseName}/sensitivityLabels`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/databases/{databaseName}/sensitivityLabels`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Sql/managedInstances/databases`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/databases/{databaseName}`
  - Operations:
    - [`cancelMove`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L136) — `POST` (action)
    - [`completeMove`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L149) — `POST` (action)
    - [`completeRestore`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L162) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L40) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L71) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L32) — `GET` (read)
    - [`listByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L94) — `GET` (action)
    - [`listByInstance`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L86) — `GET` (list)
    - [`listCurrentByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L240) — `GET` (action)
    - [`listRecommendedByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L290) — `GET` (action)
    - [`managedDatabaseRecommendedSensitivityLabelsUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L324) — `PATCH` (action)
    - [`managedDatabaseSecurityEventsListByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L200) — `GET` (action)
    - [`managedDatabaseSensitivityLabelsListByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L342) — `GET` (action)
    - [`managedDatabaseSensitivityLabelsUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L272) — `PATCH` (action)
    - [`reevaluateInaccessibleDatabaseState`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L175) — `POST` (action)
    - [`startMove`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L187) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedDatabase.tsp#L59) — `PATCH` (update)

### MAR-CB016D511B290B44

**Operation:** [`Microsoft.Sql.ManagedInstances.listInaccessibleByInstance`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedInstance.tsp#L150)  
**Location:** [`specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedInstance.tsp:150:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedInstance.tsp#L150)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/inaccessibleManagedDatabases`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/inaccessibleManagedDatabases`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Sql/managedInstances`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedInstance.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}`
  - Operations:
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedInstance.tsp#L313) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedInstance.tsp#L61) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedInstance.tsp#L92) — `DELETE` (delete)
    - [`failover`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedInstance.tsp#L156) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedInstance.tsp#L43) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedInstance.tsp#L124) — `GET` (list)
    - [`listByInstance`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedInstance.tsp#L327) — `GET` (action)
    - [`listByManagedInstance`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedInstance.tsp#L242) — `GET` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedInstance.tsp#L107) — `GET` (list)
    - [`listInaccessibleByInstance`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedInstance.tsp#L141) — `GET` (action)
    - [`listOutboundNetworkDependenciesByManagedInstance`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedInstance.tsp#L177) — `GET` (action)
    - [`reevaluateInaccessibleDatabaseState`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedInstance.tsp#L192) — `POST` (action)
    - [`refreshStatus`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedInstance.tsp#L205) — `POST` (action)
    - [`start`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedInstance.tsp#L218) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedInstance.tsp#L230) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedInstance.tsp#L80) — `PATCH` (update)
    - [`validateAzureKeyVaultEncryptionKey`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedInstance.tsp#L300) — `POST` (action)

### MAR-1BDF14A6B59C3A77

**Operation:** [`Microsoft.Sql.ManagedInstances.listByInstance`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedInstance.tsp#L336)  
**Location:** [`specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedInstance.tsp:336:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedInstance.tsp#L336)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/serverTrustGroups`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/serverTrustGroups`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Sql/managedInstances`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedInstance.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}`
  - Operations:
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedInstance.tsp#L313) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedInstance.tsp#L61) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedInstance.tsp#L92) — `DELETE` (delete)
    - [`failover`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedInstance.tsp#L156) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedInstance.tsp#L43) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedInstance.tsp#L124) — `GET` (list)
    - [`listByInstance`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedInstance.tsp#L327) — `GET` (action)
    - [`listByManagedInstance`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedInstance.tsp#L242) — `GET` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedInstance.tsp#L107) — `GET` (list)
    - [`listInaccessibleByInstance`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedInstance.tsp#L141) — `GET` (action)
    - [`listOutboundNetworkDependenciesByManagedInstance`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedInstance.tsp#L177) — `GET` (action)
    - [`reevaluateInaccessibleDatabaseState`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedInstance.tsp#L192) — `POST` (action)
    - [`refreshStatus`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedInstance.tsp#L205) — `POST` (action)
    - [`start`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedInstance.tsp#L218) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedInstance.tsp#L230) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedInstance.tsp#L80) — `PATCH` (update)
    - [`validateAzureKeyVaultEncryptionKey`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedInstance.tsp#L300) — `POST` (action)

### MAR-D912EDA124EF9D75

**Operation:** [`Microsoft.Sql.ManagedInstanceQueries.listByQuery`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedInstanceQuery.tsp#L47)  
**Location:** [`specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedInstanceQuery.tsp:47:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedInstanceQuery.tsp#L47)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/databases/{databaseName}/queries/{queryId}/statistics`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/databases/{databaseName}/queries/{queryId}/statistics`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Sql/managedInstances/databases/queries`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedInstanceQuery.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/databases/{databaseName}/queries/{queryId}`
  - Operations:
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedInstanceQuery.tsp#L34) — `GET` (read)
    - [`listByQuery`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedInstanceQuery.tsp#L40) — `GET` (action)

### MAR-1494C646148630DD

**Operation:** [`Microsoft.Sql.ReaderEndpointsList.listByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ReaderEndpoint.tsp#L264)  
**Location:** [`specification/sql/resource-manager/Microsoft.Sql/SQL/ReaderEndpoint.tsp:264:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/ReaderEndpoint.tsp#L264)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/readerEndpoints`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/databases/{databaseName}/readerEndpoints`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-A3C97A0353B15B39

**Operation:** [`Microsoft.Sql.DeletedServersOperationGroup.list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/routes.tsp#L30)  
**Location:** [`specification/sql/resource-manager/Microsoft.Sql/SQL/routes.tsp:30:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/routes.tsp#L30)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Sql/deletedServers`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.Sql/deletedServers`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-EDBF0CCD9E6E253C

**Operation:** [`Microsoft.Sql.LongTermRetentionBackupsOperationGroup.listByLocation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/routes.tsp#L81)  
**Location:** [`specification/sql/resource-manager/Microsoft.Sql/SQL/routes.tsp:81:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/routes.tsp#L81)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Sql/locations/{locationName}/longTermRetentionBackups`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.Sql/locations/{locationName}/longTermRetentionBackups`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-E55F7F2DFC4E1592

**Operation:** [`Microsoft.Sql.LongTermRetentionBackupsOperationGroup.listByServer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/routes.tsp#L127)  
**Location:** [`specification/sql/resource-manager/Microsoft.Sql/SQL/routes.tsp:127:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/routes.tsp#L127)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Sql/locations/{locationName}/longTermRetentionServers/{longTermRetentionServerName}/longTermRetentionBackups`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.Sql/locations/{locationName}/longTermRetentionServers/{longTermRetentionServerName}/longTermRetentionBackups`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-3FFD05863774BF47

**Operation:** [`Microsoft.Sql.LongTermRetentionBackupsOperationGroup.listByResourceGroupLocation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/routes.tsp#L180)  
**Location:** [`specification/sql/resource-manager/Microsoft.Sql/SQL/routes.tsp:180:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/routes.tsp#L180)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/locations/{locationName}/longTermRetentionBackups`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/locations/{locationName}/longTermRetentionBackups`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-DEE4E807AB22538C

**Operation:** [`Microsoft.Sql.LongTermRetentionBackupsOperationGroup.listByResourceGroupServer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/routes.tsp#L226)  
**Location:** [`specification/sql/resource-manager/Microsoft.Sql/SQL/routes.tsp:226:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/routes.tsp#L226)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/locations/{locationName}/longTermRetentionServers/{longTermRetentionServerName}/longTermRetentionBackups`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/locations/{locationName}/longTermRetentionServers/{longTermRetentionServerName}/longTermRetentionBackups`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-FABE6BA54BE81D30

**Operation:** [`Microsoft.Sql.LongTermRetentionManagedInstanceBackupsOperationGroup.listByLocation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/routes.tsp#L288)  
**Location:** [`specification/sql/resource-manager/Microsoft.Sql/SQL/routes.tsp:288:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/routes.tsp#L288)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Sql/locations/{locationName}/longTermRetentionManagedInstanceBackups`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.Sql/locations/{locationName}/longTermRetentionManagedInstanceBackups`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-21B31EDDCC0361F3

**Operation:** [`Microsoft.Sql.LongTermRetentionManagedInstanceBackupsOperationGroup.listByInstance`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/routes.tsp#L338)  
**Location:** [`specification/sql/resource-manager/Microsoft.Sql/SQL/routes.tsp:338:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/routes.tsp#L338)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Sql/locations/{locationName}/longTermRetentionManagedInstances/{managedInstanceName}/longTermRetentionManagedInstanceBackups`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.Sql/locations/{locationName}/longTermRetentionManagedInstances/{managedInstanceName}/longTermRetentionManagedInstanceBackups`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-E687D2C868CF6426

**Operation:** [`Microsoft.Sql.LongTermRetentionManagedInstanceBackupsOperationGroup.listByResourceGroupLocation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/routes.tsp#L377)  
**Location:** [`specification/sql/resource-manager/Microsoft.Sql/SQL/routes.tsp:377:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/routes.tsp#L377)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/locations/{locationName}/longTermRetentionManagedInstanceBackups`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/locations/{locationName}/longTermRetentionManagedInstanceBackups`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-03542DE02E7D1902

**Operation:** [`Microsoft.Sql.LongTermRetentionManagedInstanceBackupsOperationGroup.listByResourceGroupInstance`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/routes.tsp#L427)  
**Location:** [`specification/sql/resource-manager/Microsoft.Sql/SQL/routes.tsp:427:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/routes.tsp#L427)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/locations/{locationName}/longTermRetentionManagedInstances/{managedInstanceName}/longTermRetentionManagedInstanceBackups`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/locations/{locationName}/longTermRetentionManagedInstances/{managedInstanceName}/longTermRetentionManagedInstanceBackups`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-7BE4F83FA4A0929D

**Operation:** [`Microsoft.Sql.Servers.listInaccessibleByServer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L146)  
**Location:** [`specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp:146:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L146)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/inaccessibleDatabases`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/inaccessibleDatabases`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Sql/servers`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}`
  - Operations:
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L240) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L60) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L88) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L42) — `GET` (read)
    - [`importDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L199) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L120) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L103) — `GET` (list)
    - [`listByServer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L169) — `GET` (action)
    - [`listInaccessibleByServer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L137) — `GET` (action)
    - [`refreshStatus`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L212) — `POST` (action)
    - [`replace`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L152) — `PUT` (action)
    - [`serverOperationsListByServer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L184) — `GET` (action)
    - [`serverUsagesListByServer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L225) — `GET` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L79) — `PATCH` (update)

### MAR-73E7261AB61FC8FC

**Operation:** [`Microsoft.Sql.Servers.listByServer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L178)  
**Location:** [`specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp:178:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L178)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/replicationLinks`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/replicationLinks`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Sql/servers`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}`
  - Operations:
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L240) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L60) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L88) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L42) — `GET` (read)
    - [`importDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L199) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L120) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L103) — `GET` (list)
    - [`listByServer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L169) — `GET` (action)
    - [`listInaccessibleByServer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L137) — `GET` (action)
    - [`refreshStatus`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L212) — `POST` (action)
    - [`replace`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L152) — `PUT` (action)
    - [`serverOperationsListByServer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L184) — `GET` (action)
    - [`serverUsagesListByServer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L225) — `GET` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L79) — `PATCH` (update)

### MAR-8B68E34CC79F5C55

**Operation:** [`Microsoft.Sql.Servers.serverOperationsListByServer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L193)  
**Location:** [`specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp:193:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L193)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/operations`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/operations`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Sql/servers`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}`
  - Operations:
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L240) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L60) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L88) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L42) — `GET` (read)
    - [`importDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L199) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L120) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L103) — `GET` (list)
    - [`listByServer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L169) — `GET` (action)
    - [`listInaccessibleByServer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L137) — `GET` (action)
    - [`refreshStatus`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L212) — `POST` (action)
    - [`replace`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L152) — `PUT` (action)
    - [`serverOperationsListByServer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L184) — `GET` (action)
    - [`serverUsagesListByServer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L225) — `GET` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L79) — `PATCH` (update)

### MAR-8931E1BC004EBA5C

**Operation:** [`Microsoft.Sql.Servers.serverUsagesListByServer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L234)  
**Location:** [`specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp:234:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L234)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/usages`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/usages`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Sql/servers`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}`
  - Operations:
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L240) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L60) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L88) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L42) — `GET` (read)
    - [`importDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L199) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L120) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L103) — `GET` (list)
    - [`listByServer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L169) — `GET` (action)
    - [`listInaccessibleByServer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L137) — `GET` (action)
    - [`refreshStatus`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L212) — `POST` (action)
    - [`replace`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L152) — `PUT` (action)
    - [`serverOperationsListByServer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L184) — `GET` (action)
    - [`serverUsagesListByServer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L225) — `GET` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/Server.tsp#L79) — `PATCH` (update)

### MAR-045DECA5E07C0E78

**Operation:** [`Microsoft.Sql.SyncAgents.listLinkedDatabases`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/SyncAgent.tsp#L86)  
**Location:** [`specification/sql/resource-manager/Microsoft.Sql/SQL/SyncAgent.tsp:86:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/SyncAgent.tsp#L86)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/syncAgents/{syncAgentName}/linkedDatabases`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/syncAgents/{syncAgentName}/linkedDatabases`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Sql/servers/syncAgents`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/SyncAgent.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/servers/{serverName}/syncAgents/{syncAgentName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/SyncAgent.tsp#L38) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/SyncAgent.tsp#L54) — `DELETE` (delete)
    - [`generateKey`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/SyncAgent.tsp#L71) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/SyncAgent.tsp#L33) — `GET` (read)
    - [`listByServer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/SyncAgent.tsp#L66) — `GET` (list)
    - [`listLinkedDatabases`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/sql/resource-manager/Microsoft.Sql/SQL/SyncAgent.tsp#L80) — `GET` (action)
