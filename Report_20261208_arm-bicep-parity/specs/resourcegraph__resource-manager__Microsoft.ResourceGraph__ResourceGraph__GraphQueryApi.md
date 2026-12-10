# resourcegraph › Microsoft.ResourceGraph/ResourceGraph/GraphQueryApi

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/resourcegraph/resource-manager/Microsoft.ResourceGraph/ResourceGraph/GraphQueryApi](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resourcegraph/resource-manager/Microsoft.ResourceGraph/ResourceGraph/GraphQueryApi)
- **Bicep folders:** `resourcegraph`
- **TypeSpec issues:** 3 (3 needing work) · **complexity:** 🟢 simple · **via PORO:** 0 fixed, 0 related, 0 rule gap · **Bicep-specific:** 3

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [list* function not a resource action](#list-function) | 3 | 🟢 simple |

<a id="list-function"></a>
## list* function not a resource action (3)

<a id="list-function-1"></a>
#### 1. `Microsoft.ResourceGraph`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · size 🟢 simple
- **Verdict:** API not in TypeSpec — No TypeSpec operation for the list* function.
  - No TypeSpec operation found for `Microsoft.ResourceGraph`.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2020-09-01-preview
- **Problem:** Bicep function `resourceChangeDetails` on `Microsoft.ResourceGraph`: TypeSpec has no POST `resourceChangeDetails` under that resource path.
- **Fix:** `resourceChangeDetails` is declared in TypeSpec (see sources) but resolveArmResources does not report it as a provider action: it is declared directly in the namespace, outside any interface, or with a path that does not match. Move it into an interface as `ArmProviderActionSync<>` (keep `@action("resourceChangeDetails")` if the operation name differs).
- **Sources:** [Microsoft.ResourceGraph/ResourceGraph/ResourceChanges/routes.tsp:31](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resourcegraph/resource-manager/Microsoft.ResourceGraph/ResourceGraph/ResourceChanges/routes.tsp#L31)
- **Bicep:** [resourcegraph/microsoft.resourcegraph/2020-09-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/resourcegraph/microsoft.resourcegraph/2020-09-01-preview/types.md)

<a id="list-function-2"></a>
#### 2. `Microsoft.ResourceGraph`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · size 🟢 simple
- **Verdict:** API not in TypeSpec — No TypeSpec operation for the list* function.
  - No TypeSpec operation found for `Microsoft.ResourceGraph`.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2020-09-01-preview
- **Problem:** Bicep function `resourceChanges` on `Microsoft.ResourceGraph`: TypeSpec has no POST `resourceChanges` under that resource path.
- **Fix:** `resourceChanges` is declared in TypeSpec (see sources) but resolveArmResources does not report it as a provider action: it is declared directly in the namespace, outside any interface, or with a path that does not match. Move it into an interface as `ArmProviderActionSync<>` (keep `@action("resourceChanges")` if the operation name differs).
- **Sources:** [Microsoft.ResourceGraph/ResourceGraph/ResourceChanges/routes.tsp:21](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resourcegraph/resource-manager/Microsoft.ResourceGraph/ResourceGraph/ResourceChanges/routes.tsp#L21)
- **Bicep:** [resourcegraph/microsoft.resourcegraph/2020-09-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/resourcegraph/microsoft.resourcegraph/2020-09-01-preview/types.md)

<a id="list-function-3"></a>
#### 3. `Microsoft.ResourceGraph`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · size 🟢 simple
- **Verdict:** API not in TypeSpec — No TypeSpec operation for the list* function.
  - No TypeSpec operation found for `Microsoft.ResourceGraph`.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2021-06-01-preview
- **Problem:** Bicep function `resourcesHistory` on `Microsoft.ResourceGraph`: TypeSpec has no POST `resourcesHistory` under that resource path.
- **Fix:** `resourcesHistory` is declared in TypeSpec (see sources) but resolveArmResources does not report it as a provider action: it is declared directly in the namespace, outside any interface, or with a path that does not match. Move it into an interface as `ArmProviderActionSync<>` (keep `@action("resourcesHistory")` if the operation name differs).
- **Sources:** [Microsoft.ResourceGraph/ResourceGraph/ResourceHistory/routes.tsp:20](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resourcegraph/resource-manager/Microsoft.ResourceGraph/ResourceGraph/ResourceHistory/routes.tsp#L20)
- **Bicep:** [resourcegraph/microsoft.resourcegraph/2021-06-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/resourcegraph/microsoft.resourcegraph/2021-06-01-preview/types.md)
