# migrate › Microsoft.Migrate/Waves

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/migrate/resource-manager/Microsoft.Migrate/Waves](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.Migrate/Waves)
- **Bicep folders:** `migrate_11`
- **Issues:** 7 · **estimated effort:** 7 h

| Fix type | Issues | Effort |
| --- | --- | --- |
| [list* function not a resource action](#list-function) | 7 | 7 h |

<a id="list-function"></a>
## list* function not a resource action (7)

<a id="list-function-1"></a>
#### 1. `Microsoft.Migrate/migrateProjects`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · effort ≈ 1 h
- **Bicep api-versions:** 2025-03-30-preview, 2025-12-01-preview, 2026-02-01-preview, 2026-06-01-preview, 2026-08-01-preview
- **Problem:** Bicep function `taskSummary` on `Microsoft.Migrate/migrateProjects`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Declare the POST on `Microsoft.Migrate/migrateProjects`'s `@armResourceOperations` interface with `ArmResourceActionSync<>` (or `@armResourceAction`) so it becomes a resource action.
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/taskSummary` — `getSummary` ([Microsoft.Migrate/Waves/routes.tsp:188](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.Migrate/Waves/routes.tsp#L188)), resolved as **not in resolver output**
- **Bicep:** [migrate_11/microsoft.migrate/2025-03-30-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/migrate_11/microsoft.migrate/2025-03-30-preview/types.md) · [migrate_11/microsoft.migrate/2025-12-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/migrate_11/microsoft.migrate/2025-12-01-preview/types.md) · [migrate_11/microsoft.migrate/2026-02-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/migrate_11/microsoft.migrate/2026-02-01-preview/types.md) · [migrate_11/microsoft.migrate/2026-06-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/migrate_11/microsoft.migrate/2026-06-01-preview/types.md) · [migrate_11/microsoft.migrate/2026-08-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/migrate_11/microsoft.migrate/2026-08-01-preview/types.md)

<a id="list-function-2"></a>
#### 2. `Microsoft.Migrate/migrateProjects`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · effort ≈ 1 h
- **Bicep api-versions:** 2025-12-01-preview, 2026-02-01-preview, 2026-06-01-preview, 2026-08-01-preview
- **Problem:** Bicep function `generateWavePlan` on `Microsoft.Migrate/migrateProjects`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Declare the POST on `Microsoft.Migrate/migrateProjects`'s `@armResourceOperations` interface with `ArmResourceActionSync<>` (or `@armResourceAction`) so it becomes a resource action.
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/generateWavePlan` — `generateWavePlan` ([Microsoft.Migrate/Waves/routes.tsp:45](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.Migrate/Waves/routes.tsp#L45)), resolved as **not in resolver output**
- **Bicep:** [migrate_11/microsoft.migrate/2025-12-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/migrate_11/microsoft.migrate/2025-12-01-preview/types.md) · [migrate_11/microsoft.migrate/2026-02-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/migrate_11/microsoft.migrate/2026-02-01-preview/types.md) · [migrate_11/microsoft.migrate/2026-06-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/migrate_11/microsoft.migrate/2026-06-01-preview/types.md) · [migrate_11/microsoft.migrate/2026-08-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/migrate_11/microsoft.migrate/2026-08-01-preview/types.md)

<a id="list-function-3"></a>
#### 3. `Microsoft.Migrate/migrateProjects`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · effort ≈ 1 h
- **Bicep api-versions:** 2026-02-01-preview, 2026-06-01-preview, 2026-08-01-preview
- **Problem:** Bicep function `refreshEntities` on `Microsoft.Migrate/migrateProjects`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Declare the POST on `Microsoft.Migrate/migrateProjects`'s `@armResourceOperations` interface with `ArmResourceActionSync<>` (or `@armResourceAction`) so it becomes a resource action.
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/refreshEntities` — `refreshEntities` ([Microsoft.Migrate/Waves/routes.tsp:55](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.Migrate/Waves/routes.tsp#L55)), resolved as **not in resolver output**
- **Bicep:** [migrate_11/microsoft.migrate/2026-02-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/migrate_11/microsoft.migrate/2026-02-01-preview/types.md) · [migrate_11/microsoft.migrate/2026-06-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/migrate_11/microsoft.migrate/2026-06-01-preview/types.md) · [migrate_11/microsoft.migrate/2026-08-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/migrate_11/microsoft.migrate/2026-08-01-preview/types.md)

<a id="list-function-4"></a>
#### 4. `Microsoft.Migrate/migrateProjects`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · effort ≈ 1 h
- **Bicep api-versions:** 2026-06-01-preview, 2026-08-01-preview
- **Problem:** Bicep function `createWavesFromPlan` on `Microsoft.Migrate/migrateProjects`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Declare the POST on `Microsoft.Migrate/migrateProjects`'s `@armResourceOperations` interface with `ArmResourceActionSync<>` (or `@armResourceAction`) so it becomes a resource action.
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/createWavesFromPlan` — `createWavesFromPlan` ([Microsoft.Migrate/Waves/routes.tsp:64](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.Migrate/Waves/routes.tsp#L64)), resolved as **not in resolver output**
- **Bicep:** [migrate_11/microsoft.migrate/2026-06-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/migrate_11/microsoft.migrate/2026-06-01-preview/types.md) · [migrate_11/microsoft.migrate/2026-08-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/migrate_11/microsoft.migrate/2026-08-01-preview/types.md)

<a id="list-function-5"></a>
#### 5. `Microsoft.Migrate/migrateProjects`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · effort ≈ 1 h
- **Bicep api-versions:** 2026-06-01-preview, 2026-08-01-preview
- **Problem:** Bicep function `fetchSASUri` on `Microsoft.Migrate/migrateProjects`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Declare the POST on `Microsoft.Migrate/migrateProjects`'s `@armResourceOperations` interface with `ArmResourceActionSync<>` (or `@armResourceAction`) so it becomes a resource action.
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/fetchSASUri` — `fetchSasUri` ([Microsoft.Migrate/Waves/routes.tsp:83](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.Migrate/Waves/routes.tsp#L83)), resolved as **not in resolver output**
- **Bicep:** [migrate_11/microsoft.migrate/2026-06-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/migrate_11/microsoft.migrate/2026-06-01-preview/types.md) · [migrate_11/microsoft.migrate/2026-08-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/migrate_11/microsoft.migrate/2026-08-01-preview/types.md)

<a id="list-function-6"></a>
#### 6. `Microsoft.Migrate/migrateProjects`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · effort ≈ 1 h
- **Bicep api-versions:** 2026-06-01-preview, 2026-08-01-preview
- **Problem:** Bicep function `getWavePlans` on `Microsoft.Migrate/migrateProjects`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Declare the POST on `Microsoft.Migrate/migrateProjects`'s `@armResourceOperations` interface with `ArmResourceActionSync<>` (or `@armResourceAction`) so it becomes a resource action.
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/getWavePlans` — `getWavePlans` ([Microsoft.Migrate/Waves/routes.tsp:74](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.Migrate/Waves/routes.tsp#L74)), resolved as **not in resolver output**
- **Bicep:** [migrate_11/microsoft.migrate/2026-06-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/migrate_11/microsoft.migrate/2026-06-01-preview/types.md) · [migrate_11/microsoft.migrate/2026-08-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/migrate_11/microsoft.migrate/2026-08-01-preview/types.md)

<a id="list-function-7"></a>
#### 7. `Microsoft.Migrate/migrateProjects`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · effort ≈ 1 h
- **Bicep api-versions:** 2026-06-01-preview, 2026-08-01-preview
- **Problem:** Bicep function `importWavePlan` on `Microsoft.Migrate/migrateProjects`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Declare the POST on `Microsoft.Migrate/migrateProjects`'s `@armResourceOperations` interface with `ArmResourceActionSync<>` (or `@armResourceAction`) so it becomes a resource action.
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/importWavePlan` — `importWavePlan` ([Microsoft.Migrate/Waves/routes.tsp:92](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.Migrate/Waves/routes.tsp#L92)), resolved as **not in resolver output**
- **Bicep:** [migrate_11/microsoft.migrate/2026-06-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/migrate_11/microsoft.migrate/2026-06-01-preview/types.md) · [migrate_11/microsoft.migrate/2026-08-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/migrate_11/microsoft.migrate/2026-08-01-preview/types.md)
