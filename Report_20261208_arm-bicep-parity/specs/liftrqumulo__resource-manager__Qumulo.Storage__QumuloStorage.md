# liftrqumulo › Qumulo.Storage/QumuloStorage

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/liftrqumulo/resource-manager/Qumulo.Storage/QumuloStorage](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/liftrqumulo/resource-manager/Qumulo.Storage/QumuloStorage)
- **Bicep folders:** `liftrqumulo_0`, `liftrqumulo_1`
- **Issues:** 1 · **estimated effort:** 3 h

| Fix type | Issues | Effort |
| --- | --- | --- |
| [Register an unregistered resource](#register-resource) | 1 | 3 h |

<a id="register-resource"></a>
## Register an unregistered resource (1)

<a id="register-resource-1"></a>
#### 1. `Qumulo.Storage/fileSystems`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · effort ≈ 3 h
- **Bicep api-versions:** 2024-06-19, 2025-10-01-preview, 2026-02-17-preview, 2026-04-16
- **Problem:** TypeSpec declares GET `get`, PUT `createOrUpdate` for `Qumulo.Storage/fileSystems`, but as not attached to any resource; resolveArmResources returns no resource of this type.
- **Fix:** Register the response model as an ARM resource and declare these operations with ARM resource operation templates on its interface; the model already declares `@segment("fileSystems")` ✓ (see registration details).
- **Registration details:**
  - Resource model: `LiftrBase.Storage.FileSystemResource` ([Qumulo.Storage/QumuloStorage/LiftrBase.Storage/main.tsp:153](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/liftrqumulo/resource-manager/Qumulo.Storage/QumuloStorage/LiftrBase.Storage/main.tsp#L153))
  - Base: TrackedResource; resource-group scoped
  - Type segment: the model already declares `fileSystems`, which matches Bicep ✓
  - Key: the model already declares `fileSystemName`, matching the path parameter ✓
  - Bicep scopes: readable ResourceGroup; writable ResourceGroup
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Qumulo.Storage/fileSystems/{fileSystemName}` — `get` ([Qumulo.Storage/QumuloStorage/main.tsp:70](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/liftrqumulo/resource-manager/Qumulo.Storage/QumuloStorage/main.tsp#L70)), resolved as **not in resolver output**
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Qumulo.Storage/fileSystems/{fileSystemName}` — `createOrUpdate` ([Qumulo.Storage/QumuloStorage/main.tsp:77](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/liftrqumulo/resource-manager/Qumulo.Storage/QumuloStorage/main.tsp#L77)), resolved as **not in resolver output**
  - PATCH `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Qumulo.Storage/fileSystems/{fileSystemName}` — `update` ([Qumulo.Storage/QumuloStorage/main.tsp:89](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/liftrqumulo/resource-manager/Qumulo.Storage/QumuloStorage/main.tsp#L89)), resolved as **not in resolver output**
  - DELETE `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Qumulo.Storage/fileSystems/{fileSystemName}` — `delete` ([Qumulo.Storage/QumuloStorage/main.tsp:96](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/liftrqumulo/resource-manager/Qumulo.Storage/QumuloStorage/main.tsp#L96)), resolved as **not in resolver output**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Qumulo.Storage/fileSystems` — `listByResourceGroup` ([Qumulo.Storage/QumuloStorage/main.tsp:107](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/liftrqumulo/resource-manager/Qumulo.Storage/QumuloStorage/main.tsp#L107)), resolved as **not in resolver output**
  - GET `/subscriptions/{subscriptionId}/providers/Qumulo.Storage/fileSystems` — `listBySubscription` ([Qumulo.Storage/QumuloStorage/main.tsp:114](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/liftrqumulo/resource-manager/Qumulo.Storage/QumuloStorage/main.tsp#L114)), resolved as **not in resolver output**
- **Bicep:** [liftrqumulo_0/qumulo.storage/2024-06-19](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/liftrqumulo_0/qumulo.storage/2024-06-19/types.md) · [liftrqumulo_0/qumulo.storage/2025-10-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/liftrqumulo_0/qumulo.storage/2025-10-01-preview/types.md) · [liftrqumulo_0/qumulo.storage/2026-02-17-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/liftrqumulo_0/qumulo.storage/2026-02-17-preview/types.md) · [liftrqumulo_0/qumulo.storage/2026-04-16](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/liftrqumulo_0/qumulo.storage/2026-04-16/types.md)
