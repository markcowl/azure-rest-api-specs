# cost-management › Microsoft.CostManagement/CostManagement

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement)
- **Bicep folders:** `cost-management_0`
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
- **TypeSpec:** [cost-management/resource-manager/Microsoft.CostManagement/CostManagement](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement) · **Bicep folder:** [cost-management_0](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/cost-management_0)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2018-05-31, 2018-08-01-preview, 2018-12-01-preview, 2019-01-01, 2019-03-01-preview, 2019-04-01-preview, 2019-09-01, 2019-10-01, 2019-11-01, 2020-03-01-preview, 2020-06-01, 2020-12-01-preview, 2021-01-01, 2021-10-01, 2022-02-01-preview, 2022-04-01-preview, 2022-05-01, 2022-06-01-preview, 2022-08-01-preview, 2022-10-01, 2022-10-01-preview, 2022-10-05-preview, 2023-03-01, 2023-04-01-preview, 2023-07-01-preview, 2023-08-01, 2023-09-01, 2023-11-01, 2024-08-01, 2024-10-01-preview
- **Problem:** 30/32 bicep api-versions have no TypeSpec version: 2018-05-31, 2018-08-01-preview, 2018-12-01-preview, 2019-01-01, 2019-03-01-preview, 2019-04-01-preview, 2019-09-01, 2019-10-01, 2019-11-01, 2020-03-01-preview, 2020-06-01, 2020-12-01-preview, 2021-01-01, 2021-10-01, 2022-02-01-preview, 2022-04-01-preview, 2022-05-01, 2022-06-01-preview, 2022-08-01-preview, 2022-10-01, 2022-10-01-preview, 2022-10-05-preview, 2023-03-01, 2023-04-01-preview, 2023-07-01-preview, 2023-08-01, 2023-09-01, 2023-11-01, 2024-08-01, 2024-10-01-preview
- **Fix:** None in TypeSpec: these versions remain swagger-generated (hybrid generation).
