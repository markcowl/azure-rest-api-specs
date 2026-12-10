# compute › Microsoft.Compute/Compute/Compute

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/compute/resource-manager/Microsoft.Compute/Compute/Compute](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute)
- **Bicep folders:** `compute_1`
- **TypeSpec issues:** 2 (2 needing work) · **complexity:** 🟢 simple · **via PORO:** 2 fixed, 0 related, 0 rule gap · **Bicep-specific:** 0

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Register an unregistered resource](#register-resource) | 2 | 🟢 simple |

<a id="register-resource"></a>
## Register an unregistered resource (2)

<a id="register-resource-1"></a>
#### 1. `Microsoft.Compute/virtualMachineScaleSets/extensions`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · size 🟢 simple
- **Verdict:** TypeSpec encoding (API-neutral) — API-neutral resource registration / model association (see the fix). · cause: Resource registration (see the fix type) (PORO `unregistered-resource` (#5842))
- **PORO:** ✅ fixed by resolving a PORO violation
- **Bicep api-versions:** 2024-11-01, 2025-04-01, 2025-11-01, 2026-03-01, 2026-04-01
- **Problem:** TypeSpec declares GET `get`, PUT `createOrUpdate` for `Microsoft.Compute/virtualMachineScaleSets/extensions`, but as not attached to any resource; resolveArmResources returns no resource of this type.
- **Fix:** Register the response model as an ARM resource and declare these operations with ARM resource operation templates on its interface; the model already declares `@segment("extensions")` ✓ (see registration details).
- **Registration details:**
  - Resource model: `Compute.VirtualMachineScaleSetExtension` ([Microsoft.Compute/Compute/Compute/VirtualMachineScaleSetExtension.tsp:25](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineScaleSetExtension.tsp#L25))
  - Base: ProxyResource; resource-group scoped
  - Type segment: the model already declares `extensions`, which matches Bicep ✓
  - Key: the model already declares `vmssExtensionName`, matching the path parameter ✓
  - Parent: model already declares `@parentResource(VirtualMachineScaleSet)` (`Microsoft.Compute/virtualMachineScaleSets`) ✓
  - Bicep scopes: readable ResourceGroup; writable ResourceGroup
- **provider-or-resource-operation:** **Yes** — Yes, if resolved by registering the resource; the model already declares `@segment("extensions")` ✓.
  - [PORO-C758514B30DAB10E](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineScaleSetExtension.tsp#L81) `unregistered-resource` on PATCH `update`
  - [PORO-CC63D185BB010D7E](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineScaleSetExtension.tsp#L71) `unregistered-resource` on PUT `createOrUpdate`
  - [PORO-F479AB36080CB33F](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineScaleSetExtension.tsp#L57) `unregistered-resource` on GET `get`
  - [PORO-FBDC472D9A097122](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineScaleSetExtension.tsp#L99) `unregistered-resource` on DELETE `delete`
  - [PORO-FE6C42B1665A4A63](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineScaleSetExtension.tsp#L104) `unregistered-resource` on GET `list`
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}/extensions/{vmssExtensionName}` — `get` ([Microsoft.Compute/Compute/Compute/VirtualMachineScaleSetExtension.tsp:57](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineScaleSetExtension.tsp#L57)), resolved as **not in resolver output**
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}/extensions/{vmssExtensionName}` — `createOrUpdate` ([Microsoft.Compute/Compute/Compute/VirtualMachineScaleSetExtension.tsp:71](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineScaleSetExtension.tsp#L71)), resolved as **not in resolver output**
  - PATCH `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}/extensions/{vmssExtensionName}` — `update` ([Microsoft.Compute/Compute/Compute/VirtualMachineScaleSetExtension.tsp:81](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineScaleSetExtension.tsp#L81)), resolved as **not in resolver output**
  - DELETE `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}/extensions/{vmssExtensionName}` — `delete` ([Microsoft.Compute/Compute/Compute/VirtualMachineScaleSetExtension.tsp:97](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineScaleSetExtension.tsp#L97)), resolved as **not in resolver output**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}/extensions` — `list` ([Microsoft.Compute/Compute/Compute/VirtualMachineScaleSetExtension.tsp:104](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineScaleSetExtension.tsp#L104)), resolved as **not in resolver output**
- **Bicep:** [compute_1/microsoft.compute/2024-11-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/compute_1/microsoft.compute/2024-11-01/types.md) · [compute_1/microsoft.compute/2025-04-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/compute_1/microsoft.compute/2025-04-01/types.md) · [compute_1/microsoft.compute/2025-11-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/compute_1/microsoft.compute/2025-11-01/types.md) · [compute_1/microsoft.compute/2026-03-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/compute_1/microsoft.compute/2026-03-01/types.md) · [compute_1/microsoft.compute/2026-04-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/compute_1/microsoft.compute/2026-04-01/types.md)

<a id="register-resource-2"></a>
#### 2. `Microsoft.Compute/virtualMachineScaleSets/virtualMachines/extensions`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · size 🟢 simple
- **Verdict:** TypeSpec encoding (API-neutral) — API-neutral resource registration / model association (see the fix). · cause: Resource registration (see the fix type) (PORO `unregistered-resource` (#5842))
- **PORO:** ✅ fixed by resolving a PORO violation
- **Bicep api-versions:** 2024-11-01, 2025-04-01, 2025-11-01, 2026-03-01, 2026-04-01
- **Problem:** TypeSpec declares GET `get`, PUT `createOrUpdate` for `Microsoft.Compute/virtualMachineScaleSets/virtualMachines/extensions`, but as not attached to any resource; resolveArmResources returns no resource of this type.
- **Fix:** Register the response model as an ARM resource and declare these operations with ARM resource operation templates on its interface; the model already declares `@segment("extensions")` ✓ (see registration details).
- **Registration details:**
  - Resource model: `Compute.VirtualMachineScaleSetVMExtension` ([Microsoft.Compute/Compute/Compute/VirtualMachineScaleSetVMExtension.tsp:25](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineScaleSetVMExtension.tsp#L25))
  - Base: TrackedResource; resource-group scoped
  - Type segment: the model already declares `extensions`, which matches Bicep ✓
  - Key: the model already declares `vmExtensionName`, matching the path parameter ✓
  - Parent: model already declares `@parentResource(VirtualMachineScaleSetVM)` (`Microsoft.Compute/virtualMachineScaleSets/virtualMachines`) ✓
  - Bicep scopes: readable ResourceGroup; writable ResourceGroup
- **provider-or-resource-operation:** **Yes** — Yes, if resolved by registering the resource; the model already declares `@segment("extensions")` ✓.
  - [PORO-3528FA71114DC3DF](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineScaleSetVMExtension.tsp#L113) `unregistered-resource` on PUT `createOrUpdate`
  - [PORO-60A4828BA693FE97](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineScaleSetVMExtension.tsp#L97) `unregistered-resource` on GET `get`
  - [PORO-87EB942117D6396D](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineScaleSetVMExtension.tsp#L141) `unregistered-resource` on DELETE `delete`
  - [PORO-C35420518CB9C362](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineScaleSetVMExtension.tsp#L125) `unregistered-resource` on PATCH `update`
  - [PORO-EF0BA65EF8E6537C](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineScaleSetVMExtension.tsp#L148) `unregistered-resource` on GET `list`
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}/virtualMachines/{instanceId}/extensions/{vmExtensionName}` — `get` ([Microsoft.Compute/Compute/Compute/VirtualMachineScaleSetVMExtension.tsp:97](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineScaleSetVMExtension.tsp#L97)), resolved as **not in resolver output**
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}/virtualMachines/{instanceId}/extensions/{vmExtensionName}` — `createOrUpdate` ([Microsoft.Compute/Compute/Compute/VirtualMachineScaleSetVMExtension.tsp:113](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineScaleSetVMExtension.tsp#L113)), resolved as **not in resolver output**
  - PATCH `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}/virtualMachines/{instanceId}/extensions/{vmExtensionName}` — `update` ([Microsoft.Compute/Compute/Compute/VirtualMachineScaleSetVMExtension.tsp:125](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineScaleSetVMExtension.tsp#L125)), resolved as **not in resolver output**
  - DELETE `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}/virtualMachines/{instanceId}/extensions/{vmExtensionName}` — `delete` ([Microsoft.Compute/Compute/Compute/VirtualMachineScaleSetVMExtension.tsp:138](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineScaleSetVMExtension.tsp#L138)), resolved as **not in resolver output**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}/virtualMachines/{instanceId}/extensions` — `list` ([Microsoft.Compute/Compute/Compute/VirtualMachineScaleSetVMExtension.tsp:148](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/compute/resource-manager/Microsoft.Compute/Compute/Compute/VirtualMachineScaleSetVMExtension.tsp#L148)), resolved as **not in resolver output**
- **Bicep:** [compute_1/microsoft.compute/2024-11-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/compute_1/microsoft.compute/2024-11-01/types.md) · [compute_1/microsoft.compute/2025-04-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/compute_1/microsoft.compute/2025-04-01/types.md) · [compute_1/microsoft.compute/2025-11-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/compute_1/microsoft.compute/2025-11-01/types.md) · [compute_1/microsoft.compute/2026-03-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/compute_1/microsoft.compute/2026-03-01/types.md) · [compute_1/microsoft.compute/2026-04-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/compute_1/microsoft.compute/2026-04-01/types.md)
