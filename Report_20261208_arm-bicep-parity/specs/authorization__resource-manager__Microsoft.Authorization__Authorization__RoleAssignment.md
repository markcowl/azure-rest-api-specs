# authorization › Microsoft.Authorization/Authorization/RoleAssignment

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleAssignment](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleAssignment)
- **Bicep folders:** `authorization`
- **TypeSpec issues:** 0 (0 needing work) · **complexity:** — · **via PORO:** 0 fixed, 0 related, 0 rule gap · **Bicep-specific:** 0
- **Other issues (library, emitter, missing resources; no spec change):** 2

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [TypeSpec-only resources removed by a clear filter rule](#generator-filter) | 1 | — |
| [Version not in the TypeSpec project that defines the resource](#version-not-in-owning-project) | 1 | — |

<a id="generator-filter"></a>
## TypeSpec-only resources removed by a clear filter rule (1)

<a id="generator-filter-1"></a>
#### 1. `/`

- **Fix type:** [TypeSpec-only resources removed by a clear filter rule](../fix-guide.md#generator-filter) · size —
- **TypeSpec:** [authorization/resource-manager/Microsoft.Authorization/Authorization/RoleAssignment](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleAssignment) · [Microsoft.Authorization/Authorization/RoleAssignment/RoleAssignment.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleAssignment/RoleAssignment.tsp#L13) · **Bicep folder:** [authorization](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/authorization)
- **Verdict:** Bicep emitter mapping (metadata sufficient) — Bicep emitter mapping or filter rule; the metadata is sufficient.
- **Bicep api-versions:** 2022-04-01
- **Problem:** typespec-only resource (Proxy; ops: read,createOrUpdate,delete)
- **Fix:** Filter: Bicep expands parameterized type segments to literal values and skips by-id paths with no literal type; expand enum values or exclude.
- **Sources:** [Microsoft.Authorization/Authorization/RoleAssignment/RoleAssignment.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleAssignment/RoleAssignment.tsp#L13)

<a id="version-not-in-owning-project"></a>
## Version not in the TypeSpec project that defines the resource (1)

<a id="version-not-in-owning-project-2"></a>
#### 2. `Microsoft.Authorization/roleAssignments`

- **Fix type:** [Version not in the TypeSpec project that defines the resource](../fix-guide.md#version-not-in-owning-project) · size —
- **TypeSpec:** [authorization/resource-manager/Microsoft.Authorization/Authorization/RoleAssignment](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleAssignment) · [Microsoft.Authorization/Authorization/RoleAssignment/RoleAssignment.tsp:156](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleAssignment/RoleAssignment.tsp#L156) · **Bicep folder:** [authorization](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/authorization)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2015-07-01
- **Problem:** `Microsoft.Authorization/roleAssignments` is defined in TypeSpec project `specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleAssignment`, which does not have 2015-07-01; these Bicep versions are compared against another project that shares the folder.
- **Fix:** None in TypeSpec: these versions of this resource remain swagger-generated.
- **TypeSpec operations on this type's paths:**
  - GET `/{scope}/providers/Microsoft.Authorization/roleAssignments/{roleAssignmentName}` — `get` ([Microsoft.Authorization/Authorization/RoleAssignment/RoleAssignment.tsp:156](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleAssignment/RoleAssignment.tsp#L156)), resolved as `Microsoft.Authorization/roleAssignments`
  - PUT `/{scope}/providers/Microsoft.Authorization/roleAssignments/{roleAssignmentName}` — `create` ([Microsoft.Authorization/Authorization/RoleAssignment/RoleAssignment.tsp:161](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleAssignment/RoleAssignment.tsp#L161)), resolved as `Microsoft.Authorization/roleAssignments`
  - DELETE `/{scope}/providers/Microsoft.Authorization/roleAssignments/{roleAssignmentName}` — `delete` ([Microsoft.Authorization/Authorization/RoleAssignment/RoleAssignment.tsp:170](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleAssignment/RoleAssignment.tsp#L170)), resolved as `Microsoft.Authorization/roleAssignments`
  - GET `/{scope}/providers/Microsoft.Authorization/roleAssignments` — `listForScope` ([Microsoft.Authorization/Authorization/RoleAssignment/RoleAssignment.tsp:178](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleAssignment/RoleAssignment.tsp#L178)), resolved as `Microsoft.Authorization/roleAssignments`
  - GET `/subscriptions/{subscriptionId}/providers/Microsoft.Authorization/roleAssignments` — `listForSubscription` ([Microsoft.Authorization/Authorization/RoleAssignment/RoleAssignment.tsp:206](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleAssignment/RoleAssignment.tsp#L206)), resolved as provider operation
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Authorization/roleAssignments` — `listForResourceGroup` ([Microsoft.Authorization/Authorization/RoleAssignment/RoleAssignment.tsp:227](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleAssignment/RoleAssignment.tsp#L227)), resolved as provider operation
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}/providers/Microsoft.Authorization/roleAssignments` — `listForResource` ([Microsoft.Authorization/Authorization/RoleAssignment/RoleAssignment.tsp:249](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleAssignment/RoleAssignment.tsp#L249)), resolved as provider operation
- **Bicep:** [authorization/microsoft.authorization/2015-07-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/authorization/microsoft.authorization/2015-07-01/types.md)
