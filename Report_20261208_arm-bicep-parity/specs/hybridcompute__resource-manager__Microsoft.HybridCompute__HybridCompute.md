# hybridcompute › Microsoft.HybridCompute/HybridCompute

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/hybridcompute/resource-manager/Microsoft.HybridCompute/HybridCompute](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/hybridcompute/resource-manager/Microsoft.HybridCompute/HybridCompute)
- **Bicep folders:** `hybridcompute`
- **TypeSpec issues:** 1 (1 needing work) · **complexity:** 🟢 simple · **via PORO:** 0 fixed, 0 related, 0 rule gap · **Bicep-specific:** 1
- **Other issues (library, emitter, missing resources; no spec change):** 1

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [list* function not a resource action](#list-function) | 1 | 🟢 simple |
| [Bicep api-versions not in TypeSpec](#version-not-in-typespec) | 1 | — |

<a id="list-function"></a>
## list* function not a resource action (1)

<a id="list-function-1"></a>
#### 1. `Microsoft.HybridCompute`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · size 🟢 simple
- **TypeSpec:** [hybridcompute/resource-manager/Microsoft.HybridCompute/HybridCompute](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/hybridcompute/resource-manager/Microsoft.HybridCompute/HybridCompute) · [Microsoft.HybridCompute/HybridCompute/routes.tsp:34](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/hybridcompute/resource-manager/Microsoft.HybridCompute/HybridCompute/routes.tsp#L34) · **Bicep folder:** [hybridcompute](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/hybridcompute)
- **Verdict:** TypeSpec encoding (API-neutral) — Operation attached to a resource whose instance path does not prefix the operation path · cause: Operation attached to a resource whose instance path does not prefix the operation path (PORO `wrong-resource` (#5842, #6198))
  - POST `Microsoft.HybridCompute/validateLicense` is attached to `License`, whose instance path `Microsoft.HybridCompute/licenses/{licenseName}` does not match or prefix the operation path.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2025-09-16-preview, 2026-02-12-preview, 2026-06-04-preview, 2026-06-16-preview, 2026-07-15, 2026-09-01
- **Problem:** Bicep function `validateLicense` on `Microsoft.HybridCompute`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Declare the POST as a provider action (`ArmProviderActionSync<>`) so resolveArmResources reports it.
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/providers/Microsoft.HybridCompute/validateLicense` — `validateLicense` ([Microsoft.HybridCompute/HybridCompute/routes.tsp:34](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/hybridcompute/resource-manager/Microsoft.HybridCompute/HybridCompute/routes.tsp#L34)), resolved as **not in resolver output**
- **Bicep:** [hybridcompute/microsoft.hybridcompute/2025-09-16-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/hybridcompute/microsoft.hybridcompute/2025-09-16-preview/types.md) · [hybridcompute/microsoft.hybridcompute/2026-02-12-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/hybridcompute/microsoft.hybridcompute/2026-02-12-preview/types.md) · [hybridcompute/microsoft.hybridcompute/2026-06-04-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/hybridcompute/microsoft.hybridcompute/2026-06-04-preview/types.md) · [hybridcompute/microsoft.hybridcompute/2026-06-16-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/hybridcompute/microsoft.hybridcompute/2026-06-16-preview/types.md) · [hybridcompute/microsoft.hybridcompute/2026-07-15](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/hybridcompute/microsoft.hybridcompute/2026-07-15/types.md) · [hybridcompute/microsoft.hybridcompute/2026-09-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/hybridcompute/microsoft.hybridcompute/2026-09-01/types.md)

<a id="version-not-in-typespec"></a>
## Bicep api-versions not in TypeSpec (1)

<a id="version-not-in-typespec-2"></a>
#### 2. Bicep api-versions not in TypeSpec

- **Fix type:** [Bicep api-versions not in TypeSpec](../fix-guide.md#version-not-in-typespec) · size —
- **TypeSpec:** [hybridcompute/resource-manager/Microsoft.HybridCompute/HybridCompute](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/hybridcompute/resource-manager/Microsoft.HybridCompute/HybridCompute) · **Bicep folder:** [hybridcompute](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/hybridcompute)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2019-03-18-preview, 2019-08-02-preview, 2019-12-12, 2020-07-30-preview, 2020-08-02, 2020-08-15-preview, 2021-01-28-preview, 2021-03-25-preview, 2021-04-22-preview, 2021-05-17-preview, 2021-05-20, 2021-06-10-preview, 2021-12-10-preview, 2022-03-10, 2022-05-10-preview, 2022-08-11-preview, 2022-11-10, 2022-12-27, 2022-12-27-preview, 2023-03-15-preview, 2023-06-20-preview, 2023-10-03-preview, 2024-03-31-preview, 2024-05-20-preview, 2024-07-10, 2024-07-31-preview, 2024-09-10-preview, 2024-11-10-preview, 2025-01-13, 2025-02-19-preview, 2025-06-01, 2025-08-21-preview
- **Problem:** 32/38 bicep api-versions have no TypeSpec version: 2019-03-18-preview, 2019-08-02-preview, 2019-12-12, 2020-07-30-preview, 2020-08-02, 2020-08-15-preview, 2021-01-28-preview, 2021-03-25-preview, 2021-04-22-preview, 2021-05-17-preview, 2021-05-20, 2021-06-10-preview, 2021-12-10-preview, 2022-03-10, 2022-05-10-preview, 2022-08-11-preview, 2022-11-10, 2022-12-27, 2022-12-27-preview, 2023-03-15-preview, 2023-06-20-preview, 2023-10-03-preview, 2024-03-31-preview, 2024-05-20-preview, 2024-07-10, 2024-07-31-preview, 2024-09-10-preview, 2024-11-10-preview, 2025-01-13, 2025-02-19-preview, 2025-06-01, 2025-08-21-preview
- **Fix:** None in TypeSpec: these versions remain swagger-generated (hybrid generation).
