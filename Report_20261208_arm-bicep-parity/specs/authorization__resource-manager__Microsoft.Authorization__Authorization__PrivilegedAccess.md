# authorization › Microsoft.Authorization/Authorization/PrivilegedAccess

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/authorization/resource-manager/Microsoft.Authorization/Authorization/PrivilegedAccess](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/PrivilegedAccess)
- **Bicep folders:** `authorization`
- **TypeSpec issues:** 1 (1 needing work) · **complexity:** 🟢 simple · **via PORO:** 1 fixed, 0 related, 0 rule gap · **Bicep-specific:** 0

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Register an unregistered resource](#register-resource) | 1 | 🟢 simple |

<a id="register-resource"></a>
## Register an unregistered resource (1)

<a id="register-resource-1"></a>
#### 1. `Microsoft.Authorization/privilegedResourceFavorites`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · size 🟢 simple
- **TypeSpec:** [authorization/resource-manager/Microsoft.Authorization/Authorization/PrivilegedAccess](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/PrivilegedAccess) · [Microsoft.Authorization/Authorization/PrivilegedAccess/routes.tsp:199](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/PrivilegedAccess/routes.tsp#L199) · **Bicep folder:** [authorization](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/authorization)
- **Verdict:** TypeSpec encoding (API-neutral) — API-neutral resource registration / model association (see the fix). · cause: Resource registration (see the fix type) (PORO `unregistered-resource` (#5842))
- **PORO:** ✅ fixed by resolving a PORO violation
- **Bicep api-versions:** 2026-06-01-preview
- **Problem:** TypeSpec declares GET `get`, PUT `createOrUpdate` for `Microsoft.Authorization/privilegedResourceFavorites`, but as provider operations; resolveArmResources returns no resource of this type.
- **Fix:** Register the response model as an ARM resource and declare these operations with ARM resource operation templates on its interface; the model already declares `@segment("privilegedResourceFavorites")` ✓ (see registration details).
- **Registration details:**
  - Resource model: `Microsoft.PrivilegedAccess.PrivilegedResourceFavorite` ([Microsoft.Authorization/Authorization/PrivilegedAccess/PrivilegedResourceFavorite.tsp:35](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/PrivilegedAccess/PrivilegedResourceFavorite.tsp#L35))
  - Base: ProxyResource; tenant scoped (`@tenantResource`)
  - Type segment: the model already declares `privilegedResourceFavorites`, which matches Bicep ✓
  - Key: the model already declares `favoriteId`, matching the path parameter ✓
  - Bicep scopes: readable Tenant; writable Tenant
- **provider-or-resource-operation:** **Yes** — Yes, if resolved by registering the resource; the model already declares `@segment("privilegedResourceFavorites")` ✓.
  - [PORO-2F0972AB288A6926](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/PrivilegedAccess/routes.tsp#L236) `needs-review` on PUT `createOrUpdate`
  - [PORO-716B0282FF92C496](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/PrivilegedAccess/routes.tsp#L266) `needs-review` on DELETE `delete`
  - [PORO-CC3DFD467C4DDF44](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/PrivilegedAccess/routes.tsp#L199) `needs-review` on GET `list`
  - [PORO-F3C4327322AB66F9](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/PrivilegedAccess/routes.tsp#L211) `needs-review` on GET `get`
- **TypeSpec operations on this type's paths:**
  - GET `/providers/Microsoft.Authorization/privilegedResourceFavorites` — `list` ([Microsoft.Authorization/Authorization/PrivilegedAccess/routes.tsp:199](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/PrivilegedAccess/routes.tsp#L199)), resolved as provider operation
  - GET `/providers/Microsoft.Authorization/privilegedResourceFavorites/{favoriteId}` — `get` ([Microsoft.Authorization/Authorization/PrivilegedAccess/routes.tsp:211](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/PrivilegedAccess/routes.tsp#L211)), resolved as provider operation
  - PUT `/providers/Microsoft.Authorization/privilegedResourceFavorites/{favoriteId}` — `createOrUpdate` ([Microsoft.Authorization/Authorization/PrivilegedAccess/routes.tsp:236](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/PrivilegedAccess/routes.tsp#L236)), resolved as provider operation
  - DELETE `/providers/Microsoft.Authorization/privilegedResourceFavorites/{favoriteId}` — `delete` ([Microsoft.Authorization/Authorization/PrivilegedAccess/routes.tsp:266](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/PrivilegedAccess/routes.tsp#L266)), resolved as provider operation
- **Bicep:** [authorization/microsoft.authorization/2026-06-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/authorization/microsoft.authorization/2026-06-01-preview/types.md)
