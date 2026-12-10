# extendedlocation › Microsoft.ExtendedLocation/CustomLocations

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/extendedlocation/resource-manager/Microsoft.ExtendedLocation/CustomLocations](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/extendedlocation/resource-manager/Microsoft.ExtendedLocation/CustomLocations)
- **Bicep folders:** `extendedlocation`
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
- **TypeSpec:** [extendedlocation/resource-manager/Microsoft.ExtendedLocation/CustomLocations](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/extendedlocation/resource-manager/Microsoft.ExtendedLocation/CustomLocations) · **Bicep folder:** [extendedlocation](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/extendedlocation)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2021-03-15-preview, 2021-08-15, 2024-09-15-preview
- **Problem:** 3/4 bicep api-versions have no TypeSpec version: 2021-03-15-preview, 2021-08-15, 2024-09-15-preview
- **Fix:** None in TypeSpec: these versions remain swagger-generated (hybrid generation).
