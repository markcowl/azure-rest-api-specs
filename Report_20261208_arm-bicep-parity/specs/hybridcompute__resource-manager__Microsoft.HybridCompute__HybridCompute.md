# hybridcompute › Microsoft.HybridCompute/HybridCompute

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/hybridcompute/resource-manager/Microsoft.HybridCompute/HybridCompute](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/hybridcompute/resource-manager/Microsoft.HybridCompute/HybridCompute)
- **Bicep folders:** `hybridcompute`
- **Issues:** 1 · **estimated effort:** 1 h

| Fix type | Issues | Effort |
| --- | --- | --- |
| [list* function not a resource action](#list-function) | 1 | 1 h |

<a id="list-function"></a>
## list* function not a resource action (1)

<a id="list-function-1"></a>
#### 1. `Microsoft.HybridCompute`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · effort ≈ 1 h
- **Bicep api-versions:** 2025-09-16-preview, 2026-02-12-preview, 2026-06-04-preview, 2026-06-16-preview, 2026-07-15, 2026-09-01
- **Problem:** Bicep function `validateLicense` on `Microsoft.HybridCompute`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Declare the POST as a provider action (`ArmProviderActionSync<>`) so resolveArmResources reports it.
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/providers/Microsoft.HybridCompute/validateLicense` — `validateLicense` ([Microsoft.HybridCompute/HybridCompute/routes.tsp:34](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/hybridcompute/resource-manager/Microsoft.HybridCompute/HybridCompute/routes.tsp#L34)), resolved as **not in resolver output**
- **Bicep:** [hybridcompute/microsoft.hybridcompute/2025-09-16-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/hybridcompute/microsoft.hybridcompute/2025-09-16-preview/types.md) · [hybridcompute/microsoft.hybridcompute/2026-02-12-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/hybridcompute/microsoft.hybridcompute/2026-02-12-preview/types.md) · [hybridcompute/microsoft.hybridcompute/2026-06-04-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/hybridcompute/microsoft.hybridcompute/2026-06-04-preview/types.md) · [hybridcompute/microsoft.hybridcompute/2026-06-16-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/hybridcompute/microsoft.hybridcompute/2026-06-16-preview/types.md) · [hybridcompute/microsoft.hybridcompute/2026-07-15](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/hybridcompute/microsoft.hybridcompute/2026-07-15/types.md) · [hybridcompute/microsoft.hybridcompute/2026-09-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/hybridcompute/microsoft.hybridcompute/2026-09-01/types.md)
