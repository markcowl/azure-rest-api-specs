# migrate › Microsoft.Migrate/Waves

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/migrate/resource-manager/Microsoft.Migrate/Waves](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.Migrate/Waves)
- **Bicep folders:** `migrate_11`
- **TypeSpec issues:** 7 (7 needing work) · **complexity:** 🟢 simple · **via PORO:** 0 fixed, 0 related, 0 rule gap · **Bicep-specific:** 7

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [list* function not a resource action](#list-function) | 7 | 🟢 simple |

<a id="list-function"></a>
## list* function not a resource action (7)

<a id="list-function-1"></a>
#### 1. `Microsoft.Migrate/migrateProjects`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · size 🟢 simple
- **TypeSpec:** [migrate/resource-manager/Microsoft.Migrate/Waves](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.Migrate/Waves) · [Microsoft.Migrate/Waves/routes.tsp:188](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.Migrate/Waves/routes.tsp#L188) · **Bicep folder:** [migrate_11](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/migrate_11)
- **Verdict:** resolveArmResources bug (correct encoding) — Correctly encoded actions on a registered resource with no read operation in the project are dropped by resolveArmResources. · **needs consultation:** Library fixes (typespec-azure-resource-manager) · tracked in [Azure/typespec-azure#6315](https://github.com/Azure/typespec-azure/issues/6315)
  - POST `Microsoft.Migrate/migrateProjects/{projectName}/taskSummary` is a correctly decorated action on registered resource `MigrateProject`, which has no read operation in this project; resolveArmResources drops the resource and its actions.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2025-03-30-preview, 2025-12-01-preview, 2026-02-01-preview, 2026-06-01-preview, 2026-08-01-preview
- **Problem:** Bicep function `taskSummary` on `Microsoft.Migrate/migrateProjects`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Declare the POST on `Microsoft.Migrate/migrateProjects`'s `@armResourceOperations` interface with `ArmResourceActionSync<>` (or `@armResourceAction`) so it becomes a resource action.
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/taskSummary` — `getSummary` ([Microsoft.Migrate/Waves/routes.tsp:188](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.Migrate/Waves/routes.tsp#L188)), resolved as **not in resolver output**
- **Bicep:** [migrate_11/microsoft.migrate/2025-03-30-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/migrate_11/microsoft.migrate/2025-03-30-preview/types.md) · [migrate_11/microsoft.migrate/2025-12-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/migrate_11/microsoft.migrate/2025-12-01-preview/types.md) · [migrate_11/microsoft.migrate/2026-02-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/migrate_11/microsoft.migrate/2026-02-01-preview/types.md) · [migrate_11/microsoft.migrate/2026-06-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/migrate_11/microsoft.migrate/2026-06-01-preview/types.md) · [migrate_11/microsoft.migrate/2026-08-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/migrate_11/microsoft.migrate/2026-08-01-preview/types.md)

<a id="list-function-2"></a>
#### 2. `Microsoft.Migrate/migrateProjects`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · size 🟢 simple
- **TypeSpec:** [migrate/resource-manager/Microsoft.Migrate/Waves](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.Migrate/Waves) · [Microsoft.Migrate/Waves/routes.tsp:45](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.Migrate/Waves/routes.tsp#L45) · **Bicep folder:** [migrate_11](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/migrate_11)
- **Verdict:** resolveArmResources bug (correct encoding) — Correctly encoded actions on a registered resource with no read operation in the project are dropped by resolveArmResources. · **needs consultation:** Library fixes (typespec-azure-resource-manager) · tracked in [Azure/typespec-azure#6315](https://github.com/Azure/typespec-azure/issues/6315)
  - POST `Microsoft.Migrate/migrateProjects/{projectName}/generateWavePlan` is a correctly decorated action on registered resource `MigrateProject`, which has no read operation in this project; resolveArmResources drops the resource and its actions.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2025-12-01-preview, 2026-02-01-preview, 2026-06-01-preview, 2026-08-01-preview
- **Problem:** Bicep function `generateWavePlan` on `Microsoft.Migrate/migrateProjects`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Declare the POST on `Microsoft.Migrate/migrateProjects`'s `@armResourceOperations` interface with `ArmResourceActionSync<>` (or `@armResourceAction`) so it becomes a resource action.
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/generateWavePlan` — `generateWavePlan` ([Microsoft.Migrate/Waves/routes.tsp:45](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.Migrate/Waves/routes.tsp#L45)), resolved as **not in resolver output**
- **Bicep:** [migrate_11/microsoft.migrate/2025-12-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/migrate_11/microsoft.migrate/2025-12-01-preview/types.md) · [migrate_11/microsoft.migrate/2026-02-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/migrate_11/microsoft.migrate/2026-02-01-preview/types.md) · [migrate_11/microsoft.migrate/2026-06-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/migrate_11/microsoft.migrate/2026-06-01-preview/types.md) · [migrate_11/microsoft.migrate/2026-08-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/migrate_11/microsoft.migrate/2026-08-01-preview/types.md)

<a id="list-function-3"></a>
#### 3. `Microsoft.Migrate/migrateProjects`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · size 🟢 simple
- **TypeSpec:** [migrate/resource-manager/Microsoft.Migrate/Waves](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.Migrate/Waves) · [Microsoft.Migrate/Waves/routes.tsp:55](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.Migrate/Waves/routes.tsp#L55) · **Bicep folder:** [migrate_11](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/migrate_11)
- **Verdict:** resolveArmResources bug (correct encoding) — Correctly encoded actions on a registered resource with no read operation in the project are dropped by resolveArmResources. · **needs consultation:** Library fixes (typespec-azure-resource-manager) · tracked in [Azure/typespec-azure#6315](https://github.com/Azure/typespec-azure/issues/6315)
  - POST `Microsoft.Migrate/migrateProjects/{projectName}/refreshEntities` is a correctly decorated action on registered resource `MigrateProject`, which has no read operation in this project; resolveArmResources drops the resource and its actions.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2026-02-01-preview, 2026-06-01-preview, 2026-08-01-preview
- **Problem:** Bicep function `refreshEntities` on `Microsoft.Migrate/migrateProjects`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Declare the POST on `Microsoft.Migrate/migrateProjects`'s `@armResourceOperations` interface with `ArmResourceActionSync<>` (or `@armResourceAction`) so it becomes a resource action.
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/refreshEntities` — `refreshEntities` ([Microsoft.Migrate/Waves/routes.tsp:55](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.Migrate/Waves/routes.tsp#L55)), resolved as **not in resolver output**
- **Bicep:** [migrate_11/microsoft.migrate/2026-02-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/migrate_11/microsoft.migrate/2026-02-01-preview/types.md) · [migrate_11/microsoft.migrate/2026-06-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/migrate_11/microsoft.migrate/2026-06-01-preview/types.md) · [migrate_11/microsoft.migrate/2026-08-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/migrate_11/microsoft.migrate/2026-08-01-preview/types.md)

<a id="list-function-4"></a>
#### 4. `Microsoft.Migrate/migrateProjects`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · size 🟢 simple
- **TypeSpec:** [migrate/resource-manager/Microsoft.Migrate/Waves](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.Migrate/Waves) · [Microsoft.Migrate/Waves/routes.tsp:64](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.Migrate/Waves/routes.tsp#L64) · **Bicep folder:** [migrate_11](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/migrate_11)
- **Verdict:** resolveArmResources bug (correct encoding) — Correctly encoded actions on a registered resource with no read operation in the project are dropped by resolveArmResources. · **needs consultation:** Library fixes (typespec-azure-resource-manager) · tracked in [Azure/typespec-azure#6315](https://github.com/Azure/typespec-azure/issues/6315)
  - POST `Microsoft.Migrate/migrateProjects/{projectName}/createWavesFromPlan` is a correctly decorated action on registered resource `MigrateProject`, which has no read operation in this project; resolveArmResources drops the resource and its actions.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2026-06-01-preview, 2026-08-01-preview
- **Problem:** Bicep function `createWavesFromPlan` on `Microsoft.Migrate/migrateProjects`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Declare the POST on `Microsoft.Migrate/migrateProjects`'s `@armResourceOperations` interface with `ArmResourceActionSync<>` (or `@armResourceAction`) so it becomes a resource action.
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/createWavesFromPlan` — `createWavesFromPlan` ([Microsoft.Migrate/Waves/routes.tsp:64](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.Migrate/Waves/routes.tsp#L64)), resolved as **not in resolver output**
- **Bicep:** [migrate_11/microsoft.migrate/2026-06-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/migrate_11/microsoft.migrate/2026-06-01-preview/types.md) · [migrate_11/microsoft.migrate/2026-08-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/migrate_11/microsoft.migrate/2026-08-01-preview/types.md)

<a id="list-function-5"></a>
#### 5. `Microsoft.Migrate/migrateProjects`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · size 🟢 simple
- **TypeSpec:** [migrate/resource-manager/Microsoft.Migrate/Waves](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.Migrate/Waves) · [Microsoft.Migrate/Waves/routes.tsp:83](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.Migrate/Waves/routes.tsp#L83) · **Bicep folder:** [migrate_11](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/migrate_11)
- **Verdict:** resolveArmResources bug (correct encoding) — Correctly encoded actions on a registered resource with no read operation in the project are dropped by resolveArmResources. · **needs consultation:** Library fixes (typespec-azure-resource-manager) · tracked in [Azure/typespec-azure#6315](https://github.com/Azure/typespec-azure/issues/6315)
  - POST `Microsoft.Migrate/migrateProjects/{projectName}/fetchSASUri` is a correctly decorated action on registered resource `MigrateProject`, which has no read operation in this project; resolveArmResources drops the resource and its actions.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2026-06-01-preview, 2026-08-01-preview
- **Problem:** Bicep function `fetchSASUri` on `Microsoft.Migrate/migrateProjects`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Declare the POST on `Microsoft.Migrate/migrateProjects`'s `@armResourceOperations` interface with `ArmResourceActionSync<>` (or `@armResourceAction`) so it becomes a resource action.
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/fetchSASUri` — `fetchSasUri` ([Microsoft.Migrate/Waves/routes.tsp:83](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.Migrate/Waves/routes.tsp#L83)), resolved as **not in resolver output**
- **Bicep:** [migrate_11/microsoft.migrate/2026-06-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/migrate_11/microsoft.migrate/2026-06-01-preview/types.md) · [migrate_11/microsoft.migrate/2026-08-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/migrate_11/microsoft.migrate/2026-08-01-preview/types.md)

<a id="list-function-6"></a>
#### 6. `Microsoft.Migrate/migrateProjects`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · size 🟢 simple
- **TypeSpec:** [migrate/resource-manager/Microsoft.Migrate/Waves](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.Migrate/Waves) · [Microsoft.Migrate/Waves/routes.tsp:74](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.Migrate/Waves/routes.tsp#L74) · **Bicep folder:** [migrate_11](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/migrate_11)
- **Verdict:** resolveArmResources bug (correct encoding) — Correctly encoded actions on a registered resource with no read operation in the project are dropped by resolveArmResources. · **needs consultation:** Library fixes (typespec-azure-resource-manager) · tracked in [Azure/typespec-azure#6315](https://github.com/Azure/typespec-azure/issues/6315)
  - POST `Microsoft.Migrate/migrateProjects/{projectName}/getWavePlans` is a correctly decorated action on registered resource `MigrateProject`, which has no read operation in this project; resolveArmResources drops the resource and its actions.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2026-06-01-preview, 2026-08-01-preview
- **Problem:** Bicep function `getWavePlans` on `Microsoft.Migrate/migrateProjects`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Declare the POST on `Microsoft.Migrate/migrateProjects`'s `@armResourceOperations` interface with `ArmResourceActionSync<>` (or `@armResourceAction`) so it becomes a resource action.
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/getWavePlans` — `getWavePlans` ([Microsoft.Migrate/Waves/routes.tsp:74](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.Migrate/Waves/routes.tsp#L74)), resolved as **not in resolver output**
- **Bicep:** [migrate_11/microsoft.migrate/2026-06-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/migrate_11/microsoft.migrate/2026-06-01-preview/types.md) · [migrate_11/microsoft.migrate/2026-08-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/migrate_11/microsoft.migrate/2026-08-01-preview/types.md)

<a id="list-function-7"></a>
#### 7. `Microsoft.Migrate/migrateProjects`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · size 🟢 simple
- **TypeSpec:** [migrate/resource-manager/Microsoft.Migrate/Waves](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.Migrate/Waves) · [Microsoft.Migrate/Waves/routes.tsp:92](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.Migrate/Waves/routes.tsp#L92) · **Bicep folder:** [migrate_11](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/migrate_11)
- **Verdict:** resolveArmResources bug (correct encoding) — Correctly encoded actions on a registered resource with no read operation in the project are dropped by resolveArmResources. · **needs consultation:** Library fixes (typespec-azure-resource-manager) · tracked in [Azure/typespec-azure#6315](https://github.com/Azure/typespec-azure/issues/6315)
  - POST `Microsoft.Migrate/migrateProjects/{projectName}/importWavePlan` is a correctly decorated action on registered resource `MigrateProject`, which has no read operation in this project; resolveArmResources drops the resource and its actions.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2026-06-01-preview, 2026-08-01-preview
- **Problem:** Bicep function `importWavePlan` on `Microsoft.Migrate/migrateProjects`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Declare the POST on `Microsoft.Migrate/migrateProjects`'s `@armResourceOperations` interface with `ArmResourceActionSync<>` (or `@armResourceAction`) so it becomes a resource action.
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/migrateProjects/{projectName}/importWavePlan` — `importWavePlan` ([Microsoft.Migrate/Waves/routes.tsp:92](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.Migrate/Waves/routes.tsp#L92)), resolved as **not in resolver output**
- **Bicep:** [migrate_11/microsoft.migrate/2026-06-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/migrate_11/microsoft.migrate/2026-06-01-preview/types.md) · [migrate_11/microsoft.migrate/2026-08-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/migrate_11/microsoft.migrate/2026-08-01-preview/types.md)
