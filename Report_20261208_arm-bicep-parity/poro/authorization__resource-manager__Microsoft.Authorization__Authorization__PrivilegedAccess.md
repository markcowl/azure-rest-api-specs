# PORO violations: authorization › Microsoft.Authorization/Authorization/PrivilegedAccess

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [authorization › Microsoft.Authorization/Authorization/PrivilegedAccess](../specs/authorization__resource-manager__Microsoft.Authorization__Authorization__PrivilegedAccess.md)

## Fixes a Bicep issue (4)

- [PORO-CC3DFD467C4DDF44](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/PrivilegedAccess/routes.tsp#L199) `needs-review` GET `/providers/Microsoft.Authorization/privilegedResourceFavorites` — `list`
  - Resolving it fixes `Microsoft.Authorization/privilegedResourceFavorites`.
  - Bicep issue: [specification/authorization/resource-manager/Microsoft.Authorization/Authorization/PrivilegedAccess|register-resource|resource.not-recognized|Microsoft.Authorization/privilegedResourceFavorites|TypeSpec declares GET `get`, PUT `createOrUpdate` for `Microsoft.Authorization/privilegedResourceFavorites`, but as provider operations; resolveArmResources returns no resource of this type.](../specs/authorization__resource-manager__Microsoft.Authorization__Authorization__PrivilegedAccess.md#register-resource-1)
- [PORO-F3C4327322AB66F9](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/PrivilegedAccess/routes.tsp#L211) `needs-review` GET `/providers/Microsoft.Authorization/privilegedResourceFavorites/{favoriteId}` — `get`
  - Resolving it fixes `Microsoft.Authorization/privilegedResourceFavorites`.
  - Bicep issue: [specification/authorization/resource-manager/Microsoft.Authorization/Authorization/PrivilegedAccess|register-resource|resource.not-recognized|Microsoft.Authorization/privilegedResourceFavorites|TypeSpec declares GET `get`, PUT `createOrUpdate` for `Microsoft.Authorization/privilegedResourceFavorites`, but as provider operations; resolveArmResources returns no resource of this type.](../specs/authorization__resource-manager__Microsoft.Authorization__Authorization__PrivilegedAccess.md#register-resource-1)
- [PORO-2F0972AB288A6926](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/PrivilegedAccess/routes.tsp#L236) `needs-review` PUT `/providers/Microsoft.Authorization/privilegedResourceFavorites/{favoriteId}` — `createOrUpdate`
  - Resolving it fixes `Microsoft.Authorization/privilegedResourceFavorites`.
  - Bicep issue: [specification/authorization/resource-manager/Microsoft.Authorization/Authorization/PrivilegedAccess|register-resource|resource.not-recognized|Microsoft.Authorization/privilegedResourceFavorites|TypeSpec declares GET `get`, PUT `createOrUpdate` for `Microsoft.Authorization/privilegedResourceFavorites`, but as provider operations; resolveArmResources returns no resource of this type.](../specs/authorization__resource-manager__Microsoft.Authorization__Authorization__PrivilegedAccess.md#register-resource-1)
- [PORO-716B0282FF92C496](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/PrivilegedAccess/routes.tsp#L266) `needs-review` DELETE `/providers/Microsoft.Authorization/privilegedResourceFavorites/{favoriteId}` — `delete`
  - Resolving it fixes `Microsoft.Authorization/privilegedResourceFavorites`.
  - Bicep issue: [specification/authorization/resource-manager/Microsoft.Authorization/Authorization/PrivilegedAccess|register-resource|resource.not-recognized|Microsoft.Authorization/privilegedResourceFavorites|TypeSpec declares GET `get`, PUT `createOrUpdate` for `Microsoft.Authorization/privilegedResourceFavorites`, but as provider operations; resolveArmResources returns no resource of this type.](../specs/authorization__resource-manager__Microsoft.Authorization__Authorization__PrivilegedAccess.md#register-resource-1)

## Type/function not in Bicep (2)

- [PORO-BF1F568F02CF96C3](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/PrivilegedAccess/routes.tsp#L45) `provider-operation` GET `/providers/Microsoft.Authorization/privilegedResources` — `list`
  - Bicep has no resource type `Microsoft.Authorization/privilegedResources` in `authorization`.
- [PORO-0253D263AC0A097A](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/PrivilegedAccess/routes.tsp#L164) `needs-review` GET `/providers/Microsoft.Authorization/privilegedResources/{privilegedResourceId}/relatedResources` — `listRelatedResources`
  - Bicep has no resource type `Microsoft.Authorization/privilegedResources/relatedResources` in `authorization`.
