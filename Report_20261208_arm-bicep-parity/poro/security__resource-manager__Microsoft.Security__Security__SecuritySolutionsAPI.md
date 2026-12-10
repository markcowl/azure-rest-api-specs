# PORO violations: security › Microsoft.Security/Security/SecuritySolutionsAPI

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [security › Microsoft.Security/Security/SecuritySolutionsAPI](../specs/security__resource-manager__Microsoft.Security__Security__SecuritySolutionsAPI.md)

## Fixes a Bicep issue (2)

- [PORO-3EF603A521F913C4](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/SecuritySolutionsAPI/ExternalSecuritySolution.tsp#L68) `unregistered-resource` GET `/subscriptions/{subscriptionId}/providers/Microsoft.Security/locations/{ascLocation}/ExternalSecuritySolutions` — `listByHomeRegion`
  - Resolving it fixes `Microsoft.Security/locations/ExternalSecuritySolutions`.
  - Bicep issue: [specification/security/resource-manager/Microsoft.Security/Security/SecuritySolutionsAPI|register-resource|resource.not-recognized|Microsoft.Security/locations/ExternalSecuritySolutions|TypeSpec declares GET `get` for `Microsoft.Security/locations/ExternalSecuritySolutions`, but as not attached to any resource; resolveArmResources returns no resource of this type.](../specs/security__resource-manager__Microsoft.Security__Security__SecuritySolutionsAPI.md#register-resource-1)
- [PORO-0D767F4CEE2F94BE](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/SecuritySolutionsAPI/ExternalSecuritySolution.tsp#L63) `unregistered-resource` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/locations/{ascLocation}/ExternalSecuritySolutions/{externalSecuritySolutionsName}` — `get`
  - Resolving it fixes `Microsoft.Security/locations/ExternalSecuritySolutions`.
  - Bicep issue: [specification/security/resource-manager/Microsoft.Security/Security/SecuritySolutionsAPI|register-resource|resource.not-recognized|Microsoft.Security/locations/ExternalSecuritySolutions|TypeSpec declares GET `get` for `Microsoft.Security/locations/ExternalSecuritySolutions`, but as not attached to any resource; resolveArmResources returns no resource of this type.](../specs/security__resource-manager__Microsoft.Security__Security__SecuritySolutionsAPI.md#register-resource-1)
