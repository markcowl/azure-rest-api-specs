# postgresql › Microsoft.DBforPostgreSQL/PostgreSql

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/postgresql/resource-manager/Microsoft.DBforPostgreSQL/PostgreSql](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/postgresql/resource-manager/Microsoft.DBforPostgreSQL/PostgreSql)
- **Bicep folders:** `postgresql`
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
- **TypeSpec:** [postgresql/resource-manager/Microsoft.DBforPostgreSQL/PostgreSql](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/postgresql/resource-manager/Microsoft.DBforPostgreSQL/PostgreSql) · **Bicep folder:** [postgresql](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/postgresql)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2017-12-01, 2017-12-01-preview, 2018-06-01, 2020-01-01, 2020-02-14-preview, 2020-11-05-preview, 2021-06-01, 2021-06-01-preview, 2022-01-20-preview, 2022-03-08-preview, 2022-05-01-preview, 2022-12-01, 2023-03-01-preview, 2023-06-01-preview, 2023-12-01-preview, 2024-03-01-preview, 2024-08-01, 2024-11-01-preview, 2025-01-01-preview, 2025-06-01-preview
- **Problem:** 20/25 bicep api-versions have no TypeSpec version: 2017-12-01, 2017-12-01-preview, 2018-06-01, 2020-01-01, 2020-02-14-preview, 2020-11-05-preview, 2021-06-01, 2021-06-01-preview, 2022-01-20-preview, 2022-03-08-preview, 2022-05-01-preview, 2022-12-01, 2023-03-01-preview, 2023-06-01-preview, 2023-12-01-preview, 2024-03-01-preview, 2024-08-01, 2024-11-01-preview, 2025-01-01-preview, 2025-06-01-preview
- **Fix:** None in TypeSpec: these versions remain swagger-generated (hybrid generation).
