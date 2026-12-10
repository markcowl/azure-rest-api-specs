# domainservices › Microsoft.AAD/DomainServices

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/domainservices/resource-manager/Microsoft.AAD/DomainServices](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/domainservices/resource-manager/Microsoft.AAD/DomainServices)
- **Bicep folders:** `domainservices`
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
- **TypeSpec:** [domainservices/resource-manager/Microsoft.AAD/DomainServices](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/domainservices/resource-manager/Microsoft.AAD/DomainServices) · **Bicep folder:** [domainservices](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/domainservices)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2017-01-01, 2017-06-01, 2020-01-01, 2021-03-01, 2021-05-01, 2022-09-01, 2022-12-01, 2025-05-01, 2025-06-01, 2025-10-01-preview
- **Problem:** 10/11 bicep api-versions have no TypeSpec version: 2017-01-01, 2017-06-01, 2020-01-01, 2021-03-01, 2021-05-01, 2022-09-01, 2022-12-01, 2025-05-01, 2025-06-01, 2025-10-01-preview
- **Fix:** None in TypeSpec: these versions remain swagger-generated (hybrid generation).
