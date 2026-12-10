# migrate › Microsoft.Migrate/AssessmentProjects

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/migrate/resource-manager/Microsoft.Migrate/AssessmentProjects](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.Migrate/AssessmentProjects)
- **Bicep folders:** `migrate_1`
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
- **TypeSpec:** [migrate/resource-manager/Microsoft.Migrate/AssessmentProjects](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/migrate/resource-manager/Microsoft.Migrate/AssessmentProjects) · **Bicep folder:** [migrate_1](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/migrate_1)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2017-11-11-preview, 2018-02-02, 2019-10-01, 2023-03-15, 2023-04-01-preview, 2023-05-01-preview, 2023-09-09-preview, 2024-01-01-preview, 2024-01-15
- **Problem:** 9/10 bicep api-versions have no TypeSpec version: 2017-11-11-preview, 2018-02-02, 2019-10-01, 2023-03-15, 2023-04-01-preview, 2023-05-01-preview, 2023-09-09-preview, 2024-01-01-preview, 2024-01-15
- **Fix:** None in TypeSpec: these versions remain swagger-generated (hybrid generation).
