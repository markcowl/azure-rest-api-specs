# developerhub › Microsoft.DevHub/DeveloperHub

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/developerhub/resource-manager/Microsoft.DevHub/DeveloperHub](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/developerhub/resource-manager/Microsoft.DevHub/DeveloperHub)
- **Bicep folders:** `developerhub`
- **Issues:** 1 · **estimated effort:** 1 h

| Fix type | Issues | Effort |
| --- | --- | --- |
| [list* function not a resource action](#list-function) | 1 | 1 h |

<a id="list-function"></a>
## list* function not a resource action (1)

<a id="list-function-1"></a>
#### 1. `Microsoft.DevHub/locations`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · effort ≈ 1 h
- **Bicep api-versions:** 2025-03-01-preview
- **Problem:** Bicep function `generatePreviewArtifacts` on `Microsoft.DevHub/locations`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** The POST is declared directly in the namespace, not in an interface, and resolveArmResources only considers operations in interfaces. Move it into `Microsoft.DevHub/locations`'s `@armResourceOperations` interface as `ArmResourceActionSync<>`.
- **provider-or-resource-operation:** **Unknown** — Unknown: `Microsoft.DevHub/locations` is not a Bicep resource in these versions, so even as a resource action on `Microsoft.DevHub/locations` the generator would need the generator-function-owner rule (attach functions by path type) to emit `generatePreviewArtifacts`.
  - [PORO-C59D83583E20FBBA](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/developerhub/resource-manager/Microsoft.DevHub/DeveloperHub/routes.tsp#L24) `provider-operation` on POST `generatePreviewArtifacts`
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/providers/Microsoft.DevHub/locations/{location}/generatePreviewArtifacts` — `generatePreviewArtifacts` ([Microsoft.DevHub/DeveloperHub/routes.tsp:24](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/developerhub/resource-manager/Microsoft.DevHub/DeveloperHub/routes.tsp#L24)), resolved as **not in resolver output**
- **Bicep:** [developerhub/microsoft.devhub/2025-03-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/developerhub/microsoft.devhub/2025-03-01-preview/types.md)
