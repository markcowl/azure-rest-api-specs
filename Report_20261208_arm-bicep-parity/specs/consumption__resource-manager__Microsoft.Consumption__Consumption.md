# consumption › Microsoft.Consumption/Consumption

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/consumption/resource-manager/Microsoft.Consumption/Consumption](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/consumption/resource-manager/Microsoft.Consumption/Consumption)
- **Bicep folders:** `consumption`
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
- **TypeSpec:** [consumption/resource-manager/Microsoft.Consumption/Consumption](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/consumption/resource-manager/Microsoft.Consumption/Consumption) · **Bicep folder:** [consumption](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/consumption)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2017-12-30-preview, 2018-01-31, 2018-03-31, 2018-05-31, 2018-06-30, 2018-08-31, 2018-10-01, 2018-11-01-preview, 2019-01-01, 2019-04-01-preview, 2019-05-01, 2019-05-01-preview, 2019-06-01, 2019-10-01, 2019-11-01, 2021-05-01, 2021-10-01, 2022-09-01, 2023-03-01, 2023-05-01, 2023-11-01
- **Problem:** 21/23 bicep api-versions have no TypeSpec version: 2017-12-30-preview, 2018-01-31, 2018-03-31, 2018-05-31, 2018-06-30, 2018-08-31, 2018-10-01, 2018-11-01-preview, 2019-01-01, 2019-04-01-preview, 2019-05-01, 2019-05-01-preview, 2019-06-01, 2019-10-01, 2019-11-01, 2021-05-01, 2021-10-01, 2022-09-01, 2023-03-01, 2023-05-01, 2023-11-01
- **Fix:** None in TypeSpec: these versions remain swagger-generated (hybrid generation).
