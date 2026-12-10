# purestorage › PureStorage.Block/PureStorageBlock

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/purestorage/resource-manager/PureStorage.Block/PureStorageBlock](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/purestorage/resource-manager/PureStorage.Block/PureStorageBlock)
- **Bicep folders:** `purestorage_0`, `purestorage_1`
- **TypeSpec issues:** 6 (6 needing work) · **complexity:** 🟢 simple · **via PORO:** 0 fixed, 0 related, 0 rule gap · **Bicep-specific:** 6

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [list* function not a resource action](#list-function) | 5 | 🟢 simple |
| [Resource model declared in a library namespace (dropped by versioned resolveArmResources)](#library-namespace-drop) | 1 | 🟢 simple |

<a id="list-function"></a>
## list* function not a resource action (5)

<a id="list-function-1"></a>
#### 1. `PureStorage.Block/reservations`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · size 🟢 simple
- **Verdict:** resolveArmResources bug (correct encoding) — Dropped with its resource model, which is in a library namespace (same root cause as the namespace-drop issue). · **needs consultation:** Library fixes (typespec-azure-resource-manager) · tracked in [Azure/typespec-azure#6313](https://github.com/Azure/typespec-azure/issues/6313)
  - POST `PureStorage.Block/reservations/{reservationName}/getResourceLimits` is decorated `@armResourceAction` on registered resource `Reservation` in an `@armResourceOperations` interface, yet resolveArmResources drops it.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2024-10-01-preview, 2024-11-01, 2024-11-01-preview, 2026-01-01-preview, 2026-03-01-preview, 2026-05-01-preview, 2026-10-01
- **Problem:** Bicep function `getResourceLimits` on `PureStorage.Block/reservations`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Declare the POST on `PureStorage.Block/reservations`'s `@armResourceOperations` interface with `ArmResourceActionSync<>` (or `@armResourceAction`) so it becomes a resource action.
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/reservations/{reservationName}/getResourceLimits` — `getResourceLimits` ([PureStorage.Block/PureStorageBlock/main.tsp:71](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/purestorage/resource-manager/PureStorage.Block/PureStorageBlock/main.tsp#L71)), resolved as **not in resolver output**
- **Bicep:** [purestorage_0/purestorage.block/2024-10-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/purestorage_0/purestorage.block/2024-10-01-preview/types.md) · [purestorage_0/purestorage.block/2024-11-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/purestorage_0/purestorage.block/2024-11-01-preview/types.md) · [purestorage_0/purestorage.block/2024-11-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/purestorage_0/purestorage.block/2024-11-01/types.md) · [purestorage_0/purestorage.block/2026-01-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/purestorage_0/purestorage.block/2026-01-01-preview/types.md) · [purestorage_0/purestorage.block/2026-03-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/purestorage_0/purestorage.block/2026-03-01-preview/types.md) · [purestorage_0/purestorage.block/2026-05-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/purestorage_0/purestorage.block/2026-05-01-preview/types.md) · [purestorage_0/purestorage.block/2026-10-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/purestorage_0/purestorage.block/2026-10-01/types.md)

<a id="list-function-2"></a>
#### 2. `PureStorage.Block/reservations`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · size 🟢 simple
- **Verdict:** resolveArmResources bug (correct encoding) — Dropped with its resource model, which is in a library namespace (same root cause as the namespace-drop issue). · **needs consultation:** Library fixes (typespec-azure-resource-manager) · tracked in [Azure/typespec-azure#6313](https://github.com/Azure/typespec-azure/issues/6313)
  - POST `PureStorage.Block/reservations/{reservationName}/getBillingReport` is decorated `@armResourceAction` on registered resource `Reservation` in an `@armResourceOperations` interface, yet resolveArmResources drops it.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2024-11-01, 2024-11-01-preview, 2026-01-01-preview, 2026-03-01-preview, 2026-05-01-preview, 2026-10-01
- **Problem:** Bicep function `getBillingReport` on `PureStorage.Block/reservations`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Declare the POST on `PureStorage.Block/reservations`'s `@armResourceOperations` interface with `ArmResourceActionSync<>` (or `@armResourceAction`) so it becomes a resource action.
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/reservations/{reservationName}/getBillingReport` — `getBillingReport` ([PureStorage.Block/PureStorageBlock/main.tsp:89](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/purestorage/resource-manager/PureStorage.Block/PureStorageBlock/main.tsp#L89)), resolved as **not in resolver output**
- **Bicep:** [purestorage_0/purestorage.block/2024-11-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/purestorage_0/purestorage.block/2024-11-01-preview/types.md) · [purestorage_0/purestorage.block/2024-11-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/purestorage_0/purestorage.block/2024-11-01/types.md) · [purestorage_0/purestorage.block/2026-01-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/purestorage_0/purestorage.block/2026-01-01-preview/types.md) · [purestorage_0/purestorage.block/2026-03-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/purestorage_0/purestorage.block/2026-03-01-preview/types.md) · [purestorage_0/purestorage.block/2026-05-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/purestorage_0/purestorage.block/2026-05-01-preview/types.md) · [purestorage_0/purestorage.block/2026-10-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/purestorage_0/purestorage.block/2026-10-01/types.md)

<a id="list-function-3"></a>
#### 3. `PureStorage.Block/reservations`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · size 🟢 simple
- **Verdict:** resolveArmResources bug (correct encoding) — Dropped with its resource model, which is in a library namespace (same root cause as the namespace-drop issue). · **needs consultation:** Library fixes (typespec-azure-resource-manager) · tracked in [Azure/typespec-azure#6313](https://github.com/Azure/typespec-azure/issues/6313)
  - POST `PureStorage.Block/reservations/{reservationName}/getBillingStatus` is decorated `@armResourceAction` on registered resource `Reservation` in an `@armResourceOperations` interface, yet resolveArmResources drops it.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2024-11-01, 2024-11-01-preview, 2026-01-01-preview, 2026-03-01-preview, 2026-05-01-preview, 2026-10-01
- **Problem:** Bicep function `getBillingStatus` on `PureStorage.Block/reservations`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Declare the POST on `PureStorage.Block/reservations`'s `@armResourceOperations` interface with `ArmResourceActionSync<>` (or `@armResourceAction`) so it becomes a resource action.
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/reservations/{reservationName}/getBillingStatus` — `getBillingStatus` ([PureStorage.Block/PureStorageBlock/main.tsp:80](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/purestorage/resource-manager/PureStorage.Block/PureStorageBlock/main.tsp#L80)), resolved as **not in resolver output**
- **Bicep:** [purestorage_0/purestorage.block/2024-11-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/purestorage_0/purestorage.block/2024-11-01-preview/types.md) · [purestorage_0/purestorage.block/2024-11-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/purestorage_0/purestorage.block/2024-11-01/types.md) · [purestorage_0/purestorage.block/2026-01-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/purestorage_0/purestorage.block/2026-01-01-preview/types.md) · [purestorage_0/purestorage.block/2026-03-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/purestorage_0/purestorage.block/2026-03-01-preview/types.md) · [purestorage_0/purestorage.block/2026-05-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/purestorage_0/purestorage.block/2026-05-01-preview/types.md) · [purestorage_0/purestorage.block/2026-10-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/purestorage_0/purestorage.block/2026-10-01/types.md)

<a id="list-function-4"></a>
#### 4. `PureStorage.Block/reservations`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · size 🟢 simple
- **Verdict:** resolveArmResources bug (correct encoding) — Dropped with its resource model, which is in a library namespace (same root cause as the namespace-drop issue). · **needs consultation:** Library fixes (typespec-azure-resource-manager) · tracked in [Azure/typespec-azure#6313](https://github.com/Azure/typespec-azure/issues/6313)
  - POST `PureStorage.Block/reservations/{reservationName}/latestLinkedSaaS` is decorated `@armResourceAction` on registered resource `Reservation` in an `@armResourceOperations` interface, yet resolveArmResources drops it.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2026-03-01-preview, 2026-05-01-preview, 2026-10-01
- **Problem:** Bicep function `latestLinkedSaaS` on `PureStorage.Block/reservations`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Declare the POST on `PureStorage.Block/reservations`'s `@armResourceOperations` interface with `ArmResourceActionSync<>` (or `@armResourceAction`) so it becomes a resource action.
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/reservations/{reservationName}/latestLinkedSaaS` — `latestLinkedSaaS` ([PureStorage.Block/PureStorageBlock/main.tsp:108](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/purestorage/resource-manager/PureStorage.Block/PureStorageBlock/main.tsp#L108)), resolved as **not in resolver output**
- **Bicep:** [purestorage_0/purestorage.block/2026-03-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/purestorage_0/purestorage.block/2026-03-01-preview/types.md) · [purestorage_0/purestorage.block/2026-05-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/purestorage_0/purestorage.block/2026-05-01-preview/types.md) · [purestorage_0/purestorage.block/2026-10-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/purestorage_0/purestorage.block/2026-10-01/types.md)

<a id="list-function-5"></a>
#### 5. `PureStorage.Block/reservations`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · size 🟢 simple
- **Verdict:** resolveArmResources bug (correct encoding) — Dropped with its resource model, which is in a library namespace (same root cause as the namespace-drop issue). · **needs consultation:** Library fixes (typespec-azure-resource-manager) · tracked in [Azure/typespec-azure#6313](https://github.com/Azure/typespec-azure/issues/6313)
  - POST `PureStorage.Block/reservations/{reservationName}/linkSaaS` is decorated `@armResourceAction` on registered resource `Reservation` in an `@armResourceOperations` interface, yet resolveArmResources drops it.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2026-03-01-preview, 2026-05-01-preview, 2026-10-01
- **Problem:** Bicep function `linkSaaS` on `PureStorage.Block/reservations`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Declare the POST on `PureStorage.Block/reservations`'s `@armResourceOperations` interface with `ArmResourceActionSync<>` (or `@armResourceAction`) so it becomes a resource action.
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/reservations/{reservationName}/linkSaaS` — `linkSaaS` ([PureStorage.Block/PureStorageBlock/main.tsp:98](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/purestorage/resource-manager/PureStorage.Block/PureStorageBlock/main.tsp#L98)), resolved as **not in resolver output**
- **Bicep:** [purestorage_0/purestorage.block/2026-03-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/purestorage_0/purestorage.block/2026-03-01-preview/types.md) · [purestorage_0/purestorage.block/2026-05-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/purestorage_0/purestorage.block/2026-05-01-preview/types.md) · [purestorage_0/purestorage.block/2026-10-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/purestorage_0/purestorage.block/2026-10-01/types.md)

<a id="library-namespace-drop"></a>
## Resource model declared in a library namespace (dropped by versioned resolveArmResources) (1)

<a id="library-namespace-drop-6"></a>
#### 6. `PureStorage.Block/reservations`

- **Fix type:** [Resource model declared in a library namespace (dropped by versioned resolveArmResources)](../fix-guide.md#library-namespace-drop) · size 🟢 simple
- **Verdict:** resolveArmResources bug (correct encoding) — resolveArmResources drops resources whose model is in a library namespace when called per service version; an extra call on that namespace (or moving the model) works around it. · **needs consultation:** Library fixes (typespec-azure-resource-manager) · tracked in [Azure/typespec-azure#6313](https://github.com/Azure/typespec-azure/issues/6313)
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2024-10-01-preview, 2024-11-01, 2024-11-01-preview, 2026-01-01-preview, 2026-03-01-preview, 2026-05-01-preview, 2026-10-01
- **Problem:** `PureStorage.Block/reservations` is a registered resource (model `LiftrBase.Storage.Reservation<LiftrBase.Storage.ReservationProperties<LiftrBase.BaseResourceProperties<LiftrBase.UserCompanyDetails>>>`) in the unversioned resolveArmResources output, but every versioned call drops it: the model is declared in namespace `LiftrBase.Storage`, outside the versioned RP namespace, and the version projection does not carry it (even through `@useDependency`).
- **Fix:** Spec: declare the resource model in the RP namespace (keep shared property models in the library namespace). Library (file separately): versioned resolveArmResources should follow `@useDependency` into `@armLibraryNamespace` resource models.
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/reservations/{reservationName}` — `get` ([PureStorage.Block/PureStorageBlock/LiftrBase.Storage/main.tsp:49](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/purestorage/resource-manager/PureStorage.Block/PureStorageBlock/LiftrBase.Storage/main.tsp#L49)), resolved as **not in resolver output**
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/reservations/{reservationName}` — `create` ([PureStorage.Block/PureStorageBlock/LiftrBase.Storage/main.tsp:51](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/purestorage/resource-manager/PureStorage.Block/PureStorageBlock/LiftrBase.Storage/main.tsp#L51)), resolved as **not in resolver output**
  - PATCH `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/reservations/{reservationName}` — `update` ([PureStorage.Block/PureStorageBlock/LiftrBase.Storage/main.tsp:55](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/purestorage/resource-manager/PureStorage.Block/PureStorageBlock/LiftrBase.Storage/main.tsp#L55)), resolved as **not in resolver output**
  - DELETE `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/reservations/{reservationName}` — `delete` ([PureStorage.Block/PureStorageBlock/LiftrBase.Storage/main.tsp:63](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/purestorage/resource-manager/PureStorage.Block/PureStorageBlock/LiftrBase.Storage/main.tsp#L63)), resolved as **not in resolver output**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PureStorage.Block/reservations` — `listByResourceGroup` ([PureStorage.Block/PureStorageBlock/LiftrBase.Storage/main.tsp:65](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/purestorage/resource-manager/PureStorage.Block/PureStorageBlock/LiftrBase.Storage/main.tsp#L65)), resolved as **not in resolver output**
  - GET `/subscriptions/{subscriptionId}/providers/PureStorage.Block/reservations` — `listBySubscription` ([PureStorage.Block/PureStorageBlock/LiftrBase.Storage/main.tsp:67](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/purestorage/resource-manager/PureStorage.Block/PureStorageBlock/LiftrBase.Storage/main.tsp#L67)), resolved as **not in resolver output**
- **Sources:** [PureStorage.Block/PureStorageBlock/LiftrBase.Storage/main.tsp:27](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/purestorage/resource-manager/PureStorage.Block/PureStorageBlock/LiftrBase.Storage/main.tsp#L27)
- **Bicep:** [purestorage_0/purestorage.block/2024-10-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/purestorage_0/purestorage.block/2024-10-01-preview/types.md) · [purestorage_0/purestorage.block/2024-11-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/purestorage_0/purestorage.block/2024-11-01-preview/types.md) · [purestorage_0/purestorage.block/2024-11-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/purestorage_0/purestorage.block/2024-11-01/types.md) · [purestorage_0/purestorage.block/2026-01-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/purestorage_0/purestorage.block/2026-01-01-preview/types.md) · [purestorage_0/purestorage.block/2026-03-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/purestorage_0/purestorage.block/2026-03-01-preview/types.md) · [purestorage_0/purestorage.block/2026-05-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/purestorage_0/purestorage.block/2026-05-01-preview/types.md) · [purestorage_0/purestorage.block/2026-10-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/purestorage_0/purestorage.block/2026-10-01/types.md)
