# developerhub › Microsoft.DevHub/DeveloperHub

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/developerhub/resource-manager/Microsoft.DevHub/DeveloperHub](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/developerhub/resource-manager/Microsoft.DevHub/DeveloperHub)
- **Bicep folders:** `developerhub`
- **TypeSpec issues:** 1 (1 needing work) · **complexity:** 🟢 simple · **via PORO:** 0 fixed, 1 related, 0 rule gap · **Bicep-specific:** 0
- **Other issues (library, emitter, missing resources; no spec change):** 2

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [list* function not a resource action](#list-function) | 1 | 🟢 simple |
| [TypeSpec-only resources removed by a clear filter rule](#generator-filter) | 1 | — |
| [Bicep api-versions not in TypeSpec](#version-not-in-typespec) | 1 | — |

<a id="list-function"></a>
## list* function not a resource action (1)

<a id="list-function-1"></a>
#### 1. `Microsoft.DevHub/locations`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · size 🟢 simple
- **TypeSpec:** [developerhub/resource-manager/Microsoft.DevHub/DeveloperHub](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/developerhub/resource-manager/Microsoft.DevHub/DeveloperHub) · [Microsoft.DevHub/DeveloperHub/routes.tsp:24](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/developerhub/resource-manager/Microsoft.DevHub/DeveloperHub/routes.tsp#L24) · **Bicep folder:** [developerhub](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/developerhub)
- **Verdict:** TypeSpec encoding (API-neutral) — Operation has no ARM operation decorator · cause: Operation has no ARM operation decorator (PORO `no-operation-decorator` (#5842))
  - POST `Microsoft.DevHub/locations/{location}/generatePreviewArtifacts` (`generatePreviewArtifacts`) has no ARM operation decorator.
- **PORO:** ❔ related PORO violation, effect unknown
- **Bicep api-versions:** 2025-03-01-preview
- **Problem:** Bicep function `generatePreviewArtifacts` on `Microsoft.DevHub/locations`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** The POST is declared directly in the namespace, not in an interface, and resolveArmResources only considers operations in interfaces. Move it into `Microsoft.DevHub/locations`'s `@armResourceOperations` interface as `ArmResourceActionSync<>`.
- **provider-or-resource-operation:** **Unknown** — Unknown: `Microsoft.DevHub/locations` is not a Bicep resource in these versions, so even as a resource action on `Microsoft.DevHub/locations` the generator would need the generator-function-owner rule (attach functions by path type) to emit `generatePreviewArtifacts`.
  - [PORO-C59D83583E20FBBA](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/developerhub/resource-manager/Microsoft.DevHub/DeveloperHub/routes.tsp#L24) `provider-operation` on POST `generatePreviewArtifacts`
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/providers/Microsoft.DevHub/locations/{location}/generatePreviewArtifacts` — `generatePreviewArtifacts` ([Microsoft.DevHub/DeveloperHub/routes.tsp:24](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/developerhub/resource-manager/Microsoft.DevHub/DeveloperHub/routes.tsp#L24)), resolved as **not in resolver output**
- **Bicep:** [developerhub/microsoft.devhub/2025-03-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/developerhub/microsoft.devhub/2025-03-01-preview/types.md)

<a id="generator-filter"></a>
## TypeSpec-only resources removed by a clear filter rule (1)

<a id="generator-filter-2"></a>
#### 2. `Microsoft.DevHub/locations/githuboauth`

- **Fix type:** [TypeSpec-only resources removed by a clear filter rule](../fix-guide.md#generator-filter) · size —
- **TypeSpec:** [developerhub/resource-manager/Microsoft.DevHub/DeveloperHub](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/developerhub/resource-manager/Microsoft.DevHub/DeveloperHub) · [Microsoft.DevHub/DeveloperHub/GitHubOAuthResponse.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/developerhub/resource-manager/Microsoft.DevHub/DeveloperHub/GitHubOAuthResponse.tsp#L13) · **Bicep folder:** [developerhub](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/developerhub)
- **Verdict:** Bicep emitter mapping (metadata sufficient) — Bicep emitter mapping or filter rule; the metadata is sufficient.
- **Bicep api-versions:** 2025-03-01-preview
- **Problem:** typespec-only resource (Proxy; ops: read,list,action)
- **Fix:** Filter: Bicep emits a GET-only type only when the GET response schema is an ARM resource (x-ms-azure-resource). Operation-status / utility GETs modeled as resources should be excluded (or remodeled as non-resource operations).
- **Sources:** [Microsoft.DevHub/DeveloperHub/GitHubOAuthResponse.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/developerhub/resource-manager/Microsoft.DevHub/DeveloperHub/GitHubOAuthResponse.tsp#L13)

<a id="version-not-in-typespec"></a>
## Bicep api-versions not in TypeSpec (1)

<a id="version-not-in-typespec-3"></a>
#### 3. Bicep api-versions not in TypeSpec

- **Fix type:** [Bicep api-versions not in TypeSpec](../fix-guide.md#version-not-in-typespec) · size —
- **TypeSpec:** [developerhub/resource-manager/Microsoft.DevHub/DeveloperHub](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/developerhub/resource-manager/Microsoft.DevHub/DeveloperHub) · **Bicep folder:** [developerhub](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/developerhub)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2022-04-01-preview, 2022-10-11-preview, 2023-08-01, 2024-05-01-preview, 2024-08-01-preview
- **Problem:** 5/6 bicep api-versions have no TypeSpec version: 2022-04-01-preview, 2022-10-11-preview, 2023-08-01, 2024-05-01-preview, 2024-08-01-preview
- **Fix:** None in TypeSpec: these versions remain swagger-generated (hybrid generation).
