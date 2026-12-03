# no-resource-name-conflict details

- Spec: `specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB`
- Source commit: `5b9885a4607421359d9ee65968e7f632f8b7cb3d`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261203_no-resource-name-conflict/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Conflicts

### NRNC-88CE4575F6EE

**Logical resource name:** `ClusterResource`  
**Diagnostic:** [`specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/ClusterResource.tsp:162:3`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/ClusterResource.tsp#L162)  
**Correlation:** `matched`  
**Recommendation (override-operation-resource-name):** Set the optional resource-name argument on the ARM resource decorator for `getCommandAsync` to a distinct value such as `ClusterResourceResourceGroup`, and use the same value for every operation that belongs to this resolved resource. If the operations are currently declared independently, refactor them into one resource operation interface so the name is defined once.
**Implementation group:** `NRNC-GROUP-3EADA0F4369F`  
**Change safety:** `mechanical` - The diagnostic is fully correlated, the target operation is known, and the change only supplies an existing optional logical-name argument.

**Evidence:**

- `getCommandAsync` is a `GET` read operation at [source](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/ClusterResource.tsp#L162).
- It is instantiated from `ArmResourceRead`.
- It is declared in interface `ClusterResources` at [source](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/ClusterResource.tsp#L52).
- The conflicting operation resolves to `Microsoft.DocumentDB/cassandraClusters/commands`.

**Conflicting resources and operations:**

- [`Microsoft.DocumentDB/cassandraClusters/backups`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/ClusterResource.tsp#L15)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/cassandraClusters/{clusterName}/backups/{backupId}`
  - Operations:
    - [`getBackup`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/ClusterResource.tsp#L203) — `GET` (read)
- [`Microsoft.DocumentDB/cassandraClusters/commands`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/ClusterResource.tsp#L15)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/cassandraClusters/{clusterName}/commands/{commandId}`
  - Operations:
    - [`getCommandAsync`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/ClusterResource.tsp#L162) — `GET` (read)
- [`Microsoft.DocumentDB/cassandraClusters`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/ClusterResource.tsp#L15)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/cassandraClusters/{clusterName}`
  - Operations:
    - [`createUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/ClusterResource.tsp#L59) — `PUT` (createOrUpdate)
    - [`deallocate`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/ClusterResource.tsp#L228) — `POST` (action)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/ClusterResource.tsp#L87) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/ClusterResource.tsp#L54) — `GET` (read)
    - [`invokeCommand`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/ClusterResource.tsp#L113) — `POST` (action)
    - [`invokeCommandAsync`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/ClusterResource.tsp#L129) — `POST` (action)
    - [`listBackups`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/ClusterResource.tsp#L187) — `GET` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/ClusterResource.tsp#L95) — `GET` (list)
    - [`listBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/ClusterResource.tsp#L104) — `GET` (list)
    - [`listCommand`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/ClusterResource.tsp#L146) — `GET` (action)
    - [`start`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/ClusterResource.tsp#L240) — `POST` (action)
    - [`status`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/ClusterResource.tsp#L251) — `GET` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/ClusterResource.tsp#L69) — `PATCH` (update)
**Expected wire/API invariants:**

- Preserve every existing HTTP route and API version.
- Preserve request and response schemas, status codes, and long-running-operation behavior.
- Preserve each operation's existing HTTP verb; change only logical ARM resource naming or grouping metadata.

**Targeted validation:**

- `pnpm exec tsp compile "specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/main.tsp" --no-emit`
- `node eng/tools/typespec-arm-resource-data/cmd/typespec-arm-resource-data.js --project "specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB" --source-ref 5b9885a4607421359d9ee65968e7f632f8b7cb3d --tool-source-commit 45c0afe6a7ea98e18f69cce8264e5927f1ef6e94 --report-directory Report_20261203_no-resource-name-conflict --timeout 300`

### NRNC-EBB3A4E448DC

**Logical resource name:** `ClusterResource`  
**Diagnostic:** [`specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/ClusterResource.tsp:203:3`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/ClusterResource.tsp#L203)  
**Correlation:** `matched`  
**Recommendation (override-operation-resource-name):** Set the optional resource-name argument on the ARM resource decorator for `getBackup` to a distinct value such as `ClusterResourceResourceGroup`, and use the same value for every operation that belongs to this resolved resource. If the operations are currently declared independently, refactor them into one resource operation interface so the name is defined once.
**Implementation group:** `NRNC-GROUP-3EADA0F4369F`  
**Change safety:** `mechanical` - The diagnostic is fully correlated, the target operation is known, and the change only supplies an existing optional logical-name argument.

**Evidence:**

- `getBackup` is a `GET` read operation at [source](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/ClusterResource.tsp#L203).
- It is instantiated from `ArmResourceRead`.
- It is declared in interface `ClusterResources` at [source](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/ClusterResource.tsp#L52).
- The conflicting operation resolves to `Microsoft.DocumentDB/cassandraClusters/backups`.

**Conflicting resources and operations:**

- [`Microsoft.DocumentDB/cassandraClusters/backups`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/ClusterResource.tsp#L15)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/cassandraClusters/{clusterName}/backups/{backupId}`
  - Operations:
    - [`getBackup`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/ClusterResource.tsp#L203) — `GET` (read)
- [`Microsoft.DocumentDB/cassandraClusters/commands`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/ClusterResource.tsp#L15)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/cassandraClusters/{clusterName}/commands/{commandId}`
  - Operations:
    - [`getCommandAsync`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/ClusterResource.tsp#L162) — `GET` (read)
- [`Microsoft.DocumentDB/cassandraClusters`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/ClusterResource.tsp#L15)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/cassandraClusters/{clusterName}`
  - Operations:
    - [`createUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/ClusterResource.tsp#L59) — `PUT` (createOrUpdate)
    - [`deallocate`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/ClusterResource.tsp#L228) — `POST` (action)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/ClusterResource.tsp#L87) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/ClusterResource.tsp#L54) — `GET` (read)
    - [`invokeCommand`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/ClusterResource.tsp#L113) — `POST` (action)
    - [`invokeCommandAsync`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/ClusterResource.tsp#L129) — `POST` (action)
    - [`listBackups`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/ClusterResource.tsp#L187) — `GET` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/ClusterResource.tsp#L95) — `GET` (list)
    - [`listBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/ClusterResource.tsp#L104) — `GET` (list)
    - [`listCommand`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/ClusterResource.tsp#L146) — `GET` (action)
    - [`start`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/ClusterResource.tsp#L240) — `POST` (action)
    - [`status`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/ClusterResource.tsp#L251) — `GET` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/ClusterResource.tsp#L69) — `PATCH` (update)
**Expected wire/API invariants:**

- Preserve every existing HTTP route and API version.
- Preserve request and response schemas, status codes, and long-running-operation behavior.
- Preserve each operation's existing HTTP verb; change only logical ARM resource naming or grouping metadata.

**Targeted validation:**

- `pnpm exec tsp compile "specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/main.tsp" --no-emit`
- `node eng/tools/typespec-arm-resource-data/cmd/typespec-arm-resource-data.js --project "specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB" --source-ref 5b9885a4607421359d9ee65968e7f632f8b7cb3d --tool-source-commit 45c0afe6a7ea98e18f69cce8264e5927f1ef6e94 --report-directory Report_20261203_no-resource-name-conflict --timeout 300`
