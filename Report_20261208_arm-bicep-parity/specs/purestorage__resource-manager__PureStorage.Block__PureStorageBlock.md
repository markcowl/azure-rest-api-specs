# purestorage › PureStorage.Block/PureStorageBlock

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/purestorage/resource-manager/PureStorage.Block/PureStorageBlock](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/purestorage/resource-manager/PureStorage.Block/PureStorageBlock)
- **Bicep folders:** `purestorage_0`, `purestorage_1`
- **Issues:** 6 · **estimated effort:** 3 h

| Fix type | Issues | Effort |
| --- | --- | --- |
| [Register an unregistered resource](#register-resource) | 1 | 3 h |
| [Resource action fixed by registering its resource (no extra work)](#fixed-by-registration) | 5 | 0 h |

<a id="register-resource"></a>
## Register an unregistered resource (1)

<a id="register-resource-1"></a>
#### 1. `PureStorage.Block/reservations`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · effort ≈ 3 h
- **Bicep api-versions:** 2024-10-01-preview, 2024-11-01, 2024-11-01-preview, 2026-01-01-preview, 2026-03-01-preview, 2026-05-01-preview, 2026-10-01
- **Problem:** TypeSpec declares GET `get`, PUT `create` for `PureStorage.Block/reservations`, but as not attached to any resource; resolveArmResources returns no resource of this type.
- **Fix:** Register the response model as an ARM resource and declare these operations with ARM resource operation templates on its interface; the model already declares `@segment("reservations")` ✓ (see registration details).
- **Registration details:**
  - Resource model: `LiftrBase.Storage.Reservation<LiftrBase.Storage.ReservationProperties<LiftrBase.BaseResourceProperties<LiftrBase.UserCompanyDetails>>>` ([PureStorage.Block/PureStorageBlock/LiftrBase.Storage/main.tsp:30](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/purestorage/resource-manager/PureStorage.Block/PureStorageBlock/LiftrBase.Storage/main.tsp#L30))
  - Base: TrackedResource; resource-group scoped
  - Type segment: the model already declares `reservations`, which matches Bicep ✓
  - Key: the model already declares `reservationName`, matching the path parameter ✓
  - Bicep scopes: readable ResourceGroup; writable ResourceGroup
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/reservations/{reservationName}` — `get` ([PureStorage.Block/PureStorageBlock/LiftrBase.Storage/main.tsp:49](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/purestorage/resource-manager/PureStorage.Block/PureStorageBlock/LiftrBase.Storage/main.tsp#L49)), resolved as **not in resolver output**
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/reservations/{reservationName}` — `create` ([PureStorage.Block/PureStorageBlock/LiftrBase.Storage/main.tsp:51](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/purestorage/resource-manager/PureStorage.Block/PureStorageBlock/LiftrBase.Storage/main.tsp#L51)), resolved as **not in resolver output**
  - PATCH `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/reservations/{reservationName}` — `update` ([PureStorage.Block/PureStorageBlock/LiftrBase.Storage/main.tsp:55](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/purestorage/resource-manager/PureStorage.Block/PureStorageBlock/LiftrBase.Storage/main.tsp#L55)), resolved as **not in resolver output**
  - DELETE `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/reservations/{reservationName}` — `delete` ([PureStorage.Block/PureStorageBlock/LiftrBase.Storage/main.tsp:63](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/purestorage/resource-manager/PureStorage.Block/PureStorageBlock/LiftrBase.Storage/main.tsp#L63)), resolved as **not in resolver output**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/reservations` — `listByResourceGroup` ([PureStorage.Block/PureStorageBlock/LiftrBase.Storage/main.tsp:65](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/purestorage/resource-manager/PureStorage.Block/PureStorageBlock/LiftrBase.Storage/main.tsp#L65)), resolved as **not in resolver output**
  - GET `/subscriptions/{subscriptionId}/providers/PureStorage.Block/reservations` — `listBySubscription` ([PureStorage.Block/PureStorageBlock/LiftrBase.Storage/main.tsp:67](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/purestorage/resource-manager/PureStorage.Block/PureStorageBlock/LiftrBase.Storage/main.tsp#L67)), resolved as **not in resolver output**
- **Bicep:** [purestorage_0/purestorage.block/2024-10-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/purestorage_0/purestorage.block/2024-10-01-preview/types.md) · [purestorage_0/purestorage.block/2024-11-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/purestorage_0/purestorage.block/2024-11-01-preview/types.md) · [purestorage_0/purestorage.block/2024-11-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/purestorage_0/purestorage.block/2024-11-01/types.md) · [purestorage_0/purestorage.block/2026-01-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/purestorage_0/purestorage.block/2026-01-01-preview/types.md) · [purestorage_0/purestorage.block/2026-03-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/purestorage_0/purestorage.block/2026-03-01-preview/types.md) · [purestorage_0/purestorage.block/2026-05-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/purestorage_0/purestorage.block/2026-05-01-preview/types.md) · [purestorage_0/purestorage.block/2026-10-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/purestorage_0/purestorage.block/2026-10-01/types.md)

<a id="fixed-by-registration"></a>
## Resource action fixed by registering its resource (no extra work) (5)

<a id="fixed-by-registration-2"></a>
#### 2. `PureStorage.Block/reservations`

- **Fix type:** [Resource action fixed by registering its resource (no extra work)](../fix-guide.md#fixed-by-registration) · effort ≈ 0 h
- **Bicep api-versions:** 2024-10-01-preview, 2024-11-01, 2024-11-01-preview, 2026-01-01-preview, 2026-03-01-preview, 2026-05-01-preview, 2026-10-01
- **Problem:** Bicep function `getResourceLimits` on `PureStorage.Block/reservations`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Fixed by the register-resource issue for `PureStorage.Block/reservations`: the POST(s) already sit on the same interface as its GET/PUT, so once that interface is the `@armResourceOperations` interface of the registered model they become resource actions (use `ArmResourceActionSync<>` if they are plain operations).
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/reservations/{reservationName}/getResourceLimits` — `getResourceLimits` ([PureStorage.Block/PureStorageBlock/main.tsp:71](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/purestorage/resource-manager/PureStorage.Block/PureStorageBlock/main.tsp#L71)), resolved as **not in resolver output**
- **Bicep:** [purestorage_0/purestorage.block/2024-10-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/purestorage_0/purestorage.block/2024-10-01-preview/types.md) · [purestorage_0/purestorage.block/2024-11-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/purestorage_0/purestorage.block/2024-11-01-preview/types.md) · [purestorage_0/purestorage.block/2024-11-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/purestorage_0/purestorage.block/2024-11-01/types.md) · [purestorage_0/purestorage.block/2026-01-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/purestorage_0/purestorage.block/2026-01-01-preview/types.md) · [purestorage_0/purestorage.block/2026-03-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/purestorage_0/purestorage.block/2026-03-01-preview/types.md) · [purestorage_0/purestorage.block/2026-05-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/purestorage_0/purestorage.block/2026-05-01-preview/types.md) · [purestorage_0/purestorage.block/2026-10-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/purestorage_0/purestorage.block/2026-10-01/types.md)

<a id="fixed-by-registration-3"></a>
#### 3. `PureStorage.Block/reservations`

- **Fix type:** [Resource action fixed by registering its resource (no extra work)](../fix-guide.md#fixed-by-registration) · effort ≈ 0 h
- **Bicep api-versions:** 2024-11-01, 2024-11-01-preview, 2026-01-01-preview, 2026-03-01-preview, 2026-05-01-preview, 2026-10-01
- **Problem:** Bicep function `getBillingReport` on `PureStorage.Block/reservations`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Fixed by the register-resource issue for `PureStorage.Block/reservations`: the POST(s) already sit on the same interface as its GET/PUT, so once that interface is the `@armResourceOperations` interface of the registered model they become resource actions (use `ArmResourceActionSync<>` if they are plain operations).
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/reservations/{reservationName}/getBillingReport` — `getBillingReport` ([PureStorage.Block/PureStorageBlock/main.tsp:89](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/purestorage/resource-manager/PureStorage.Block/PureStorageBlock/main.tsp#L89)), resolved as **not in resolver output**
- **Bicep:** [purestorage_0/purestorage.block/2024-11-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/purestorage_0/purestorage.block/2024-11-01-preview/types.md) · [purestorage_0/purestorage.block/2024-11-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/purestorage_0/purestorage.block/2024-11-01/types.md) · [purestorage_0/purestorage.block/2026-01-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/purestorage_0/purestorage.block/2026-01-01-preview/types.md) · [purestorage_0/purestorage.block/2026-03-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/purestorage_0/purestorage.block/2026-03-01-preview/types.md) · [purestorage_0/purestorage.block/2026-05-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/purestorage_0/purestorage.block/2026-05-01-preview/types.md) · [purestorage_0/purestorage.block/2026-10-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/purestorage_0/purestorage.block/2026-10-01/types.md)

<a id="fixed-by-registration-4"></a>
#### 4. `PureStorage.Block/reservations`

- **Fix type:** [Resource action fixed by registering its resource (no extra work)](../fix-guide.md#fixed-by-registration) · effort ≈ 0 h
- **Bicep api-versions:** 2024-11-01, 2024-11-01-preview, 2026-01-01-preview, 2026-03-01-preview, 2026-05-01-preview, 2026-10-01
- **Problem:** Bicep function `getBillingStatus` on `PureStorage.Block/reservations`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Fixed by the register-resource issue for `PureStorage.Block/reservations`: the POST(s) already sit on the same interface as its GET/PUT, so once that interface is the `@armResourceOperations` interface of the registered model they become resource actions (use `ArmResourceActionSync<>` if they are plain operations).
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/reservations/{reservationName}/getBillingStatus` — `getBillingStatus` ([PureStorage.Block/PureStorageBlock/main.tsp:80](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/purestorage/resource-manager/PureStorage.Block/PureStorageBlock/main.tsp#L80)), resolved as **not in resolver output**
- **Bicep:** [purestorage_0/purestorage.block/2024-11-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/purestorage_0/purestorage.block/2024-11-01-preview/types.md) · [purestorage_0/purestorage.block/2024-11-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/purestorage_0/purestorage.block/2024-11-01/types.md) · [purestorage_0/purestorage.block/2026-01-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/purestorage_0/purestorage.block/2026-01-01-preview/types.md) · [purestorage_0/purestorage.block/2026-03-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/purestorage_0/purestorage.block/2026-03-01-preview/types.md) · [purestorage_0/purestorage.block/2026-05-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/purestorage_0/purestorage.block/2026-05-01-preview/types.md) · [purestorage_0/purestorage.block/2026-10-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/purestorage_0/purestorage.block/2026-10-01/types.md)

<a id="fixed-by-registration-5"></a>
#### 5. `PureStorage.Block/reservations`

- **Fix type:** [Resource action fixed by registering its resource (no extra work)](../fix-guide.md#fixed-by-registration) · effort ≈ 0 h
- **Bicep api-versions:** 2026-03-01-preview, 2026-05-01-preview, 2026-10-01
- **Problem:** Bicep function `latestLinkedSaaS` on `PureStorage.Block/reservations`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Fixed by the register-resource issue for `PureStorage.Block/reservations`: the POST(s) already sit on the same interface as its GET/PUT, so once that interface is the `@armResourceOperations` interface of the registered model they become resource actions (use `ArmResourceActionSync<>` if they are plain operations).
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/reservations/{reservationName}/latestLinkedSaaS` — `latestLinkedSaaS` ([PureStorage.Block/PureStorageBlock/main.tsp:108](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/purestorage/resource-manager/PureStorage.Block/PureStorageBlock/main.tsp#L108)), resolved as **not in resolver output**
- **Bicep:** [purestorage_0/purestorage.block/2026-03-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/purestorage_0/purestorage.block/2026-03-01-preview/types.md) · [purestorage_0/purestorage.block/2026-05-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/purestorage_0/purestorage.block/2026-05-01-preview/types.md) · [purestorage_0/purestorage.block/2026-10-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/purestorage_0/purestorage.block/2026-10-01/types.md)

<a id="fixed-by-registration-6"></a>
#### 6. `PureStorage.Block/reservations`

- **Fix type:** [Resource action fixed by registering its resource (no extra work)](../fix-guide.md#fixed-by-registration) · effort ≈ 0 h
- **Bicep api-versions:** 2026-03-01-preview, 2026-05-01-preview, 2026-10-01
- **Problem:** Bicep function `linkSaaS` on `PureStorage.Block/reservations`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Fixed by the register-resource issue for `PureStorage.Block/reservations`: the POST(s) already sit on the same interface as its GET/PUT, so once that interface is the `@armResourceOperations` interface of the registered model they become resource actions (use `ArmResourceActionSync<>` if they are plain operations).
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/reservations/{reservationName}/linkSaaS` — `linkSaaS` ([PureStorage.Block/PureStorageBlock/main.tsp:98](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/purestorage/resource-manager/PureStorage.Block/PureStorageBlock/main.tsp#L98)), resolved as **not in resolver output**
- **Bicep:** [purestorage_0/purestorage.block/2026-03-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/purestorage_0/purestorage.block/2026-03-01-preview/types.md) · [purestorage_0/purestorage.block/2026-05-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/purestorage_0/purestorage.block/2026-05-01-preview/types.md) · [purestorage_0/purestorage.block/2026-10-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/purestorage_0/purestorage.block/2026-10-01/types.md)
