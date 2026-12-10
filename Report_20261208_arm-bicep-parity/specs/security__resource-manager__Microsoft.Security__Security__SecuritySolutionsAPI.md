# security › Microsoft.Security/Security/SecuritySolutionsAPI

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/security/resource-manager/Microsoft.Security/Security/SecuritySolutionsAPI](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/SecuritySolutionsAPI)
- **Bicep folders:** `security`
- **TypeSpec issues:** 1 (1 needing work) · **complexity:** 🟢 simple · **via PORO:** 1 fixed, 0 related, 0 rule gap · **Bicep-specific:** 0
- **Other issues (library, emitter, missing resources; no spec change):** 6

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Register an unregistered resource](#register-resource) | 1 | 🟢 simple |
| [Version not in the TypeSpec project that defines the resource](#version-not-in-owning-project) | 6 | — |

<a id="register-resource"></a>
## Register an unregistered resource (1)

<a id="register-resource-1"></a>
#### 1. `Microsoft.Security/locations/ExternalSecuritySolutions`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · size 🟢 simple
- **TypeSpec:** [security/resource-manager/Microsoft.Security/Security/SecuritySolutionsAPI](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/SecuritySolutionsAPI) · [Microsoft.Security/Security/SecuritySolutionsAPI/ExternalSecuritySolution.tsp:63](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/SecuritySolutionsAPI/ExternalSecuritySolution.tsp#L63) · **Bicep folder:** [security](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security)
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

<a id="version-not-in-owning-project"></a>
## Version not in the TypeSpec project that defines the resource (6)

<a id="version-not-in-owning-project-2"></a>
#### 2. `Microsoft.Security/locations/allowedConnections`

- **Fix type:** [Version not in the TypeSpec project that defines the resource](../fix-guide.md#version-not-in-owning-project) · size —
- **TypeSpec:** [security/resource-manager/Microsoft.Security/Security/SecuritySolutionsAPI](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/SecuritySolutionsAPI) · [Microsoft.Security/Security/SecuritySolutionsAPI/AllowedConnectionsResource.tsp:59](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/SecuritySolutionsAPI/AllowedConnectionsResource.tsp#L59) · **Bicep folder:** [security](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2015-06-01-preview
- **Problem:** `Microsoft.Security/locations/allowedConnections` is defined in TypeSpec project `specification/security/resource-manager/Microsoft.Security/Security/SecuritySolutionsAPI`, which does not have 2015-06-01-preview; these Bicep versions are compared against another project that shares the folder.
- **Fix:** None in TypeSpec: these versions of this resource remain swagger-generated.
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/locations/{ascLocation}/allowedConnections/{connectionType}` — `get` ([Microsoft.Security/Security/SecuritySolutionsAPI/AllowedConnectionsResource.tsp:59](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/SecuritySolutionsAPI/AllowedConnectionsResource.tsp#L59)), resolved as `Microsoft.Security/locations/allowedConnections`
  - GET `/subscriptions/{subscriptionId}/providers/Microsoft.Security/locations/{ascLocation}/allowedConnections` — `listByHomeRegion` ([Microsoft.Security/Security/SecuritySolutionsAPI/AllowedConnectionsResource.tsp:64](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/SecuritySolutionsAPI/AllowedConnectionsResource.tsp#L64)), resolved as provider operation
- **Bicep:** [security/microsoft.security/2015-06-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security/microsoft.security/2015-06-01-preview/types.md)

<a id="version-not-in-owning-project-3"></a>
#### 3. `Microsoft.Security/locations/discoveredSecuritySolutions`

- **Fix type:** [Version not in the TypeSpec project that defines the resource](../fix-guide.md#version-not-in-owning-project) · size —
- **TypeSpec:** [security/resource-manager/Microsoft.Security/Security/SecuritySolutionsAPI](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/SecuritySolutionsAPI) · [Microsoft.Security/Security/SecuritySolutionsAPI/DiscoveredSecuritySolution.tsp:44](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/SecuritySolutionsAPI/DiscoveredSecuritySolution.tsp#L44) · **Bicep folder:** [security](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2015-06-01-preview
- **Problem:** `Microsoft.Security/locations/discoveredSecuritySolutions` is defined in TypeSpec project `specification/security/resource-manager/Microsoft.Security/Security/SecuritySolutionsAPI`, which does not have 2015-06-01-preview; these Bicep versions are compared against another project that shares the folder.
- **Fix:** None in TypeSpec: these versions of this resource remain swagger-generated.
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/locations/{ascLocation}/discoveredSecuritySolutions/{discoveredSecuritySolutionName}` — `get` ([Microsoft.Security/Security/SecuritySolutionsAPI/DiscoveredSecuritySolution.tsp:44](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/SecuritySolutionsAPI/DiscoveredSecuritySolution.tsp#L44)), resolved as `Microsoft.Security/locations/discoveredSecuritySolutions`
  - GET `/subscriptions/{subscriptionId}/providers/Microsoft.Security/locations/{ascLocation}/discoveredSecuritySolutions` — `listByHomeRegion` ([Microsoft.Security/Security/SecuritySolutionsAPI/DiscoveredSecuritySolution.tsp:49](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/SecuritySolutionsAPI/DiscoveredSecuritySolution.tsp#L49)), resolved as provider operation
- **Bicep:** [security/microsoft.security/2015-06-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security/microsoft.security/2015-06-01-preview/types.md)

<a id="version-not-in-owning-project-4"></a>
#### 4. `Microsoft.Security/locations/ExternalSecuritySolutions`

- **Fix type:** [Version not in the TypeSpec project that defines the resource](../fix-guide.md#version-not-in-owning-project) · size —
- **TypeSpec:** [security/resource-manager/Microsoft.Security/Security/SecuritySolutionsAPI](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/SecuritySolutionsAPI) · [Microsoft.Security/Security/SecuritySolutionsAPI/ExternalSecuritySolution.tsp:63](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/SecuritySolutionsAPI/ExternalSecuritySolution.tsp#L63) · **Bicep folder:** [security](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2015-06-01-preview
- **Problem:** `Microsoft.Security/locations/ExternalSecuritySolutions` is defined in TypeSpec project `specification/security/resource-manager/Microsoft.Security/Security/SecuritySolutionsAPI`, which does not have 2015-06-01-preview; these Bicep versions are compared against another project that shares the folder.
- **Fix:** None in TypeSpec: these versions of this resource remain swagger-generated.
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/locations/{ascLocation}/ExternalSecuritySolutions/{externalSecuritySolutionsName}` — `get` ([Microsoft.Security/Security/SecuritySolutionsAPI/ExternalSecuritySolution.tsp:63](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/SecuritySolutionsAPI/ExternalSecuritySolution.tsp#L63)), resolved as **not in resolver output**
  - GET `/subscriptions/{subscriptionId}/providers/Microsoft.Security/locations/{ascLocation}/ExternalSecuritySolutions` — `listByHomeRegion` ([Microsoft.Security/Security/SecuritySolutionsAPI/ExternalSecuritySolution.tsp:68](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/SecuritySolutionsAPI/ExternalSecuritySolution.tsp#L68)), resolved as **not in resolver output**
- **Bicep:** [security/microsoft.security/2015-06-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security/microsoft.security/2015-06-01-preview/types.md)

<a id="version-not-in-owning-project-5"></a>
#### 5. `Microsoft.Security/locations/jitNetworkAccessPolicies`

- **Fix type:** [Version not in the TypeSpec project that defines the resource](../fix-guide.md#version-not-in-owning-project) · size —
- **TypeSpec:** [security/resource-manager/Microsoft.Security/Security/SecuritySolutionsAPI](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/SecuritySolutionsAPI) · [Microsoft.Security/Security/SecuritySolutionsAPI/JitNetworkAccessPolicy.tsp:85](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/SecuritySolutionsAPI/JitNetworkAccessPolicy.tsp#L85) · **Bicep folder:** [security](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2015-06-01-preview
- **Problem:** `Microsoft.Security/locations/jitNetworkAccessPolicies` is defined in TypeSpec project `specification/security/resource-manager/Microsoft.Security/Security/SecuritySolutionsAPI`, which does not have 2015-06-01-preview; these Bicep versions are compared against another project that shares the folder.
- **Fix:** None in TypeSpec: these versions of this resource remain swagger-generated.
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/locations/{ascLocation}/jitNetworkAccessPolicies/{jitNetworkAccessPolicyName}` — `get` ([Microsoft.Security/Security/SecuritySolutionsAPI/JitNetworkAccessPolicy.tsp:85](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/SecuritySolutionsAPI/JitNetworkAccessPolicy.tsp#L85)), resolved as `Microsoft.Security/locations/jitNetworkAccessPolicies`
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/locations/{ascLocation}/jitNetworkAccessPolicies/{jitNetworkAccessPolicyName}` — `createOrUpdate` ([Microsoft.Security/Security/SecuritySolutionsAPI/JitNetworkAccessPolicy.tsp:91](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/SecuritySolutionsAPI/JitNetworkAccessPolicy.tsp#L91)), resolved as `Microsoft.Security/locations/jitNetworkAccessPolicies`
  - DELETE `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/locations/{ascLocation}/jitNetworkAccessPolicies/{jitNetworkAccessPolicyName}` — `delete` ([Microsoft.Security/Security/SecuritySolutionsAPI/JitNetworkAccessPolicy.tsp:100](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/SecuritySolutionsAPI/JitNetworkAccessPolicy.tsp#L100)), resolved as `Microsoft.Security/locations/jitNetworkAccessPolicies`
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/locations/{ascLocation}/jitNetworkAccessPolicies` — `listByResourceGroupAndRegion` ([Microsoft.Security/Security/SecuritySolutionsAPI/JitNetworkAccessPolicy.tsp:105](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/SecuritySolutionsAPI/JitNetworkAccessPolicy.tsp#L105)), resolved as `Microsoft.Security/locations/jitNetworkAccessPolicies`
  - GET `/subscriptions/{subscriptionId}/providers/Microsoft.Security/locations/{ascLocation}/jitNetworkAccessPolicies` — `listByRegion` ([Microsoft.Security/Security/SecuritySolutionsAPI/JitNetworkAccessPolicy.tsp:114](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/SecuritySolutionsAPI/JitNetworkAccessPolicy.tsp#L114)), resolved as provider operation
- **Bicep:** [security/microsoft.security/2015-06-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security/microsoft.security/2015-06-01-preview/types.md)

<a id="version-not-in-owning-project-6"></a>
#### 6. `Microsoft.Security/locations/jitNetworkAccessPolicies`

- **Fix type:** [Version not in the TypeSpec project that defines the resource](../fix-guide.md#version-not-in-owning-project) · size —
- **TypeSpec:** [security/resource-manager/Microsoft.Security/Security/SecuritySolutionsAPI](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/SecuritySolutionsAPI) · [Microsoft.Security/Security/SecuritySolutionsAPI/JitNetworkAccessPolicy.tsp:127](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/SecuritySolutionsAPI/JitNetworkAccessPolicy.tsp#L127) · **Bicep folder:** [security](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2015-06-01-preview
- **Problem:** `Microsoft.Security/locations/jitNetworkAccessPolicies` is defined in TypeSpec project `specification/security/resource-manager/Microsoft.Security/Security/SecuritySolutionsAPI`, which does not have 2015-06-01-preview; these Bicep versions are compared against another project that shares the folder.
- **Fix:** None in TypeSpec: these versions of this resource remain swagger-generated.
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/locations/{ascLocation}/jitNetworkAccessPolicies/{jitNetworkAccessPolicyName}/{jitNetworkAccessPolicyInitiateType}` — `initiate` ([Microsoft.Security/Security/SecuritySolutionsAPI/JitNetworkAccessPolicy.tsp:127](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/SecuritySolutionsAPI/JitNetworkAccessPolicy.tsp#L127)), resolved as `Microsoft.Security/locations/jitNetworkAccessPolicies`
- **Bicep:** [security/microsoft.security/2015-06-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security/microsoft.security/2015-06-01-preview/types.md)

<a id="version-not-in-owning-project-7"></a>
#### 7. `Microsoft.Security/locations/topologies`

- **Fix type:** [Version not in the TypeSpec project that defines the resource](../fix-guide.md#version-not-in-owning-project) · size —
- **TypeSpec:** [security/resource-manager/Microsoft.Security/Security/SecuritySolutionsAPI](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/SecuritySolutionsAPI) · [Microsoft.Security/Security/SecuritySolutionsAPI/TopologyResource.tsp:44](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/SecuritySolutionsAPI/TopologyResource.tsp#L44) · **Bicep folder:** [security](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2015-06-01-preview
- **Problem:** `Microsoft.Security/locations/topologies` is defined in TypeSpec project `specification/security/resource-manager/Microsoft.Security/Security/SecuritySolutionsAPI`, which does not have 2015-06-01-preview; these Bicep versions are compared against another project that shares the folder.
- **Fix:** None in TypeSpec: these versions of this resource remain swagger-generated.
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/locations/{ascLocation}/topologies/{topologyResourceName}` — `get` ([Microsoft.Security/Security/SecuritySolutionsAPI/TopologyResource.tsp:44](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/SecuritySolutionsAPI/TopologyResource.tsp#L44)), resolved as `Microsoft.Security/locations/topologies`
  - GET `/subscriptions/{subscriptionId}/providers/Microsoft.Security/locations/{ascLocation}/topologies` — `listByHomeRegion` ([Microsoft.Security/Security/SecuritySolutionsAPI/TopologyResource.tsp:63](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/SecuritySolutionsAPI/TopologyResource.tsp#L63)), resolved as provider operation
- **Bicep:** [security/microsoft.security/2015-06-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security/microsoft.security/2015-06-01-preview/types.md)
