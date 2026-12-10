# authorization › Microsoft.Authorization/Authorization/RoleDefinitions

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleDefinitions](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleDefinitions)
- **Bicep folders:** `authorization`
- **TypeSpec issues:** 0 (0 needing work) · **complexity:** — · **via PORO:** 0 fixed, 0 related, 0 rule gap · **Bicep-specific:** 0
- **Other issues (library, emitter, missing resources; no spec change):** 1

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Version not in the TypeSpec project that defines the resource](#version-not-in-owning-project) | 1 | — |

<a id="version-not-in-owning-project"></a>
## Version not in the TypeSpec project that defines the resource (1)

<a id="version-not-in-owning-project-1"></a>
#### 1. `Microsoft.Authorization/roleDefinitions`

- **Fix type:** [Version not in the TypeSpec project that defines the resource](../fix-guide.md#version-not-in-owning-project) · size —
- **TypeSpec:** [authorization/resource-manager/Microsoft.Authorization/Authorization/RoleDefinitions](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleDefinitions) · [Microsoft.Authorization/Authorization/RoleDefinitions/RoleDefinition.tsp:32](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleDefinitions/RoleDefinition.tsp#L32) · **Bicep folder:** [authorization](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/authorization)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2015-07-01, 2022-04-01
- **Problem:** `Microsoft.Authorization/roleDefinitions` is defined in TypeSpec project `specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleDefinitions`, which does not have 2015-07-01, 2022-04-01; these Bicep versions are compared against another project that shares the folder.
- **Fix:** None in TypeSpec: these versions of this resource remain swagger-generated.
- **TypeSpec operations on this type's paths:**
  - GET `/{scope}/providers/Microsoft.Authorization/roleDefinitions/{roleDefinitionId}` — `get` ([Microsoft.Authorization/Authorization/RoleDefinitions/RoleDefinition.tsp:32](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleDefinitions/RoleDefinition.tsp#L32)), resolved as `Microsoft.Authorization/roleDefinitions`
  - PUT `/{scope}/providers/Microsoft.Authorization/roleDefinitions/{roleDefinitionId}` — `createOrUpdate` ([Microsoft.Authorization/Authorization/RoleDefinitions/RoleDefinition.tsp:38](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleDefinitions/RoleDefinition.tsp#L38)), resolved as `Microsoft.Authorization/roleDefinitions`
  - DELETE `/{scope}/providers/Microsoft.Authorization/roleDefinitions/{roleDefinitionId}` — `delete` ([Microsoft.Authorization/Authorization/RoleDefinitions/RoleDefinition.tsp:48](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleDefinitions/RoleDefinition.tsp#L48)), resolved as `Microsoft.Authorization/roleDefinitions`
  - GET `/{scope}/providers/Microsoft.Authorization/roleDefinitions` — `list` ([Microsoft.Authorization/Authorization/RoleDefinitions/RoleDefinition.tsp:57](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleDefinitions/RoleDefinition.tsp#L57)), resolved as `Microsoft.Authorization/roleDefinitions`
- **Bicep:** [authorization/microsoft.authorization/2015-07-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/authorization/microsoft.authorization/2015-07-01/types.md) · [authorization/microsoft.authorization/2022-04-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/authorization/microsoft.authorization/2022-04-01/types.md)
