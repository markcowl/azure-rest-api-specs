# mysql › Microsoft.DBforMySQL/FlexibleServers

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/mysql/resource-manager/Microsoft.DBforMySQL/FlexibleServers](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/mysql/resource-manager/Microsoft.DBforMySQL/FlexibleServers)
- **Bicep folders:** `mysql_0`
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
- **TypeSpec:** [mysql/resource-manager/Microsoft.DBforMySQL/FlexibleServers](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/mysql/resource-manager/Microsoft.DBforMySQL/FlexibleServers) · **Bicep folder:** [mysql_0](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/mysql_0)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2020-07-01-preview, 2021-05-01, 2021-05-01-preview, 2021-12-01-preview, 2022-01-01, 2022-09-30-preview, 2023-06-01-preview, 2023-06-30, 2023-10-01-preview, 2023-12-01-preview, 2023-12-30, 2024-02-01-preview, 2024-06-01-preview, 2024-10-01-preview
- **Problem:** 14/18 bicep api-versions have no TypeSpec version: 2020-07-01-preview, 2021-05-01, 2021-05-01-preview, 2021-12-01-preview, 2022-01-01, 2022-09-30-preview, 2023-06-01-preview, 2023-06-30, 2023-10-01-preview, 2023-12-01-preview, 2023-12-30, 2024-02-01-preview, 2024-06-01-preview, 2024-10-01-preview
- **Fix:** None in TypeSpec: these versions remain swagger-generated (hybrid generation).
