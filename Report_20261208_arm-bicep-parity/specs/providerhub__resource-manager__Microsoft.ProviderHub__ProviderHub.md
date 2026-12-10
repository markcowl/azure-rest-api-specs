# providerhub › Microsoft.ProviderHub/ProviderHub

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/providerhub/resource-manager/Microsoft.ProviderHub/ProviderHub](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/providerhub/resource-manager/Microsoft.ProviderHub/ProviderHub)
- **Bicep folders:** `providerhub_0`, `providerhub_1`
- **TypeSpec issues:** 1 (1 needing work) · **complexity:** 🟡 moderate · **via PORO:** 0 fixed, 0 related, 0 rule gap · **Bicep-specific:** 1
- **Other issues (library, emitter, missing resources; no spec change):** 1

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Action attached to an ancestor resource (path has an unmodeled resource)](#generator-function-owner) | 1 | 🟡 moderate |
| [Bicep api-versions not in TypeSpec](#version-not-in-typespec) | 1 | — |

<a id="generator-function-owner"></a>
## Action attached to an ancestor resource (path has an unmodeled resource) (1)

<a id="generator-function-owner-1"></a>
#### 1. `Microsoft.ProviderHub/providerRegistrations/resourceActions`

- **Fix type:** [Action attached to an ancestor resource (path has an unmodeled resource)](../fix-guide.md#generator-function-owner) · size 🟡 moderate
- **TypeSpec:** [providerhub/resource-manager/Microsoft.ProviderHub/ProviderHub](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/providerhub/resource-manager/Microsoft.ProviderHub/ProviderHub) · [Microsoft.ProviderHub/ProviderHub/ProviderRegistration.tsp:101](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/providerhub/resource-manager/Microsoft.ProviderHub/ProviderHub/ProviderRegistration.tsp#L101) · **Bicep folder:** [providerhub_0](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/providerhub_0)
- **Verdict:** TypeSpec encoding (API-neutral) — The action is attached to an ancestor resource; Bicep attaches it to the type parsed from the action path, which TypeSpec does not model as a resource. · cause: Action path has resource segments between the decorated resource and the action (proposed: action-path-matches-resource)
  - POST `Microsoft.ProviderHub/providerRegistrations/{providerNamespace}/resourceActions/{resourceActionName}/deleteResources` is an action on `ProviderRegistration` (`Microsoft.ProviderHub/providerRegistrations/{providerNamespace}`), but the action path has extra segments `/resourceActions/{resourceActionName}` that are not modeled as a resource.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2024-09-01, 2025-10-01, 2026-09-01-preview, 2026-10-01
- **Problem:** Bicep function `deleteResources` on `Microsoft.ProviderHub/providerRegistrations/resourceActions`: the POST exists in TypeSpec but is an action on `Microsoft.ProviderHub/providerRegistrations`.
- **Fix:** Generator mapping: attach Bicep functions to the type parsed from the action's path (`Microsoft.ProviderHub/providerRegistrations/resourceActions`, not a Bicep resource), not to the resource whose interface declares the action (`Microsoft.ProviderHub/providerRegistrations`).
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/providers/Microsoft.ProviderHub/providerRegistrations/{providerNamespace}/resourceActions/{resourceActionName}/deleteResources` — `deleteResources` ([Microsoft.ProviderHub/ProviderHub/ProviderRegistration.tsp:101](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/providerhub/resource-manager/Microsoft.ProviderHub/ProviderHub/ProviderRegistration.tsp#L101)), resolved as `Microsoft.ProviderHub/providerRegistrations`
- **Bicep:** [providerhub_0/microsoft.providerhub/2024-09-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/providerhub_0/microsoft.providerhub/2024-09-01/types.md) · [providerhub_0/microsoft.providerhub/2025-10-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/providerhub_0/microsoft.providerhub/2025-10-01/types.md) · [providerhub_0/microsoft.providerhub/2026-09-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/providerhub_0/microsoft.providerhub/2026-09-01-preview/types.md) · [providerhub_0/microsoft.providerhub/2026-10-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/providerhub_0/microsoft.providerhub/2026-10-01/types.md)

<a id="version-not-in-typespec"></a>
## Bicep api-versions not in TypeSpec (1)

<a id="version-not-in-typespec-2"></a>
#### 2. Bicep api-versions not in TypeSpec

- **Fix type:** [Bicep api-versions not in TypeSpec](../fix-guide.md#version-not-in-typespec) · size —
- **TypeSpec:** [providerhub/resource-manager/Microsoft.ProviderHub/ProviderHub](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/providerhub/resource-manager/Microsoft.ProviderHub/ProviderHub) · **Bicep folder:** [providerhub_0](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/providerhub_0)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2020-11-20, 2026-02-01-preview
- **Problem:** 2/6 bicep api-versions have no TypeSpec version: 2020-11-20, 2026-02-01-preview
- **Fix:** None in TypeSpec: these versions remain swagger-generated (hybrid generation).
