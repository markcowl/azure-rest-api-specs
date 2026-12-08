# Categorized ARM operation findings

- Spec: `specification/authorization/resource-manager/Microsoft.Authorization/Authorization/PrivilegedAccess`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Provider operation (1)

### PORO-BF1F568F02CF96C3 — Provider operation

**Operation:** [`Microsoft.PrivilegedAccess.PrivilegedResources.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/PrivilegedAccess/routes.tsp#L45)  
**HTTP:** `GET /providers/Microsoft.Authorization/privilegedResources`  
**Origin:** [Rule diagnostic](README.md#poro-bf1f568f02cf96c3)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** If this operation is genuinely provider-scoped, add `@providerOperation` or use a provider operation template.

**Evidence:**

- Tenant provider route; no registered resource instance matched.
- Successful response 200 body: `Microsoft.PrivilegedAccess.PagedResourceProjection` (other).

## Needs review (5)

### PORO-0253D263AC0A097A — Needs review

**Operation:** [`Microsoft.PrivilegedAccess.PrivilegedResources.listRelatedResources`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/PrivilegedAccess/routes.tsp#L164)  
**HTTP:** `GET /providers/Microsoft.Authorization/privilegedResources/{privilegedResourceId}/relatedResources`  
**Origin:** [Rule diagnostic](README.md#poro-0253d263ac0a097a)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Azure.Core.Page<Microsoft.PrivilegedAccess.RelatedResourceProjection>` (other).

### PORO-CC3DFD467C4DDF44 — Needs review

**Operation:** [`Microsoft.PrivilegedAccess.PrivilegedResourceFavorites.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/PrivilegedAccess/routes.tsp#L199)  
**HTTP:** `GET /providers/Microsoft.Authorization/privilegedResourceFavorites`  
**Origin:** [Rule diagnostic](README.md#poro-cc3dfd467c4ddf44)  
**Diagnostic:** This list operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Azure.Core.Page<Microsoft.PrivilegedAccess.PrivilegedResourceFavorite>` (resource-list).

### PORO-F3C4327322AB66F9 — Needs review

**Operation:** [`Microsoft.PrivilegedAccess.PrivilegedResourceFavorites.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/PrivilegedAccess/routes.tsp#L211)  
**HTTP:** `GET /providers/Microsoft.Authorization/privilegedResourceFavorites/{favoriteId}`  
**Origin:** [Rule diagnostic](README.md#poro-f3c4327322ab66f9)  
**Diagnostic:** This read operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Microsoft.PrivilegedAccess.PrivilegedResourceFavorite` (resource).

### PORO-2F0972AB288A6926 — Needs review

**Operation:** [`Microsoft.PrivilegedAccess.PrivilegedResourceFavorites.createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/PrivilegedAccess/routes.tsp#L236)  
**HTTP:** `PUT /providers/Microsoft.Authorization/privilegedResourceFavorites/{favoriteId}`  
**Origin:** [Rule diagnostic](README.md#poro-2f0972ab288a6926)  
**Diagnostic:** This createOrUpdate operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Microsoft.PrivilegedAccess.PrivilegedResourceFavorite` (resource).
- Successful response 201 body: `Microsoft.PrivilegedAccess.PrivilegedResourceFavorite` (resource).

### PORO-716B0282FF92C496 — Needs review

**Operation:** [`Microsoft.PrivilegedAccess.PrivilegedResourceFavorites.delete`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/PrivilegedAccess/routes.tsp#L266)  
**HTTP:** `DELETE /providers/Microsoft.Authorization/privilegedResourceFavorites/{favoriteId}`  
**Origin:** [Rule diagnostic](README.md#poro-716b0282ff92c496)  
**Diagnostic:** This delete operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
