# cdn › Microsoft.Cdn/Cdn

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/cdn/resource-manager/Microsoft.Cdn/Cdn](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/cdn/resource-manager/Microsoft.Cdn/Cdn)
- **Bicep folders:** `cdn_0`
- **TypeSpec issues:** 1 (1 needing work) · **complexity:** 🟢 simple · **via PORO:** 1 fixed, 0 related, 0 rule gap · **Bicep-specific:** 0
- **Other issues (library, emitter, missing resources; no spec change):** 1

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [list* function not a resource action](#list-function) | 1 | 🟢 simple |
| [Bicep api-versions not in TypeSpec](#version-not-in-typespec) | 1 | — |

<a id="list-function"></a>
## list* function not a resource action (1)

<a id="list-function-1"></a>
#### 1. `Microsoft.Cdn`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · size 🟢 simple
- **TypeSpec:** [cdn/resource-manager/Microsoft.Cdn/Cdn](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/cdn/resource-manager/Microsoft.Cdn/Cdn) · [Microsoft.Cdn/Cdn/routes.tsp:25](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/cdn/resource-manager/Microsoft.Cdn/Cdn/routes.tsp#L25) · **Bicep folder:** [cdn_0](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/cdn_0)
- **Verdict:** TypeSpec encoding (API-neutral) — Operation has no ARM operation decorator · cause: Operation has no ARM operation decorator (PORO `no-operation-decorator` (#5842))
  - POST `Microsoft.Cdn/checkEndpointNameAvailability` (`checkEndpointNameAvailability`) has no ARM operation decorator.
- **PORO:** ✅ fixed by resolving a PORO violation
- **Bicep api-versions:** 2025-06-01, 2025-09-01-preview, 2025-12-01, 2026-07-01, 2026-10-01
- **Problem:** Bicep function `checkEndpointNameAvailability` on `Microsoft.Cdn`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** The POST is declared directly in the namespace, not in an interface, and resolveArmResources only considers operations in interfaces. Move it into an interface (e.g. the provider's operations interface) as `ArmProviderActionSync<>`.
- **provider-or-resource-operation:** **Yes** — Yes: resolving it by declaring `checkEndpointNameAvailability` as a provider action (`ArmProviderActionSync<>` / `@armProviderAction`) yields provider function `checkEndpointNameAvailability`.
  - [PORO-62FB5666D45772E9](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/cdn/resource-manager/Microsoft.Cdn/Cdn/routes.tsp#L25) `needs-review` on POST `checkEndpointNameAvailability`
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/checkEndpointNameAvailability` — `checkEndpointNameAvailability` ([Microsoft.Cdn/Cdn/routes.tsp:25](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/cdn/resource-manager/Microsoft.Cdn/Cdn/routes.tsp#L25)), resolved as **not in resolver output**
- **Bicep:** [cdn_0/microsoft.cdn/2025-06-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/cdn_0/microsoft.cdn/2025-06-01/types.md) · [cdn_0/microsoft.cdn/2025-09-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/cdn_0/microsoft.cdn/2025-09-01-preview/types.md) · [cdn_0/microsoft.cdn/2025-12-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/cdn_0/microsoft.cdn/2025-12-01/types.md) · [cdn_0/microsoft.cdn/2026-07-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/cdn_0/microsoft.cdn/2026-07-01/types.md) · [cdn_0/microsoft.cdn/2026-10-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/cdn_0/microsoft.cdn/2026-10-01/types.md)

<a id="version-not-in-typespec"></a>
## Bicep api-versions not in TypeSpec (1)

<a id="version-not-in-typespec-2"></a>
#### 2. Bicep api-versions not in TypeSpec

- **Fix type:** [Bicep api-versions not in TypeSpec](../fix-guide.md#version-not-in-typespec) · size —
- **TypeSpec:** [cdn/resource-manager/Microsoft.Cdn/Cdn](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/cdn/resource-manager/Microsoft.Cdn/Cdn) · **Bicep folder:** [cdn_0](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/cdn_0)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2015-06-01, 2016-04-02, 2016-10-02, 2017-04-02, 2017-10-12, 2019-04-15, 2019-06-15, 2019-06-15-preview, 2019-12-31, 2020-04-15, 2020-09-01, 2021-06-01, 2022-05-01-preview, 2022-11-01-preview, 2023-05-01, 2023-07-01-preview, 2024-02-01, 2024-05-01-preview, 2024-06-01-preview, 2024-07-22-preview, 2024-09-01, 2025-01-01-preview, 2025-04-15, 2025-05-01-preview, 2025-07-01-preview, 2026-04-01-preview, 2026-08-01-preview, 2026-09-01-preview
- **Problem:** 28/33 bicep api-versions have no TypeSpec version: 2015-06-01, 2016-04-02, 2016-10-02, 2017-04-02, 2017-10-12, 2019-04-15, 2019-06-15, 2019-06-15-preview, 2019-12-31, 2020-04-15, 2020-09-01, 2021-06-01, 2022-05-01-preview, 2022-11-01-preview, 2023-05-01, 2023-07-01-preview, 2024-02-01, 2024-05-01-preview, 2024-06-01-preview, 2024-07-22-preview, 2024-09-01, 2025-01-01-preview, 2025-04-15, 2025-05-01-preview, 2025-07-01-preview, 2026-04-01-preview, 2026-08-01-preview, 2026-09-01-preview
- **Fix:** None in TypeSpec: these versions remain swagger-generated (hybrid generation).
