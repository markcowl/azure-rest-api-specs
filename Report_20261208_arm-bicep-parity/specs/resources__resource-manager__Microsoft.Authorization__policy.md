# resources › Microsoft.Authorization/policy

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/resources/resource-manager/Microsoft.Authorization/policy](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Authorization/policy)
- **Bicep folders:** `resources_1`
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
- **TypeSpec:** [resources/resource-manager/Microsoft.Authorization/policy](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Authorization/policy) · **Bicep folder:** [resources_1](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/resources_1)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2015-10-01-preview, 2016-04-01, 2016-12-01, 2017-06-01-preview, 2018-03-01, 2018-05-01, 2019-01-01, 2019-06-01, 2019-09-01, 2020-03-01, 2020-07-01-preview, 2020-09-01, 2021-06-01, 2022-06-01, 2022-07-01-preview, 2022-08-01-preview, 2023-04-01, 2024-04-01, 2024-05-01, 2024-12-01-preview, 2025-01-01
- **Problem:** 21/27 bicep api-versions have no TypeSpec version: 2015-10-01-preview, 2016-04-01, 2016-12-01, 2017-06-01-preview, 2018-03-01, 2018-05-01, 2019-01-01, 2019-06-01, 2019-09-01, 2020-03-01, 2020-07-01-preview, 2020-09-01, 2021-06-01, 2022-06-01, 2022-07-01-preview, 2022-08-01-preview, 2023-04-01, 2024-04-01, 2024-05-01, 2024-12-01-preview, 2025-01-01
- **Fix:** None in TypeSpec: these versions remain swagger-generated (hybrid generation).
