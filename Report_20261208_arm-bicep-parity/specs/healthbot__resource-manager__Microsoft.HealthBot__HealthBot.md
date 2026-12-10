# healthbot › Microsoft.HealthBot/HealthBot

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/healthbot/resource-manager/Microsoft.HealthBot/HealthBot](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/healthbot/resource-manager/Microsoft.HealthBot/HealthBot)
- **Bicep folders:** `healthbot_0`, `healthbot_1`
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
- **TypeSpec:** [healthbot/resource-manager/Microsoft.HealthBot/HealthBot](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/healthbot/resource-manager/Microsoft.HealthBot/HealthBot) · **Bicep folder:** [healthbot_0](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/healthbot_0)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2020-10-20, 2020-10-20-preview, 2020-12-08, 2020-12-08-preview, 2021-06-10, 2021-08-24, 2022-08-08, 2023-05-01, 2024-02-01
- **Problem:** 9/11 bicep api-versions have no TypeSpec version: 2020-10-20, 2020-10-20-preview, 2020-12-08, 2020-12-08-preview, 2021-06-10, 2021-08-24, 2022-08-08, 2023-05-01, 2024-02-01
- **Fix:** None in TypeSpec: these versions remain swagger-generated (hybrid generation).
