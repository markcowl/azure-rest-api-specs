# hybridkubernetes › Microsoft.Kubernetes/HybridKubernetes

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/hybridkubernetes/resource-manager/Microsoft.Kubernetes/HybridKubernetes](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/hybridkubernetes/resource-manager/Microsoft.Kubernetes/HybridKubernetes)
- **Bicep folders:** `hybridkubernetes_0`, `hybridkubernetes_1`
- **TypeSpec issues:** 0 (0 needing work) · **complexity:** — · **via PORO:** 0 fixed, 0 related, 0 rule gap · **Bicep-specific:** 0
- **Other issues (library, emitter, missing resources; no spec change):** 1

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Bicep api-versions not in TypeSpec](#version-not-in-typespec) | 1 | — |

<a id="version-not-in-typespec"></a>
## Bicep api-versions not in TypeSpec (1)

<a id="version-not-in-typespec-1"></a>
#### 1. Bicep api-versions not in TypeSpec

- **Fix type:** [Bicep api-versions not in TypeSpec](../fix-guide.md#version-not-in-typespec) · size —
- **TypeSpec:** [hybridkubernetes/resource-manager/Microsoft.Kubernetes/HybridKubernetes](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/hybridkubernetes/resource-manager/Microsoft.Kubernetes/HybridKubernetes) · **Bicep folder:** [hybridkubernetes_0](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/hybridkubernetes_0)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2020-01-01-preview, 2021-03-01, 2021-04-01-preview, 2021-10-01, 2022-05-01-preview, 2022-10-01-preview, 2023-11-01-preview, 2024-01-01, 2024-02-01-preview, 2024-06-01-preview, 2024-07-01-preview, 2024-07-15-preview
- **Problem:** 12/17 bicep api-versions have no TypeSpec version: 2020-01-01-preview, 2021-03-01, 2021-04-01-preview, 2021-10-01, 2022-05-01-preview, 2022-10-01-preview, 2023-11-01-preview, 2024-01-01, 2024-02-01-preview, 2024-06-01-preview, 2024-07-01-preview, 2024-07-15-preview
- **Fix:** None in TypeSpec: these versions remain swagger-generated (hybrid generation).
