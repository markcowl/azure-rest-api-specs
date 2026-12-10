# containerservice › Microsoft.ContainerService/aks

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/containerservice/resource-manager/Microsoft.ContainerService/aks](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/containerservice/resource-manager/Microsoft.ContainerService/aks)
- **Bicep folders:** `containerservice_1`
- **TypeSpec issues:** 1 (1 needing work) · **complexity:** 🟡 moderate · **via PORO:** 0 fixed, 0 related, 0 rule gap · **Bicep-specific:** 1

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Action attached to an ancestor resource (path has an unmodeled resource)](#generator-function-owner) | 1 | 🟡 moderate |

<a id="generator-function-owner"></a>
## Action attached to an ancestor resource (path has an unmodeled resource) (1)

<a id="generator-function-owner-1"></a>
#### 1. `Microsoft.ContainerService/managedClusters/accessProfiles`

- **Fix type:** [Action attached to an ancestor resource (path has an unmodeled resource)](../fix-guide.md#generator-function-owner) · size 🟡 moderate
- **Verdict:** TypeSpec encoding (API-neutral) — The action is attached to an ancestor resource; Bicep attaches it to the type parsed from the action path, which TypeSpec does not model as a resource. · cause: Action path has resource segments between the decorated resource and the action (proposed: action-path-matches-resource)
  - POST `Microsoft.ContainerService/managedClusters/{resourceName}/accessProfiles/{roleName}/listCredential` is an action on `ManagedCluster` (`Microsoft.ContainerService/managedClusters/{resourceName}`), but the action path has extra segments `/accessProfiles/{roleName}` that are not modeled as a resource.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2025-10-01, 2026-01-01, 2026-02-01, 2026-03-01, 2026-04-01, 2026-05-01, 2026-06-01, 2026-07-01, 2026-08-01, 2026-09-01, 2026-09-02-preview
- **Problem:** Bicep function `listCredential` on `Microsoft.ContainerService/managedClusters/accessProfiles`: the POST exists in TypeSpec but is an action on `Microsoft.ContainerService/managedClusters`.
- **Fix:** Generator mapping: attach Bicep functions to the type parsed from the action's path (`Microsoft.ContainerService/managedClusters/accessProfiles`, not a Bicep resource), not to the resource whose interface declares the action (`Microsoft.ContainerService/managedClusters`).
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/accessProfiles/{roleName}/listCredential` — `getAccessProfile` ([Microsoft.ContainerService/aks/ManagedCluster.tsp:367](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/containerservice/resource-manager/Microsoft.ContainerService/aks/ManagedCluster.tsp#L367)), resolved as `Microsoft.ContainerService/managedClusters`
- **Bicep:** [containerservice_1/microsoft.containerservice/2025-10-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/containerservice_1/microsoft.containerservice/2025-10-01/types.md) · [containerservice_1/microsoft.containerservice/2026-01-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/containerservice_1/microsoft.containerservice/2026-01-01/types.md) · [containerservice_1/microsoft.containerservice/2026-02-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/containerservice_1/microsoft.containerservice/2026-02-01/types.md) · [containerservice_1/microsoft.containerservice/2026-03-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/containerservice_1/microsoft.containerservice/2026-03-01/types.md) · [containerservice_1/microsoft.containerservice/2026-04-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/containerservice_1/microsoft.containerservice/2026-04-01/types.md) · [containerservice_1/microsoft.containerservice/2026-05-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/containerservice_1/microsoft.containerservice/2026-05-01/types.md) · [containerservice_1/microsoft.containerservice/2026-06-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/containerservice_1/microsoft.containerservice/2026-06-01/types.md) · [containerservice_1/microsoft.containerservice/2026-07-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/containerservice_1/microsoft.containerservice/2026-07-01/types.md) · [containerservice_1/microsoft.containerservice/2026-08-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/containerservice_1/microsoft.containerservice/2026-08-01/types.md) · [containerservice_1/microsoft.containerservice/2026-09-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/containerservice_1/microsoft.containerservice/2026-09-01/types.md) · [containerservice_1/microsoft.containerservice/2026-09-02-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/containerservice_1/microsoft.containerservice/2026-09-02-preview/types.md)
