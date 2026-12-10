# elastic › Microsoft.Elastic/Elastic

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/elastic/resource-manager/Microsoft.Elastic/Elastic](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/elastic/resource-manager/Microsoft.Elastic/Elastic)
- **Bicep folders:** `elastic_0`, `elastic_1`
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
- **TypeSpec:** [elastic/resource-manager/Microsoft.Elastic/Elastic](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/elastic/resource-manager/Microsoft.Elastic/Elastic) · **Bicep folder:** [elastic_0](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/elastic_0)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2020-07-01, 2020-07-01-preview, 2021-09-01-preview, 2021-10-01-preview, 2022-05-05-preview, 2022-07-01-preview, 2022-09-01-preview, 2023-02-01-preview, 2023-05-01-preview, 2023-06-01, 2023-06-15-preview, 2023-07-01-preview, 2023-10-01-preview, 2023-11-01-preview, 2024-01-01-preview, 2024-03-01, 2024-05-01-preview, 2024-06-15-preview, 2024-10-01-preview, 2025-01-15-preview
- **Problem:** 20/22 bicep api-versions have no TypeSpec version: 2020-07-01, 2020-07-01-preview, 2021-09-01-preview, 2021-10-01-preview, 2022-05-05-preview, 2022-07-01-preview, 2022-09-01-preview, 2023-02-01-preview, 2023-05-01-preview, 2023-06-01, 2023-06-15-preview, 2023-07-01-preview, 2023-10-01-preview, 2023-11-01-preview, 2024-01-01-preview, 2024-03-01, 2024-05-01-preview, 2024-06-15-preview, 2024-10-01-preview, 2025-01-15-preview
- **Fix:** None in TypeSpec: these versions remain swagger-generated (hybrid generation).
