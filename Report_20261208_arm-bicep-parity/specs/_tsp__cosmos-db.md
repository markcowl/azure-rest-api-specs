# _tsp/cosmos-db

[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)

**Coverage:** 🟠 Resource gaps  
**Spec service:** `cosmos-db`  
**Bicep sources (log.out):** `specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB/tspconfig.yaml`

## Correlated TypeSpec projects

| Project | Correlated by | Versions | Status |
| --- | --- | --- | --- |
| `specification/cosmos-db/resource-manager/Microsoft.DocumentDB/DocumentDB` | tsp-source | 2026-03-15, 2026-04-01-preview, 2026-07-15, 2026-09-01-preview | ok |

## Versions

- Bicep api-versions (4): 2026-03-15, 2026-04-01-preview, 2026-07-15, 2026-09-01-preview
- TypeSpec versions (4): 2026-03-15, 2026-04-01-preview, 2026-07-15, 2026-09-01-preview
- Compared: 2026-03-15, 2026-04-01-preview, 2026-07-15, 2026-09-01-preview

## Resource parity (compared versions)

| Bicep resource-versions | Matched | Exact match | Bicep-only | TypeSpec-only |
| --- | --- | --- | --- | --- |
| 212 | 206 | 198 | 6 | 4 |

## Findings

| Severity | Category | Resource type | Versions | Detail |
| --- | --- | --- | --- | --- |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.DocumentDB/locations/softDeletedDatabaseAccounts | 2026-04-01-preview, 2026-09-01-preview | bicep resource has operations in TypeSpec (provider operation GET get) but resolveArmResources does not return it as a resource |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.DocumentDB/locations/softDeletedDatabaseAccounts/softDeletedSqlDatabases | 2026-04-01-preview, 2026-09-01-preview | bicep resource has operations in TypeSpec (provider operation GET get) but resolveArmResources does not return it as a resource |
| blocker | [Operations exist but no ARM resource is resolved](../issues.md#resourcenot-recognized) | Microsoft.DocumentDB/locations/softDeletedDatabaseAccounts/softDeletedSqlDatabases/softDeletedSqlContainers | 2026-04-01-preview, 2026-09-01-preview | bicep resource has operations in TypeSpec (provider operation GET get) but resolveArmResources does not return it as a resource |
| major | [No writable scope (PUT not associated)](../issues.md#scopewritable-missing) | Microsoft.DocumentDB/databaseAccounts/notebookWorkspaces | 4 versions (2026-09-01-preview…) | bicep writable=ResourceGroup; typespec PUT ops derive None |
| minor | [TypeSpec-only GET-only resource](../issues.md#resourceextra-read-only) | Microsoft.DocumentDB/cassandraClusters/backups | 2026-04-01-preview, 2026-09-01-preview | typespec-only resource (Tracked; ops: read) |
| minor | [TypeSpec-only GET-only resource](../issues.md#resourceextra-read-only) | Microsoft.DocumentDB/cassandraClusters/commands | 2026-04-01-preview, 2026-09-01-preview | typespec-only resource (Tracked; ops: read) |
| minor | [Writable via PATCH only](../issues.md#scopewritable-patch-only) | Microsoft.DocumentDB/databaseAccounts | 4 versions (2026-09-01-preview…) | bicep writable=ResourceGroup; typespec PUT ops derive None, PATCH derives ResourceGroup |

## Recommendations

- **Operations exist but no ARM resource is resolved** — Model as a resource (`@armResourceOperations` interface over TrackedResource/ProxyResource/ExtensionResource with `ArmResourceRead`/`ArmResourceCreateOrReplace*`).
- **No writable scope (PUT not associated)** — Use `ArmResourceCreateOrReplaceAsync/Sync` (or `ArmResourceCreateOrUpdateAsync`) in the resource interface.
- **TypeSpec-only GET-only resource** — Filter: emit GET-only types only when the model is a true ARM resource envelope. Long term, avoid modeling operation-status endpoints as resources (use LRO headers / non-resource operations).
