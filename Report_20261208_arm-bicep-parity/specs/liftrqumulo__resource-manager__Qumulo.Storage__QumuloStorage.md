# liftrqumulo › Qumulo.Storage/QumuloStorage

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/liftrqumulo/resource-manager/Qumulo.Storage/QumuloStorage](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/liftrqumulo/resource-manager/Qumulo.Storage/QumuloStorage)
- **Bicep folders:** `liftrqumulo_0`, `liftrqumulo_1`
- **TypeSpec issues:** 0 (0 needing work) · **complexity:** — · **via PORO:** 0 fixed, 0 related, 0 rule gap · **Bicep-specific:** 0
- **Other issues (library, emitter, missing resources; no spec change):** 2

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [TypeSpec registers no resources: Bicep generates from swagger](#swagger-fallback) | 1 | — |
| [Bicep api-versions not in TypeSpec](#version-not-in-typespec) | 1 | — |

<a id="swagger-fallback"></a>
## TypeSpec registers no resources: Bicep generates from swagger (1)

<a id="swagger-fallback-1"></a>
#### 1. TypeSpec registers no resources: Bicep generates from swagger

- **Fix type:** [TypeSpec registers no resources: Bicep generates from swagger](../fix-guide.md#swagger-fallback) · size —
- **TypeSpec:** [liftrqumulo/resource-manager/Qumulo.Storage/QumuloStorage](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/liftrqumulo/resource-manager/Qumulo.Storage/QumuloStorage) · [Qumulo.Storage/QumuloStorage/main.tsp:70](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/liftrqumulo/resource-manager/Qumulo.Storage/QumuloStorage/main.tsp#L70) · **Bicep folder:** [liftrqumulo_0](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/liftrqumulo_0)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2024-06-19, 2025-10-01-preview, 2026-02-17-preview, 2026-04-16
- **Problem:** TypeSpec registers no resources, so resolveArmResources returns nothing for the 7 Bicep resource types in this folder.
- **Fix:** None required for Bicep: when a TypeSpec project registers no resources, Bicep keeps generating from the swagger. To move it to metadata-based generation later, register each resource (fix the related provider-or-resource-operation violations).
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Qumulo.Storage/fileSystems/{fileSystemName}` — `get` ([Qumulo.Storage/QumuloStorage/main.tsp:70](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/liftrqumulo/resource-manager/Qumulo.Storage/QumuloStorage/main.tsp#L70)), resolved as **not in resolver output**
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Qumulo.Storage/fileSystems/{fileSystemName}` — `createOrUpdate` ([Qumulo.Storage/QumuloStorage/main.tsp:77](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/liftrqumulo/resource-manager/Qumulo.Storage/QumuloStorage/main.tsp#L77)), resolved as **not in resolver output**
  - PATCH `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Qumulo.Storage/fileSystems/{fileSystemName}` — `update` ([Qumulo.Storage/QumuloStorage/main.tsp:89](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/liftrqumulo/resource-manager/Qumulo.Storage/QumuloStorage/main.tsp#L89)), resolved as **not in resolver output**
  - DELETE `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Qumulo.Storage/fileSystems/{fileSystemName}` — `delete` ([Qumulo.Storage/QumuloStorage/main.tsp:96](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/liftrqumulo/resource-manager/Qumulo.Storage/QumuloStorage/main.tsp#L96)), resolved as **not in resolver output**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Qumulo.Storage/fileSystems` — `listByResourceGroup` ([Qumulo.Storage/QumuloStorage/main.tsp:107](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/liftrqumulo/resource-manager/Qumulo.Storage/QumuloStorage/main.tsp#L107)), resolved as **not in resolver output**
  - GET `/subscriptions/{subscriptionId}/providers/Qumulo.Storage/fileSystems` — `listBySubscription` ([Qumulo.Storage/QumuloStorage/main.tsp:114](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/liftrqumulo/resource-manager/Qumulo.Storage/QumuloStorage/main.tsp#L114)), resolved as **not in resolver output**
- **Bicep:** [liftrqumulo_0/qumulo.storage/2024-06-19](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/liftrqumulo_0/qumulo.storage/2024-06-19/types.md) · [liftrqumulo_0/qumulo.storage/2025-10-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/liftrqumulo_0/qumulo.storage/2025-10-01-preview/types.md) · [liftrqumulo_0/qumulo.storage/2026-02-17-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/liftrqumulo_0/qumulo.storage/2026-02-17-preview/types.md) · [liftrqumulo_0/qumulo.storage/2026-04-16](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/liftrqumulo_0/qumulo.storage/2026-04-16/types.md)

<a id="version-not-in-typespec"></a>
## Bicep api-versions not in TypeSpec (1)

<a id="version-not-in-typespec-2"></a>
#### 2. Bicep api-versions not in TypeSpec

- **Fix type:** [Bicep api-versions not in TypeSpec](../fix-guide.md#version-not-in-typespec) · size —
- **TypeSpec:** [liftrqumulo/resource-manager/Qumulo.Storage/QumuloStorage](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/liftrqumulo/resource-manager/Qumulo.Storage/QumuloStorage) · **Bicep folder:** [liftrqumulo_0](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/liftrqumulo_0)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2022-06-27-preview, 2022-10-12, 2022-10-12-preview
- **Problem:** 3/7 bicep api-versions have no TypeSpec version: 2022-06-27-preview, 2022-10-12, 2022-10-12-preview
- **Fix:** None in TypeSpec: these versions remain swagger-generated (hybrid generation).
