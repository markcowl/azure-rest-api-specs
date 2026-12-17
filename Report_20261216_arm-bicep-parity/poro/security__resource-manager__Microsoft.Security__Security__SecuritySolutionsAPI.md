# PORO violations: security › Microsoft.Security/Security/SecuritySolutionsAPI

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [security › Microsoft.Security/Security/SecuritySolutionsAPI](../specs/security__resource-manager__Microsoft.Security__Security__SecuritySolutionsAPI.md)

## Fixes a Bicep issue (2)

- [PORO-0B6EF2B8DED2FE1E](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/SecuritySolutionsAPI/ExternalSecuritySolution.tsp#L70) `unregistered-resource` GET `/subscriptions/{subscriptionId}/providers/Microsoft.Security/locations/{ascLocation}/ExternalSecuritySolutions` — `listByHomeRegion`
  - Resolving it fixes `Microsoft.Security/locations/ExternalSecuritySolutions`.
  - Bicep issue: [specification/security/resource-manager/Microsoft.Security/Security/SecuritySolutionsAPI|register-resource|resource.not-recognized|Microsoft.Security/locations/ExternalSecuritySolutions|TypeSpec declares GET `get` for `Microsoft.Security/locations/ExternalSecuritySolutions`, but as not attached to any resource; resolveArmResources returns no resource of this type.](../specs/security__resource-manager__Microsoft.Security__Security__SecuritySolutionsAPI.md#register-resource-1)
- [PORO-E112DED1CC29CEA9](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/security/resource-manager/Microsoft.Security/Security/SecuritySolutionsAPI/ExternalSecuritySolution.tsp#L64) `unregistered-resource` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/locations/{ascLocation}/ExternalSecuritySolutions/{externalSecuritySolutionsName}` — `get`
  - Resolving it fixes `Microsoft.Security/locations/ExternalSecuritySolutions`.
  - Bicep issue: [specification/security/resource-manager/Microsoft.Security/Security/SecuritySolutionsAPI|register-resource|resource.not-recognized|Microsoft.Security/locations/ExternalSecuritySolutions|TypeSpec declares GET `get` for `Microsoft.Security/locations/ExternalSecuritySolutions`, but as not attached to any resource; resolveArmResources returns no resource of this type.](../specs/security__resource-manager__Microsoft.Security__Security__SecuritySolutionsAPI.md#register-resource-1)
