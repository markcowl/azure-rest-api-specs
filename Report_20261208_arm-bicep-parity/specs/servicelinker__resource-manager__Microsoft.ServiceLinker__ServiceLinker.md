# servicelinker › Microsoft.ServiceLinker/ServiceLinker

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/servicelinker/resource-manager/Microsoft.ServiceLinker/ServiceLinker](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/servicelinker/resource-manager/Microsoft.ServiceLinker/ServiceLinker)
- **Bicep folders:** `servicelinker_0`, `servicelinker_1`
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
- **TypeSpec:** [servicelinker/resource-manager/Microsoft.ServiceLinker/ServiceLinker](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/servicelinker/resource-manager/Microsoft.ServiceLinker/ServiceLinker) · **Bicep folder:** [servicelinker_0](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/servicelinker_0)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2021-11-01-preview, 2022-01-01-preview, 2022-05-01, 2022-11-01-preview, 2023-04-01-preview, 2024-04-01
- **Problem:** 6/7 bicep api-versions have no TypeSpec version: 2021-11-01-preview, 2022-01-01-preview, 2022-05-01, 2022-11-01-preview, 2023-04-01-preview, 2024-04-01
- **Fix:** None in TypeSpec: these versions remain swagger-generated (hybrid generation).
