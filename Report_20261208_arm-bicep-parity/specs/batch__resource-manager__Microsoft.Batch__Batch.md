# batch › Microsoft.Batch/Batch

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/batch/resource-manager/Microsoft.Batch/Batch](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/batch/resource-manager/Microsoft.Batch/Batch)
- **Bicep folders:** `batch`
- **Issues:** 1 · **estimated effort:** 1 h

| Fix type | Issues | Effort |
| --- | --- | --- |
| [list* function not a resource action](#list-function) | 1 | 1 h |

<a id="list-function"></a>
## list* function not a resource action (1)

<a id="list-function-1"></a>
#### 1. `Microsoft.Batch/batchAccounts/networkSecurityPerimeterConfigurations`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · effort ≈ 1 h
- **Bicep api-versions:** 2024-07-01, 2025-06-01, 2026-10-01
- **Problem:** Bicep function `reconcile` on `Microsoft.Batch/batchAccounts/networkSecurityPerimeterConfigurations`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Declare the POST on `Microsoft.Batch/batchAccounts/networkSecurityPerimeterConfigurations`'s `@armResourceOperations` interface with `ArmResourceActionSync<>` (or `@armResourceAction`) so it becomes a resource action.
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Batch/batchAccounts/{accountName}/networkSecurityPerimeterConfigurations/{networkSecurityPerimeterConfigurationName}/reconcile` — `reconcileConfiguration` ([Microsoft.Batch/Batch/NetworkSecurityPerimeterConfiguration.tsp:51](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/batch/resource-manager/Microsoft.Batch/Batch/NetworkSecurityPerimeterConfiguration.tsp#L51)), resolved as **not in resolver output**
- **Bicep:** [batch/microsoft.batch/2024-07-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/batch/microsoft.batch/2024-07-01/types.md) · [batch/microsoft.batch/2025-06-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/batch/microsoft.batch/2025-06-01/types.md) · [batch/microsoft.batch/2026-10-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/batch/microsoft.batch/2026-10-01/types.md)
