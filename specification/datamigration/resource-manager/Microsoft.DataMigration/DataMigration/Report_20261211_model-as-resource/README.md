# model-as-resource details

- Spec: `specification/datamigration/resource-manager/Microsoft.DataMigration/DataMigration`
- Source commit: `9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/model-as-resource`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261211_model-as-resource/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### MAR-0C20FC0CA699C063

**Operation:** [`Microsoft.DataMigration.MigrationServices.listMigrations`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datamigration/resource-manager/Microsoft.DataMigration/DataMigration/MigrationService.tsp#L79)  
**Location:** [`specification/datamigration/resource-manager/Microsoft.DataMigration/DataMigration/MigrationService.tsp:79:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datamigration/resource-manager/Microsoft.DataMigration/DataMigration/MigrationService.tsp#L79)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataMigration/migrationServices/{migrationServiceName}/listMigrations`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataMigration/migrationServices/{migrationServiceName}/listMigrations`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.DataMigration/migrationServices`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datamigration/resource-manager/Microsoft.DataMigration/DataMigration/MigrationService.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataMigration/migrationServices/{migrationServiceName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datamigration/resource-manager/Microsoft.DataMigration/DataMigration/MigrationService.tsp#L33) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datamigration/resource-manager/Microsoft.DataMigration/DataMigration/MigrationService.tsp#L51) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datamigration/resource-manager/Microsoft.DataMigration/DataMigration/MigrationService.tsp#L28) — `GET` (read)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datamigration/resource-manager/Microsoft.DataMigration/DataMigration/MigrationService.tsp#L56) — `GET` (list)
    - [`listBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datamigration/resource-manager/Microsoft.DataMigration/DataMigration/MigrationService.tsp#L64) — `GET` (list)
    - [`listMigrations`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datamigration/resource-manager/Microsoft.DataMigration/DataMigration/MigrationService.tsp#L72) — `GET` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datamigration/resource-manager/Microsoft.DataMigration/DataMigration/MigrationService.tsp#L42) — `PATCH` (update)

### MAR-BEBC5B10F735A7CB

**Operation:** [`Microsoft.DataMigration.SqlMigrationServices.listMigrations`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datamigration/resource-manager/Microsoft.DataMigration/DataMigration/SqlMigrationService.tsp#L134)  
**Location:** [`specification/datamigration/resource-manager/Microsoft.DataMigration/DataMigration/SqlMigrationService.tsp:134:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datamigration/resource-manager/Microsoft.DataMigration/DataMigration/SqlMigrationService.tsp#L134)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataMigration/sqlMigrationServices/{sqlMigrationServiceName}/listMigrations`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataMigration/sqlMigrationServices/{sqlMigrationServiceName}/listMigrations`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.DataMigration/sqlMigrationServices`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datamigration/resource-manager/Microsoft.DataMigration/DataMigration/SqlMigrationService.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataMigration/sqlMigrationServices/{sqlMigrationServiceName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datamigration/resource-manager/Microsoft.DataMigration/DataMigration/SqlMigrationService.tsp#L43) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datamigration/resource-manager/Microsoft.DataMigration/DataMigration/SqlMigrationService.tsp#L66) — `DELETE` (delete)
    - [`deleteNode`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datamigration/resource-manager/Microsoft.DataMigration/DataMigration/SqlMigrationService.tsp#L116) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datamigration/resource-manager/Microsoft.DataMigration/DataMigration/SqlMigrationService.tsp#L38) — `GET` (read)
    - [`listAuthKeys`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datamigration/resource-manager/Microsoft.DataMigration/DataMigration/SqlMigrationService.tsp#L94) — `POST` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datamigration/resource-manager/Microsoft.DataMigration/DataMigration/SqlMigrationService.tsp#L78) — `GET` (list)
    - [`listBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datamigration/resource-manager/Microsoft.DataMigration/DataMigration/SqlMigrationService.tsp#L86) — `GET` (list)
    - [`listMigrations`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datamigration/resource-manager/Microsoft.DataMigration/DataMigration/SqlMigrationService.tsp#L127) — `GET` (action)
    - [`listMonitoringData`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datamigration/resource-manager/Microsoft.DataMigration/DataMigration/SqlMigrationService.tsp#L140) — `POST` (action)
    - [`regenerateAuthKeys`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datamigration/resource-manager/Microsoft.DataMigration/DataMigration/SqlMigrationService.tsp#L105) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/datamigration/resource-manager/Microsoft.DataMigration/DataMigration/SqlMigrationService.tsp#L52) — `PATCH` (update)
