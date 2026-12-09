# eventhub › Microsoft.EventHub/Eventhub

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/eventhub/resource-manager/Microsoft.EventHub/Eventhub](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/eventhub/resource-manager/Microsoft.EventHub/Eventhub)
- **Bicep folders:** `eventhub`
- **Issues:** 1 · **estimated effort:** 1 h

| Fix type | Issues | Effort |
| --- | --- | --- |
| [list* function not a resource action](#list-function) | 1 | 1 h |

<a id="list-function"></a>
## list* function not a resource action (1)

<a id="list-function-1"></a>
#### 1. `Microsoft.EventHub/namespaces/networkSecurityPerimeterConfigurations`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · effort ≈ 1 h
- **Bicep api-versions:** 2025-05-01-preview, 2026-01-01, 2026-07-01-preview
- **Problem:** Bicep function `reconcile` on `Microsoft.EventHub/namespaces/networkSecurityPerimeterConfigurations`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Declare the POST on `Microsoft.EventHub/namespaces/networkSecurityPerimeterConfigurations`'s `@armResourceOperations` interface with `ArmResourceActionSync<>` (or `@armResourceAction`) so it becomes a resource action.
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventHub/namespaces/{namespaceName}/networkSecurityPerimeterConfigurations/{resourceAssociationName}/reconcile` — `createOrUpdate` ([Microsoft.EventHub/Eventhub/NetworkSecurityPerimeterConfiguration.tsp:61](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/eventhub/resource-manager/Microsoft.EventHub/Eventhub/NetworkSecurityPerimeterConfiguration.tsp#L61)), resolved as **not in resolver output**
- **Bicep:** [eventhub/microsoft.eventhub/2025-05-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/eventhub/microsoft.eventhub/2025-05-01-preview/types.md) · [eventhub/microsoft.eventhub/2026-01-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/eventhub/microsoft.eventhub/2026-01-01/types.md) · [eventhub/microsoft.eventhub/2026-07-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/eventhub/microsoft.eventhub/2026-07-01-preview/types.md)
