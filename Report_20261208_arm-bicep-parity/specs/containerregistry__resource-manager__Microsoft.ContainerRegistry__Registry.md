# containerregistry › Microsoft.ContainerRegistry/Registry

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/containerregistry/resource-manager/Microsoft.ContainerRegistry/Registry](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/containerregistry/resource-manager/Microsoft.ContainerRegistry/Registry)
- **Bicep folders:** `containerregistry_0`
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
- **TypeSpec:** [containerregistry/resource-manager/Microsoft.ContainerRegistry/Registry](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/containerregistry/resource-manager/Microsoft.ContainerRegistry/Registry) · **Bicep folder:** [containerregistry_0](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/containerregistry_0)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2017-03-01, 2017-10-01, 2019-05-01, 2019-05-01-preview, 2019-12-01-preview, 2020-11-01-preview, 2021-06-01-preview, 2021-08-01-preview, 2021-09-01, 2021-12-01-preview, 2022-02-01-preview, 2022-12-01, 2023-01-01-preview, 2023-06-01-preview, 2023-07-01, 2023-08-01-preview, 2023-11-01-preview, 2024-11-01-preview, 2025-03-01-preview, 2025-04-01, 2025-05-01-preview, 2025-06-01-preview, 2026-01-01-preview, 2026-03-01-preview, 2026-09-01-preview
- **Problem:** 25/28 bicep api-versions have no TypeSpec version: 2017-03-01, 2017-10-01, 2019-05-01, 2019-05-01-preview, 2019-12-01-preview, 2020-11-01-preview, 2021-06-01-preview, 2021-08-01-preview, 2021-09-01, 2021-12-01-preview, 2022-02-01-preview, 2022-12-01, 2023-01-01-preview, 2023-06-01-preview, 2023-07-01, 2023-08-01-preview, 2023-11-01-preview, 2024-11-01-preview, 2025-03-01-preview, 2025-04-01, 2025-05-01-preview, 2025-06-01-preview, 2026-01-01-preview, 2026-03-01-preview, 2026-09-01-preview
- **Fix:** None in TypeSpec: these versions remain swagger-generated (hybrid generation).
