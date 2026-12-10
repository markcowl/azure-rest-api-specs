# vmware › Microsoft.AVS/AVS

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/vmware/resource-manager/Microsoft.AVS/AVS](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/vmware/resource-manager/Microsoft.AVS/AVS)
- **Bicep folders:** `vmware`
- **TypeSpec issues:** 3 (3 needing work) · **complexity:** 🟢 simple · **via PORO:** 0 fixed, 0 related, 0 rule gap · **Bicep-specific:** 3

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [list* function not a resource action](#list-function) | 3 | 🟢 simple |

<a id="list-function"></a>
## list* function not a resource action (3)

<a id="list-function-1"></a>
#### 1. `Microsoft.AVS/locations`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · size 🟢 simple
- **Verdict:** resolveArmResources bug (correct encoding) — Correctly encoded actions on a registered resource with no read operation in the project are dropped by resolveArmResources. · **needs consultation:** Library fixes (typespec-azure-resource-manager) · tracked in [Azure/typespec-azure#6315](https://github.com/Azure/typespec-azure/issues/6315)
  - POST `Microsoft.AVS/locations/{location}/checkQuotaAvailability` is a correctly decorated action on registered resource `Location`, which has no read operation in this project; resolveArmResources drops the resource and its actions.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2023-09-01, 2024-09-01, 2025-09-01, 2026-03-01
- **Problem:** Bicep function `checkQuotaAvailability` on `Microsoft.AVS/locations`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Declare the POST on `Microsoft.AVS/locations`'s `@armResourceOperations` interface with `ArmResourceActionSync<>` (or `@armResourceAction`) so it becomes a resource action.
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/providers/Microsoft.AVS/locations/{location}/checkQuotaAvailability` — `checkQuotaAvailability` ([Microsoft.AVS/AVS/locations.tsp:22](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/vmware/resource-manager/Microsoft.AVS/AVS/locations.tsp#L22)), resolved as **not in resolver output**
- **Bicep:** [vmware/microsoft.avs/2023-09-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/vmware/microsoft.avs/2023-09-01/types.md) · [vmware/microsoft.avs/2024-09-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/vmware/microsoft.avs/2024-09-01/types.md) · [vmware/microsoft.avs/2025-09-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/vmware/microsoft.avs/2025-09-01/types.md) · [vmware/microsoft.avs/2026-03-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/vmware/microsoft.avs/2026-03-01/types.md)

<a id="list-function-2"></a>
#### 2. `Microsoft.AVS/locations`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · size 🟢 simple
- **Verdict:** resolveArmResources bug (correct encoding) — Correctly encoded actions on a registered resource with no read operation in the project are dropped by resolveArmResources. · **needs consultation:** Library fixes (typespec-azure-resource-manager) · tracked in [Azure/typespec-azure#6315](https://github.com/Azure/typespec-azure/issues/6315)
  - POST `Microsoft.AVS/locations/{location}/checkTrialAvailability` is a correctly decorated action on registered resource `Location`, which has no read operation in this project; resolveArmResources drops the resource and its actions.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2023-09-01, 2024-09-01, 2025-09-01, 2026-03-01
- **Problem:** Bicep function `checkTrialAvailability` on `Microsoft.AVS/locations`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Declare the POST on `Microsoft.AVS/locations`'s `@armResourceOperations` interface with `ArmResourceActionSync<>` (or `@armResourceAction`) so it becomes a resource action.
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/providers/Microsoft.AVS/locations/{location}/checkTrialAvailability` — `checkTrialAvailability` ([Microsoft.AVS/AVS/locations.tsp:11](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/vmware/resource-manager/Microsoft.AVS/AVS/locations.tsp#L11)), resolved as **not in resolver output**
- **Bicep:** [vmware/microsoft.avs/2023-09-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/vmware/microsoft.avs/2023-09-01/types.md) · [vmware/microsoft.avs/2024-09-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/vmware/microsoft.avs/2024-09-01/types.md) · [vmware/microsoft.avs/2025-09-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/vmware/microsoft.avs/2025-09-01/types.md) · [vmware/microsoft.avs/2026-03-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/vmware/microsoft.avs/2026-03-01/types.md)

<a id="list-function-3"></a>
#### 3. `Microsoft.AVS/locations/serviceComponents`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · size 🟢 simple
- **Verdict:** resolveArmResources bug (correct encoding) — Correctly encoded actions on a registered resource with no read operation in the project are dropped by resolveArmResources. · **needs consultation:** Library fixes (typespec-azure-resource-manager) · tracked in [Azure/typespec-azure#6315](https://github.com/Azure/typespec-azure/issues/6315)
  - POST `Microsoft.AVS/locations/{location}/serviceComponents/{serviceComponentName}/checkAvailability` is a correctly decorated action on registered resource `ServiceComponent`, which has no read operation in this project; resolveArmResources drops the resource and its actions.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2025-09-01, 2026-03-01
- **Problem:** Bicep function `checkAvailability` on `Microsoft.AVS/locations/serviceComponents`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Declare the POST on `Microsoft.AVS/locations/serviceComponents`'s `@armResourceOperations` interface with `ArmResourceActionSync<>` (or `@armResourceAction`) so it becomes a resource action.
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/providers/Microsoft.AVS/locations/{location}/serviceComponents/{serviceComponentName}/checkAvailability` — `checkAvailability` ([Microsoft.AVS/AVS/serviceComponents.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/vmware/resource-manager/Microsoft.AVS/AVS/serviceComponents.tsp#L14)), resolved as **not in resolver output**
- **Bicep:** [vmware/microsoft.avs/2025-09-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/vmware/microsoft.avs/2025-09-01/types.md) · [vmware/microsoft.avs/2026-03-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/vmware/microsoft.avs/2026-03-01/types.md)
