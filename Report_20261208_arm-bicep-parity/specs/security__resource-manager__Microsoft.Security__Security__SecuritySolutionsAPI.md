# security › Microsoft.Security/Security/SecuritySolutionsAPI

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/security/resource-manager/Microsoft.Security/Security/SecuritySolutionsAPI](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/SecuritySolutionsAPI)
- **Bicep folders:** `security`
- **TypeSpec issues:** 1 (1 needing work) · **complexity:** 🟢 simple · **via PORO:** 1 fixed, 0 related, 0 rule gap · **Bicep-specific:** 0

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Register an unregistered resource](#register-resource) | 1 | 🟢 simple |

<a id="register-resource"></a>
## Register an unregistered resource (1)

<a id="register-resource-1"></a>
#### 1. `Microsoft.Security/locations/ExternalSecuritySolutions`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · size 🟢 simple
- **Verdict:** TypeSpec encoding (API-neutral) — API-neutral resource registration / model association (see the fix). · cause: Resource registration (see the fix type) (PORO `unregistered-resource` (#5842))
- **PORO:** ✅ fixed by resolving a PORO violation
- **Bicep api-versions:** 2020-01-01
- **Problem:** TypeSpec declares GET `get` for `Microsoft.Security/locations/ExternalSecuritySolutions`, but as not attached to any resource; resolveArmResources returns no resource of this type.
- **Fix:** Register the response model as an ARM resource and declare these operations with ARM resource operation templates on its interface; the model already declares `@segment("ExternalSecuritySolutions")` ✓ (see registration details).
- **Registration details:**
  - Resource model: `SecuritySolutionsAPI.ExternalSecuritySolution` ([Microsoft.Security/Security/SecuritySolutionsAPI/ExternalSecuritySolution.tsp:28](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/SecuritySolutionsAPI/ExternalSecuritySolution.tsp#L28))
  - Base: TrackedResource; resource-group scoped
  - Type segment: the model already declares `ExternalSecuritySolutions`, which matches Bicep ✓
  - Key: the model already declares `externalSecuritySolutionsName`, matching the path parameter ✓
  - Parent: model already declares `@parentResource(ArmLocationResource)` (`Microsoft.Security/locations`) ✓
  - Bicep scopes: readable ResourceGroup; writable None
- **provider-or-resource-operation:** **Yes** — Yes, if resolved by registering the resource; the model already declares `@segment("ExternalSecuritySolutions")` ✓.
  - [PORO-0D767F4CEE2F94BE](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/SecuritySolutionsAPI/ExternalSecuritySolution.tsp#L63) `unregistered-resource` on GET `get`
  - [PORO-3EF603A521F913C4](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/SecuritySolutionsAPI/ExternalSecuritySolution.tsp#L68) `unregistered-resource` on GET `listByHomeRegion`
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/locations/{ascLocation}/ExternalSecuritySolutions/{externalSecuritySolutionsName}` — `get` ([Microsoft.Security/Security/SecuritySolutionsAPI/ExternalSecuritySolution.tsp:63](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/SecuritySolutionsAPI/ExternalSecuritySolution.tsp#L63)), resolved as **not in resolver output**
  - GET `/subscriptions/{subscriptionId}/providers/Microsoft.Security/locations/{ascLocation}/ExternalSecuritySolutions` — `listByHomeRegion` ([Microsoft.Security/Security/SecuritySolutionsAPI/ExternalSecuritySolution.tsp:68](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/SecuritySolutionsAPI/ExternalSecuritySolution.tsp#L68)), resolved as **not in resolver output**
- **Bicep:** [security/microsoft.security/2020-01-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security/microsoft.security/2020-01-01/types.md)
