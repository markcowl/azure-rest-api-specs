# advisor › Microsoft.Advisor/Advisor

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/advisor/resource-manager/Microsoft.Advisor/Advisor](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/advisor/resource-manager/Microsoft.Advisor/Advisor)
- **Bicep folders:** `advisor`
- **TypeSpec issues:** 2 (2 needing work) · **complexity:** 🟢 simple · **via PORO:** 1 fixed, 0 related, 0 rule gap · **Bicep-specific:** 1
- **Other issues (library, emitter, missing resources; no spec change):** 1

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Register an unregistered resource](#register-resource) | 1 | 🟢 simple |
| [list* function not a resource action](#list-function) | 1 | 🟢 simple |
| [Bicep api-versions not in TypeSpec](#version-not-in-typespec) | 1 | — |

<a id="register-resource"></a>
## Register an unregistered resource (1)

<a id="register-resource-1"></a>
#### 1. `Microsoft.Advisor/configurations`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · size 🟢 simple
- **TypeSpec:** [advisor/resource-manager/Microsoft.Advisor/Advisor](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/advisor/resource-manager/Microsoft.Advisor/Advisor) · [Microsoft.Advisor/Advisor/routes.tsp:26](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/advisor/resource-manager/Microsoft.Advisor/Advisor/routes.tsp#L26) · **Bicep folder:** [advisor](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/advisor)
- **Verdict:** TypeSpec encoding (API-neutral) — API-neutral resource registration / model association (see the fix). · cause: Resource registration (see the fix type) (PORO `unregistered-resource` (#5842))
- **PORO:** ✅ fixed by resolving a PORO violation
- **Bicep api-versions:** 2025-05-01-preview, 2026-02-01-preview, 2026-03-01-preview, 2026-08-01-preview, 2026-10-01
- **Problem:** TypeSpec declares PUT `createInSubscription`, PUT `createInResourceGroup` for `Microsoft.Advisor/configurations`, but as provider operations; resolveArmResources returns no resource of this type.
- **Fix:** Register the response model as an ARM resource and declare these operations with ARM resource operation templates on its interface; set the segment to `configurations` (the default from the model name would be `configData`) (see registration details).
- **Registration details:**
  - Resource model: `Microsoft.Advisor.ConfigData` ([Microsoft.Advisor/Advisor/models.tsp:450](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/advisor/resource-manager/Microsoft.Advisor/Advisor/models.tsp#L450))
  - Base: ProxyResource; subscription scoped (`@subscriptionResource`)
  - Type segment: Bicep needs `configurations`; the default from the model name is `configData` → set `SegmentName = "configurations"`
  - Key: set `KeyName = "configurationName"` to keep the path parameter (default would be `configDataName`)
  - Bicep scopes: readable None; writable Subscription|ResourceGroup
- **provider-or-resource-operation:** **Yes** — Yes, if resolved by registering the resource; set the segment to `configurations` (the default from the model name would be `configData`).
  - [PORO-6541D71D331958F2](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/advisor/resource-manager/Microsoft.Advisor/Advisor/routes.tsp#L82) `unregistered-resource` on PUT `createInResourceGroup`
  - [PORO-CF5002511E6514C9](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/advisor/resource-manager/Microsoft.Advisor/Advisor/routes.tsp#L64) `unregistered-resource` on GET `listByResourceGroup`
  - [PORO-F8C092E2C4C645E6](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/advisor/resource-manager/Microsoft.Advisor/Advisor/routes.tsp#L39) `unregistered-resource` on PUT `createInSubscription`
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/providers/Microsoft.Advisor/configurations` — `listBySubscription` ([Microsoft.Advisor/Advisor/routes.tsp:26](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/advisor/resource-manager/Microsoft.Advisor/Advisor/routes.tsp#L26)), resolved as provider operation
  - PUT `/subscriptions/{subscriptionId}/providers/Microsoft.Advisor/configurations/{configurationName}` — `createInSubscription` ([Microsoft.Advisor/Advisor/routes.tsp:39](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/advisor/resource-manager/Microsoft.Advisor/Advisor/routes.tsp#L39)), resolved as provider operation
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Advisor/configurations` — `listByResourceGroup` ([Microsoft.Advisor/Advisor/routes.tsp:64](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/advisor/resource-manager/Microsoft.Advisor/Advisor/routes.tsp#L64)), resolved as provider operation
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Advisor/configurations/{configurationName}` — `createInResourceGroup` ([Microsoft.Advisor/Advisor/routes.tsp:82](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/advisor/resource-manager/Microsoft.Advisor/Advisor/routes.tsp#L82)), resolved as provider operation
- **Bicep:** [advisor/microsoft.advisor/2025-05-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/advisor/microsoft.advisor/2025-05-01-preview/types.md) · [advisor/microsoft.advisor/2026-02-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/advisor/microsoft.advisor/2026-02-01-preview/types.md) · [advisor/microsoft.advisor/2026-03-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/advisor/microsoft.advisor/2026-03-01-preview/types.md) · [advisor/microsoft.advisor/2026-08-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/advisor/microsoft.advisor/2026-08-01-preview/types.md) · [advisor/microsoft.advisor/2026-10-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/advisor/microsoft.advisor/2026-10-01/types.md)

<a id="list-function"></a>
## list* function not a resource action (1)

<a id="list-function-2"></a>
#### 2. `Microsoft.Advisor`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · size 🟢 simple
- **TypeSpec:** [advisor/resource-manager/Microsoft.Advisor/Advisor](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/advisor/resource-manager/Microsoft.Advisor/Advisor) · [Microsoft.Advisor/Advisor/routes.tsp:185](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/advisor/resource-manager/Microsoft.Advisor/Advisor/routes.tsp#L185) · **Bicep folder:** [advisor](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/advisor)
- **Verdict:** TypeSpec encoding (API-neutral) — ARM operation declared at namespace scope, outside any interface · cause: ARM operation declared at namespace scope, outside any interface (`use-interface` (exists; suppressed in these specs))
  - POST `Microsoft.Advisor/predict` is declared at namespace scope (no interface; `use-interface` suppressed), and resolveArmResources drops it. Interface-declared provider actions in the same spec are returned.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2025-05-01-preview, 2026-02-01-preview, 2026-03-01-preview, 2026-08-01-preview, 2026-10-01
- **Problem:** Bicep function `predict` on `Microsoft.Advisor`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** The POST is declared directly in the namespace, not in an interface, and resolveArmResources only considers operations in interfaces. Move it into an interface (e.g. the provider's operations interface) as `ArmProviderActionSync<>`.
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/providers/Microsoft.Advisor/predict` — `predict` ([Microsoft.Advisor/Advisor/routes.tsp:185](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/advisor/resource-manager/Microsoft.Advisor/Advisor/routes.tsp#L185)), resolved as **not in resolver output**
- **Bicep:** [advisor/microsoft.advisor/2025-05-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/advisor/microsoft.advisor/2025-05-01-preview/types.md) · [advisor/microsoft.advisor/2026-02-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/advisor/microsoft.advisor/2026-02-01-preview/types.md) · [advisor/microsoft.advisor/2026-03-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/advisor/microsoft.advisor/2026-03-01-preview/types.md) · [advisor/microsoft.advisor/2026-08-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/advisor/microsoft.advisor/2026-08-01-preview/types.md) · [advisor/microsoft.advisor/2026-10-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/advisor/microsoft.advisor/2026-10-01/types.md)

<a id="version-not-in-typespec"></a>
## Bicep api-versions not in TypeSpec (1)

<a id="version-not-in-typespec-3"></a>
#### 3. Bicep api-versions not in TypeSpec

- **Fix type:** [Bicep api-versions not in TypeSpec](../fix-guide.md#version-not-in-typespec) · size —
- **TypeSpec:** [advisor/resource-manager/Microsoft.Advisor/Advisor](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/advisor/resource-manager/Microsoft.Advisor/Advisor) · **Bicep folder:** [advisor](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/advisor)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2016-07-12-preview, 2017-03-31, 2017-04-19, 2020-01-01, 2022-02-01-preview, 2022-09-01, 2022-10-01, 2023-01-01, 2023-09-01-preview, 2024-11-18-preview, 2025-01-01
- **Problem:** 11/16 bicep api-versions have no TypeSpec version: 2016-07-12-preview, 2017-03-31, 2017-04-19, 2020-01-01, 2022-02-01-preview, 2022-09-01, 2022-10-01, 2023-01-01, 2023-09-01-preview, 2024-11-18-preview, 2025-01-01
- **Fix:** None in TypeSpec: these versions remain swagger-generated (hybrid generation).
