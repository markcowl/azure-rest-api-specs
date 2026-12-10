# batch › Microsoft.Batch/Batch

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/batch/resource-manager/Microsoft.Batch/Batch](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/batch/resource-manager/Microsoft.Batch/Batch)
- **Bicep folders:** `batch`
- **TypeSpec issues:** 1 (1 needing work) · **complexity:** 🟢 simple · **via PORO:** 0 fixed, 0 related, 0 rule gap · **Bicep-specific:** 1
- **Other issues (library, emitter, missing resources; no spec change):** 1

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [list* function not a resource action](#list-function) | 1 | 🟢 simple |
| [Bicep api-versions not in TypeSpec](#version-not-in-typespec) | 1 | — |

<a id="list-function"></a>
## list* function not a resource action (1)

<a id="list-function-1"></a>
#### 1. `Microsoft.Batch/batchAccounts/networkSecurityPerimeterConfigurations`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · size 🟢 simple
- **TypeSpec:** [batch/resource-manager/Microsoft.Batch/Batch](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/batch/resource-manager/Microsoft.Batch/Batch) · [Microsoft.Batch/Batch/NetworkSecurityPerimeterConfiguration.tsp:51](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/batch/resource-manager/Microsoft.Batch/Batch/NetworkSecurityPerimeterConfiguration.tsp#L51) · **Bicep folder:** [batch](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/batch)
- **Verdict:** TypeSpec encoding (API-neutral) — Operation has no ARM operation decorator · cause: Operation has no ARM operation decorator (PORO `no-operation-decorator` (#5842))
  - POST `Microsoft.Batch/batchAccounts/{accountName}/networkSecurityPerimeterConfigurations/{networkSecurityPerimeterConfigurationName}/reconcile` (`reconcileConfiguration`) has no ARM operation decorator although its interface is `@armResourceOperations`.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2024-07-01, 2025-06-01, 2026-10-01
- **Problem:** Bicep function `reconcile` on `Microsoft.Batch/batchAccounts/networkSecurityPerimeterConfigurations`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Declare the POST on `Microsoft.Batch/batchAccounts/networkSecurityPerimeterConfigurations`'s `@armResourceOperations` interface with `ArmResourceActionSync<>` (or `@armResourceAction`) so it becomes a resource action.
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Batch/batchAccounts/{accountName}/networkSecurityPerimeterConfigurations/{networkSecurityPerimeterConfigurationName}/reconcile` — `reconcileConfiguration` ([Microsoft.Batch/Batch/NetworkSecurityPerimeterConfiguration.tsp:51](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/batch/resource-manager/Microsoft.Batch/Batch/NetworkSecurityPerimeterConfiguration.tsp#L51)), resolved as **not in resolver output**
- **Bicep:** [batch/microsoft.batch/2024-07-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/batch/microsoft.batch/2024-07-01/types.md) · [batch/microsoft.batch/2025-06-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/batch/microsoft.batch/2025-06-01/types.md) · [batch/microsoft.batch/2026-10-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/batch/microsoft.batch/2026-10-01/types.md)

<a id="version-not-in-typespec"></a>
## Bicep api-versions not in TypeSpec (1)

<a id="version-not-in-typespec-2"></a>
#### 2. Bicep api-versions not in TypeSpec

- **Fix type:** [Bicep api-versions not in TypeSpec](../fix-guide.md#version-not-in-typespec) · size —
- **TypeSpec:** [batch/resource-manager/Microsoft.Batch/Batch](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/batch/resource-manager/Microsoft.Batch/Batch) · **Bicep folder:** [batch](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/batch)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2015-12-01, 2017-01-01, 2017-05-01, 2017-09-01, 2018-12-01, 2019-04-01, 2019-08-01, 2020-03-01, 2020-05-01, 2020-09-01, 2021-01-01, 2021-06-01, 2022-01-01, 2022-06-01, 2022-10-01, 2023-05-01, 2023-11-01, 2024-02-01
- **Problem:** 18/21 bicep api-versions have no TypeSpec version: 2015-12-01, 2017-01-01, 2017-05-01, 2017-09-01, 2018-12-01, 2019-04-01, 2019-08-01, 2020-03-01, 2020-05-01, 2020-09-01, 2021-01-01, 2021-06-01, 2022-01-01, 2022-06-01, 2022-10-01, 2023-05-01, 2023-11-01, 2024-02-01
- **Fix:** None in TypeSpec: these versions remain swagger-generated (hybrid generation).
