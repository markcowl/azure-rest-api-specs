# certificateregistration › Microsoft.CertificateRegistration/CertificateRegistration

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/certificateregistration/resource-manager/Microsoft.CertificateRegistration/CertificateRegistration](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/certificateregistration/resource-manager/Microsoft.CertificateRegistration/CertificateRegistration)
- **Bicep folders:** `certificateregistration`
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
- **TypeSpec:** [certificateregistration/resource-manager/Microsoft.CertificateRegistration/CertificateRegistration](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/certificateregistration/resource-manager/Microsoft.CertificateRegistration/CertificateRegistration) · **Bicep folder:** [certificateregistration](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/certificateregistration)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2015-08-01, 2018-02-01, 2019-08-01, 2020-06-01, 2020-09-01, 2020-10-01, 2020-12-01, 2021-01-01, 2021-01-15, 2021-02-01, 2021-03-01, 2022-03-01, 2022-09-01, 2023-01-01, 2023-12-01, 2024-04-01
- **Problem:** 16/17 bicep api-versions have no TypeSpec version: 2015-08-01, 2018-02-01, 2019-08-01, 2020-06-01, 2020-09-01, 2020-10-01, 2020-12-01, 2021-01-01, 2021-01-15, 2021-02-01, 2021-03-01, 2022-03-01, 2022-09-01, 2023-01-01, 2023-12-01, 2024-04-01
- **Fix:** None in TypeSpec: these versions remain swagger-generated (hybrid generation).
