# cosmos-db › Microsoft.DocumentDB/DocumentDB

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB)
- **Bicep folders:** `_legacy/cosmos-db`, `_tsp/cosmos-db`
- **TypeSpec issues:** 4 (4 needing work) · **complexity:** 🟢 simple · **via PORO:** 4 fixed, 0 related, 0 rule gap · **Bicep-specific:** 0
- **Other issues (library, emitter, missing resources; no spec change):** 4

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Register an unregistered resource](#register-resource) | 3 | 🟢 simple |
| [Deployment scopes differ](#scope) | 1 | 🟢 simple |
| [Mapping: PATCH-only resources are writable](#generator-patch-scope) | 1 | — |
| [TypeSpec-only resources removed by a clear filter rule](#generator-filter) | 2 | — |
| [Bicep api-versions not in TypeSpec](#version-not-in-typespec) | 1 | — |

<a id="register-resource"></a>
## Register an unregistered resource (3)

<a id="register-resource-1"></a>
#### 1. `Microsoft.DocumentDB/locations/softDeletedDatabaseAccounts`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · size 🟢 simple
- **TypeSpec:** [cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB) · [Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp:292](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L292) · **Bicep folder:** [_tsp/cosmos-db](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/_tsp/cosmos-db)
- **Verdict:** TypeSpec encoding (API-neutral) — API-neutral resource registration / model association (see the fix). · cause: Resource registration (see the fix type) (PORO `unregistered-resource` (#5842))
- **PORO:** ✅ fixed by resolving a PORO violation
- **Bicep api-versions:** 2026-04-01-preview, 2026-09-01-preview
- **Problem:** TypeSpec declares GET `get` for `Microsoft.DocumentDB/locations/softDeletedDatabaseAccounts`, but as provider operations; resolveArmResources returns no resource of this type.
- **Fix:** Register the response model as an ARM resource and declare these operations with ARM resource operation templates on its interface; the model already declares `@segment("softDeletedDatabaseAccounts")` ✓; add `@parentResource(LocationGetResult)` (see registration details).
- **Registration details:**
  - Resource model: `Microsoft.DocumentDB.SoftDeletedDatabaseAccountGetResult` ([Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp:120](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L120))
  - Base: ProxyResource; resource-group scoped
  - Type segment: the model already declares `softDeletedDatabaseAccounts`, which matches Bicep ✓
  - Key: the model already declares `accountName`, matching the path parameter ✓
  - Parent: add `@parentResource(LocationGetResult)` (`Microsoft.DocumentDB/locations`, already registered)
  - Bicep scopes: readable ResourceGroup; writable None
- **provider-or-resource-operation:** **Yes** — Yes, if resolved by registering the resource; the model already declares `@segment("softDeletedDatabaseAccounts")` ✓; add `@parentResource(LocationGetResult)`.
  - [PORO-19A7C4333EFC01A5](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L337) `needs-review` on GET `listByResourceGroupAndLocation`
  - [PORO-4E0F5082E714F1A8](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L353) `needs-review` on DELETE `restore`
  - [PORO-9ABBF8788D7144D3](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L321) `no-operation-decorator` on GET `listByLocation`
  - [PORO-D56A740BC6728C3C](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L292) `needs-review` on GET `get`
  - [PORO-F4CD299CE4747249](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L386) `needs-review` on DELETE `purge`
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/locations/{location}/softDeletedDatabaseAccounts/{accountName}` — `get` ([Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp:292](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L292)), resolved as provider operation
  - GET `/subscriptions/{subscriptionId}/providers/Microsoft.DocumentDB/locations/{location}/softDeletedDatabaseAccounts` — `listByLocation` ([Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp:321](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L321)), resolved as provider operation
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/locations/{location}/softDeletedDatabaseAccounts` — `listByResourceGroupAndLocation` ([Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp:337](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L337)), resolved as provider operation
  - DELETE `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/locations/{location}/softDeletedDatabaseAccounts/{accountName}?softDeleteActionKind=RestoreSoftDeletedResource` — `restore` ([Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp:353](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L353)), resolved as provider operation
  - DELETE `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/locations/{location}/softDeletedDatabaseAccounts/{accountName}?softDeleteActionKind=PermanentDeleteResource` — `purge` ([Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp:386](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L386)), resolved as provider operation
- **Bicep:** [_tsp/cosmos-db/microsoft.documentdb/2026-04-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/_tsp/cosmos-db/microsoft.documentdb/2026-04-01-preview/types.md) · [_tsp/cosmos-db/microsoft.documentdb/2026-09-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/_tsp/cosmos-db/microsoft.documentdb/2026-09-01-preview/types.md)

<a id="register-resource-2"></a>
#### 2. `Microsoft.DocumentDB/locations/softDeletedDatabaseAccounts/softDeletedSqlDatabases`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · size 🟢 simple
- **TypeSpec:** [cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB) · [Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp:428](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L428) · **Bicep folder:** [_tsp/cosmos-db](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/_tsp/cosmos-db)
- **Verdict:** TypeSpec encoding (API-neutral) — API-neutral resource registration / model association (see the fix). · cause: Resource registration (see the fix type) (PORO `unregistered-resource` (#5842))
- **PORO:** ✅ fixed by resolving a PORO violation
- **Bicep api-versions:** 2026-04-01-preview, 2026-09-01-preview
- **Problem:** TypeSpec declares GET `get` for `Microsoft.DocumentDB/locations/softDeletedDatabaseAccounts/softDeletedSqlDatabases`, but as provider operations; resolveArmResources returns no resource of this type.
- **Fix:** Register the response model as an ARM resource and declare these operations with ARM resource operation templates on its interface; the model already declares `@segment("softDeletedSqlDatabases")` ✓; also register the parent `Microsoft.DocumentDB/locations/softDeletedDatabaseAccounts` (see registration details).
- **Registration details:**
  - Resource model: `Microsoft.DocumentDB.SoftDeletedSqlDatabaseGetResult` ([Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp:184](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L184))
  - Base: ProxyResource; resource-group scoped
  - Type segment: the model already declares `softDeletedSqlDatabases`, which matches Bicep ✓
  - Key: the model already declares `databaseName`, matching the path parameter ✓
  - Parent: `Microsoft.DocumentDB/locations/softDeletedDatabaseAccounts` is **not registered** — register it too, then `@parentResource(...)`
  - Bicep scopes: readable ResourceGroup; writable None
- **provider-or-resource-operation:** **Yes** — Yes, if resolved by registering the resource; the model already declares `@segment("softDeletedSqlDatabases")` ✓; also register the parent `Microsoft.DocumentDB/locations/softDeletedDatabaseAccounts`.
  - [PORO-1C60FE5657C526FD](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L461) `needs-review` on GET `list`
  - [PORO-5E602A93812544F6](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L526) `needs-review` on DELETE `purge`
  - [PORO-84A48AF44F52BDB0](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L428) `needs-review` on GET `get`
  - [PORO-997BF3A271867D99](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L486) `needs-review` on DELETE `restore`
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/locations/{location}/softDeletedDatabaseAccounts/{accountName}/softDeletedSqlDatabases/{databaseName}` — `get` ([Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp:428](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L428)), resolved as provider operation
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/locations/{location}/softDeletedDatabaseAccounts/{accountName}/softDeletedSqlDatabases` — `list` ([Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp:456](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L456)), resolved as provider operation
  - DELETE `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/locations/{location}/softDeletedDatabaseAccounts/{accountName}/softDeletedSqlDatabases/{databaseName}?softDeleteActionKind=RestoreSoftDeletedResource` — `restore` ([Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp:486](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L486)), resolved as provider operation
  - DELETE `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/locations/{location}/softDeletedDatabaseAccounts/{accountName}/softDeletedSqlDatabases/{databaseName}?softDeleteActionKind=PermanentDeleteResource` — `purge` ([Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp:526](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L526)), resolved as provider operation
- **Bicep:** [_tsp/cosmos-db/microsoft.documentdb/2026-04-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/_tsp/cosmos-db/microsoft.documentdb/2026-04-01-preview/types.md) · [_tsp/cosmos-db/microsoft.documentdb/2026-09-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/_tsp/cosmos-db/microsoft.documentdb/2026-09-01-preview/types.md)

<a id="register-resource-3"></a>
#### 3. `Microsoft.DocumentDB/locations/softDeletedDatabaseAccounts/softDeletedSqlDatabases/softDeletedSqlContainers`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · size 🟢 simple
- **TypeSpec:** [cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB) · [Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp:575](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L575) · **Bicep folder:** [_tsp/cosmos-db](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/_tsp/cosmos-db)
- **Verdict:** TypeSpec encoding (API-neutral) — API-neutral resource registration / model association (see the fix). · cause: Resource registration (see the fix type) (PORO `unregistered-resource` (#5842))
- **PORO:** ✅ fixed by resolving a PORO violation
- **Bicep api-versions:** 2026-04-01-preview, 2026-09-01-preview
- **Problem:** TypeSpec declares GET `get` for `Microsoft.DocumentDB/locations/softDeletedDatabaseAccounts/softDeletedSqlDatabases/softDeletedSqlContainers`, but as provider operations; resolveArmResources returns no resource of this type.
- **Fix:** Register the response model as an ARM resource and declare these operations with ARM resource operation templates on its interface; the model already declares `@segment("softDeletedSqlContainers")` ✓; also register the parent `Microsoft.DocumentDB/locations/softDeletedDatabaseAccounts/softDeletedSqlDatabases` (see registration details).
- **Registration details:**
  - Resource model: `Microsoft.DocumentDB.SoftDeletedSqlContainerGetResult` ([Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp:258](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L258))
  - Base: ProxyResource; resource-group scoped
  - Type segment: the model already declares `softDeletedSqlContainers`, which matches Bicep ✓
  - Key: the model already declares `containerName`, matching the path parameter ✓
  - Parent: `Microsoft.DocumentDB/locations/softDeletedDatabaseAccounts/softDeletedSqlDatabases` is **not registered** — register it too, then `@parentResource(...)`
  - Bicep scopes: readable ResourceGroup; writable None
- **provider-or-resource-operation:** **Yes** — Yes, if resolved by registering the resource; the model already declares `@segment("softDeletedSqlContainers")` ✓; also register the parent `Microsoft.DocumentDB/locations/softDeletedDatabaseAccounts/softDeletedSqlDatabases`.
  - [PORO-03FB479374E2F682](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L575) `needs-review` on GET `get`
  - [PORO-0DCF30A9C02EEFF4](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L694) `needs-review` on DELETE `purge`
  - [PORO-E8DCE05B1085CB8B](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L647) `needs-review` on DELETE `restore`
  - [PORO-FEF2E7567DE77976](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L615) `needs-review` on GET `list`
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/locations/{location}/softDeletedDatabaseAccounts/{accountName}/softDeletedSqlDatabases/{databaseName}/softDeletedSqlContainers/{containerName}` — `get` ([Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp:575](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L575)), resolved as provider operation
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/locations/{location}/softDeletedDatabaseAccounts/{accountName}/softDeletedSqlDatabases/{databaseName}/softDeletedSqlContainers` — `list` ([Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp:610](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L610)), resolved as provider operation
  - DELETE `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/locations/{location}/softDeletedDatabaseAccounts/{accountName}/softDeletedSqlDatabases/{databaseName}/softDeletedSqlContainers/{containerName}?softDeleteActionKind=RestoreSoftDeletedResource` — `restore` ([Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp:647](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L647)), resolved as provider operation
  - DELETE `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/locations/{location}/softDeletedDatabaseAccounts/{accountName}/softDeletedSqlDatabases/{databaseName}/softDeletedSqlContainers/{containerName}?softDeleteActionKind=PermanentDeleteResource` — `purge` ([Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp:694](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/SoftDeletedResources.tsp#L694)), resolved as provider operation
- **Bicep:** [_tsp/cosmos-db/microsoft.documentdb/2026-04-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/_tsp/cosmos-db/microsoft.documentdb/2026-04-01-preview/types.md) · [_tsp/cosmos-db/microsoft.documentdb/2026-09-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/_tsp/cosmos-db/microsoft.documentdb/2026-09-01-preview/types.md)

<a id="scope"></a>
## Deployment scopes differ (1)

<a id="scope-4"></a>
#### 4. `Microsoft.DocumentDB/databaseAccounts/notebookWorkspaces`

- **Fix type:** [Deployment scopes differ](../fix-guide.md#scope) · size 🟢 simple
- **TypeSpec:** [cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB) · [Microsoft.DocumentDB/DocumentDB/NotebookWorkspace.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/NotebookWorkspace.tsp#L14) · **Bicep folder:** [_tsp/cosmos-db](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/_tsp/cosmos-db)
- **Verdict:** TypeSpec encoding (API-neutral) — Operation has no ARM operation decorator · cause: Operation has no ARM operation decorator (PORO `no-operation-decorator` (#5842))
  - PUT `Microsoft.DocumentDB/databaseAccounts/{accountName}/notebookWorkspaces/{notebookWorkspaceName}` (`createOrUpdate`) has no ARM operation decorator although its interface is `@armResourceOperations`.
- **PORO:** ✅ fixed by resolving a PORO violation
- **Bicep api-versions:** 2026-03-15, 2026-04-01-preview, 2026-07-15, 2026-09-01-preview
- **Problem:** bicep writable=ResourceGroup; typespec PUT ops derive None
- **Fix:** The PUT for this resource is declared without an ARM operation template/decorator, so it is not attached to the resource and contributes no writable scope. Declare it with `ArmResourceCreateOrReplaceAsync<>` (or `@armResourceCreateOrUpdate`) on the resource's `@armResourceOperations` interface.
- **provider-or-resource-operation:** **Yes** — Yes: the violation is on this resource's own PUT; resolving it by declaring the operation with `ArmResourceCreateOrReplaceAsync<>` (or `@armResourceCreateOrUpdate`) attaches it to the resource and yields the Bicep writable scope (ResourceGroup) from its path.
  - [PORO-95581ECD67966525](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/NotebookWorkspace.tsp#L43) `no-operation-decorator` on PUT `createOrUpdate`
- **Sources:** [Microsoft.DocumentDB/DocumentDB/NotebookWorkspace.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/NotebookWorkspace.tsp#L14) · [Microsoft.DocumentDB/DocumentDB/NotebookWorkspace.tsp:31](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/NotebookWorkspace.tsp#L31)
- **Bicep:** [_tsp/cosmos-db/microsoft.documentdb/2026-03-15](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/_tsp/cosmos-db/microsoft.documentdb/2026-03-15/types.md) · [_tsp/cosmos-db/microsoft.documentdb/2026-04-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/_tsp/cosmos-db/microsoft.documentdb/2026-04-01-preview/types.md) · [_tsp/cosmos-db/microsoft.documentdb/2026-07-15](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/_tsp/cosmos-db/microsoft.documentdb/2026-07-15/types.md) · [_tsp/cosmos-db/microsoft.documentdb/2026-09-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/_tsp/cosmos-db/microsoft.documentdb/2026-09-01-preview/types.md)

<a id="generator-patch-scope"></a>
## Mapping: PATCH-only resources are writable (1)

<a id="generator-patch-scope-5"></a>
#### 5. `Microsoft.DocumentDB/databaseAccounts`

- **Fix type:** [Mapping: PATCH-only resources are writable](../fix-guide.md#generator-patch-scope) · size —
- **TypeSpec:** [cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB) · [Microsoft.DocumentDB/DocumentDB/DatabaseAccountGetResults.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/DatabaseAccountGetResults.tsp#L13) · **Bicep folder:** [_tsp/cosmos-db](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/_tsp/cosmos-db)
- **Verdict:** Bicep emitter mapping (metadata sufficient) — Bicep emitter mapping or filter rule; the metadata is sufficient.
- **Bicep api-versions:** 2026-03-15, 2026-04-01-preview, 2026-07-15, 2026-09-01-preview
- **Problem:** bicep writable=ResourceGroup; typespec PUT ops derive None, PATCH derives ResourceGroup
- **Fix:** Generator mapping: writable scopes = scopes of PUT or PATCH.
- **Sources:** [Microsoft.DocumentDB/DocumentDB/DatabaseAccountGetResults.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/DatabaseAccountGetResults.tsp#L13) · [Microsoft.DocumentDB/DocumentDB/DatabaseAccountGetResults.tsp:49](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/DatabaseAccountGetResults.tsp#L49) · [Microsoft.DocumentDB/DocumentDB/DatabaseAccountGetResults.tsp:66](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/DatabaseAccountGetResults.tsp#L66)
- **Bicep:** [_tsp/cosmos-db/microsoft.documentdb/2026-03-15](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/_tsp/cosmos-db/microsoft.documentdb/2026-03-15/types.md) · [_tsp/cosmos-db/microsoft.documentdb/2026-04-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/_tsp/cosmos-db/microsoft.documentdb/2026-04-01-preview/types.md) · [_tsp/cosmos-db/microsoft.documentdb/2026-07-15](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/_tsp/cosmos-db/microsoft.documentdb/2026-07-15/types.md) · [_tsp/cosmos-db/microsoft.documentdb/2026-09-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/_tsp/cosmos-db/microsoft.documentdb/2026-09-01-preview/types.md)

<a id="generator-filter"></a>
## TypeSpec-only resources removed by a clear filter rule (2)

<a id="generator-filter-6"></a>
#### 6. `Microsoft.DocumentDB/cassandraClusters/backups`

- **Fix type:** [TypeSpec-only resources removed by a clear filter rule](../fix-guide.md#generator-filter) · size —
- **TypeSpec:** [cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB) · [Microsoft.DocumentDB/DocumentDB/ClusterResource.tsp:15](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/ClusterResource.tsp#L15) · **Bicep folder:** [_tsp/cosmos-db](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/_tsp/cosmos-db)
- **Verdict:** Bicep emitter mapping (metadata sufficient) — Bicep emitter mapping or filter rule; the metadata is sufficient.
- **Bicep api-versions:** 2026-04-01-preview, 2026-09-01-preview
- **Problem:** typespec-only resource (Tracked; ops: read)
- **Fix:** Filter: Bicep emits a GET-only type only when the GET response schema is an ARM resource (x-ms-azure-resource). Operation-status / utility GETs modeled as resources should be excluded (or remodeled as non-resource operations).
- **Sources:** [Microsoft.DocumentDB/DocumentDB/ClusterResource.tsp:15](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/ClusterResource.tsp#L15)

<a id="generator-filter-7"></a>
#### 7. `Microsoft.DocumentDB/cassandraClusters/commands`

- **Fix type:** [TypeSpec-only resources removed by a clear filter rule](../fix-guide.md#generator-filter) · size —
- **TypeSpec:** [cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB) · [Microsoft.DocumentDB/DocumentDB/ClusterResource.tsp:15](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/ClusterResource.tsp#L15) · **Bicep folder:** [_tsp/cosmos-db](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/_tsp/cosmos-db)
- **Verdict:** Bicep emitter mapping (metadata sufficient) — Bicep emitter mapping or filter rule; the metadata is sufficient.
- **Bicep api-versions:** 2026-04-01-preview, 2026-09-01-preview
- **Problem:** typespec-only resource (Tracked; ops: read)
- **Fix:** Filter: Bicep emits a GET-only type only when the GET response schema is an ARM resource (x-ms-azure-resource). Operation-status / utility GETs modeled as resources should be excluded (or remodeled as non-resource operations).
- **Sources:** [Microsoft.DocumentDB/DocumentDB/ClusterResource.tsp:15](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/ClusterResource.tsp#L15)

<a id="version-not-in-typespec"></a>
## Bicep api-versions not in TypeSpec (1)

<a id="version-not-in-typespec-8"></a>
#### 8. Bicep api-versions not in TypeSpec

- **Fix type:** [Bicep api-versions not in TypeSpec](../fix-guide.md#version-not-in-typespec) · size —
- **TypeSpec:** [cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB) · **Bicep folder:** [_legacy/cosmos-db](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/_legacy/cosmos-db)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2015-04-01, 2015-04-08, 2015-11-06, 2016-03-19, 2016-03-31, 2019-08-01, 2019-08-01-preview, 2019-12-12, 2020-03-01, 2020-04-01, 2020-06-01-preview, 2020-09-01, 2021-01-15, 2021-03-01-preview, 2021-03-15, 2021-04-01-preview, 2021-04-15, 2021-05-15, 2021-06-15, 2021-07-01-preview, 2021-10-15, 2021-10-15-preview, 2021-11-15-preview, 2022-02-15-preview, 2022-05-15, 2022-05-15-preview, 2022-08-15, 2022-08-15-preview, 2022-11-15, 2022-11-15-preview, 2023-03-01-preview, 2023-03-15, 2023-03-15-preview, 2023-04-15, 2023-09-15, 2023-09-15-preview, 2023-11-15, 2023-11-15-preview, 2024-02-15-preview, 2024-05-15, 2024-05-15-preview, 2024-08-15, 2024-09-01-preview, 2024-11-15, 2024-12-01-preview, 2025-04-15, 2025-05-01-preview, 2025-10-15, 2025-11-01-preview
- **Problem:** 49/49 bicep api-versions have no TypeSpec version: 2015-04-01, 2015-04-08, 2015-11-06, 2016-03-19, 2016-03-31, 2019-08-01, 2019-08-01-preview, 2019-12-12, 2020-03-01, 2020-04-01, 2020-06-01-preview, 2020-09-01, 2021-01-15, 2021-03-01-preview, 2021-03-15, 2021-04-01-preview, 2021-04-15, 2021-05-15, 2021-06-15, 2021-07-01-preview, 2021-10-15, 2021-10-15-preview, 2021-11-15-preview, 2022-02-15-preview, 2022-05-15, 2022-05-15-preview, 2022-08-15, 2022-08-15-preview, 2022-11-15, 2022-11-15-preview, 2023-03-01-preview, 2023-03-15, 2023-03-15-preview, 2023-04-15, 2023-09-15, 2023-09-15-preview, 2023-11-15, 2023-11-15-preview, 2024-02-15-preview, 2024-05-15, 2024-05-15-preview, 2024-08-15, 2024-09-01-preview, 2024-11-15, 2024-12-01-preview, 2025-04-15, 2025-05-01-preview, 2025-10-15, 2025-11-01-preview
- **Fix:** None in TypeSpec: these versions remain swagger-generated (hybrid generation).
