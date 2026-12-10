# eventhub › Microsoft.EventHub/Eventhub

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/eventhub/resource-manager/Microsoft.EventHub/Eventhub](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/eventhub/resource-manager/Microsoft.EventHub/Eventhub)
- **Bicep folders:** `eventhub`
- **TypeSpec issues:** 1 (1 needing work) · **complexity:** 🟢 simple · **via PORO:** 0 fixed, 0 related, 0 rule gap · **Bicep-specific:** 1
- **Other issues (library, emitter, missing resources; no spec change):** 1

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [list* function not a resource action](#list-function) | 1 | 🟢 simple |
| [Bicep api-versions not in TypeSpec](#version-not-in-typespec) | 1 | — |

<a id="list-function"></a>
## list* function not a resource action (1)

<a id="list-function-1"></a>
#### 1. `Microsoft.EventHub/namespaces/networkSecurityPerimeterConfigurations`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · size 🟢 simple
- **TypeSpec:** [eventhub/resource-manager/Microsoft.EventHub/Eventhub](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/eventhub/resource-manager/Microsoft.EventHub/Eventhub) · [Microsoft.EventHub/Eventhub/NetworkSecurityPerimeterConfiguration.tsp:61](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/eventhub/resource-manager/Microsoft.EventHub/Eventhub/NetworkSecurityPerimeterConfiguration.tsp#L61) · **Bicep folder:** [eventhub](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/eventhub)
- **Verdict:** TypeSpec encoding (API-neutral) — ARM operation decorator does not match the HTTP verb · cause: ARM operation decorator does not match the HTTP verb (operation-verb-agreement (#5843))
  - POST `Microsoft.EventHub/namespaces/{namespaceName}/networkSecurityPerimeterConfigurations/{resourceAssociationName}/reconcile` is decorated `@armResourceCreateOrUpdate`, which does not match the POST verb.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2025-05-01-preview, 2026-01-01, 2026-07-01-preview
- **Problem:** Bicep function `reconcile` on `Microsoft.EventHub/namespaces/networkSecurityPerimeterConfigurations`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Declare the POST on `Microsoft.EventHub/namespaces/networkSecurityPerimeterConfigurations`'s `@armResourceOperations` interface with `ArmResourceActionSync<>` (or `@armResourceAction`) so it becomes a resource action.
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventHub/namespaces/{namespaceName}/networkSecurityPerimeterConfigurations/{resourceAssociationName}/reconcile` — `createOrUpdate` ([Microsoft.EventHub/Eventhub/NetworkSecurityPerimeterConfiguration.tsp:61](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/eventhub/resource-manager/Microsoft.EventHub/Eventhub/NetworkSecurityPerimeterConfiguration.tsp#L61)), resolved as **not in resolver output**
- **Bicep:** [eventhub/microsoft.eventhub/2025-05-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/eventhub/microsoft.eventhub/2025-05-01-preview/types.md) · [eventhub/microsoft.eventhub/2026-01-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/eventhub/microsoft.eventhub/2026-01-01/types.md) · [eventhub/microsoft.eventhub/2026-07-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/eventhub/microsoft.eventhub/2026-07-01-preview/types.md)

<a id="version-not-in-typespec"></a>
## Bicep api-versions not in TypeSpec (1)

<a id="version-not-in-typespec-2"></a>
#### 2. Bicep api-versions not in TypeSpec

- **Fix type:** [Bicep api-versions not in TypeSpec](../fix-guide.md#version-not-in-typespec) · size —
- **TypeSpec:** [eventhub/resource-manager/Microsoft.EventHub/Eventhub](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/eventhub/resource-manager/Microsoft.EventHub/Eventhub) · **Bicep folder:** [eventhub](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/eventhub)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2014-09-01, 2015-08-01, 2017-04-01, 2018-01-01-preview, 2021-01-01-preview, 2021-06-01-preview, 2021-11-01, 2022-01-01-preview, 2022-10-01-preview, 2023-01-01-preview, 2024-01-01, 2024-05-01-preview
- **Problem:** 12/15 bicep api-versions have no TypeSpec version: 2014-09-01, 2015-08-01, 2017-04-01, 2018-01-01-preview, 2021-01-01-preview, 2021-06-01-preview, 2021-11-01, 2022-01-01-preview, 2022-10-01-preview, 2023-01-01-preview, 2024-01-01, 2024-05-01-preview
- **Fix:** None in TypeSpec: these versions remain swagger-generated (hybrid generation).
