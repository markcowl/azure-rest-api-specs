# confidentialledger › Microsoft.ConfidentialLedger/ConfidentialLedger

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/confidentialledger/resource-manager/Microsoft.ConfidentialLedger/ConfidentialLedger](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/confidentialledger/resource-manager/Microsoft.ConfidentialLedger/ConfidentialLedger)
- **Bicep folders:** `confidentialledger_0`, `confidentialledger_1`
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
- **TypeSpec:** [confidentialledger/resource-manager/Microsoft.ConfidentialLedger/ConfidentialLedger](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/confidentialledger/resource-manager/Microsoft.ConfidentialLedger/ConfidentialLedger) · **Bicep folder:** [confidentialledger_0](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/confidentialledger_0)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2020-12-01-preview, 2021-05-13-preview, 2022-05-13, 2022-09-08-preview, 2023-01-26-preview, 2023-06-28-preview, 2024-07-09-preview, 2024-09-19-preview
- **Problem:** 8/11 bicep api-versions have no TypeSpec version: 2020-12-01-preview, 2021-05-13-preview, 2022-05-13, 2022-09-08-preview, 2023-01-26-preview, 2023-06-28-preview, 2024-07-09-preview, 2024-09-19-preview
- **Fix:** None in TypeSpec: these versions remain swagger-generated (hybrid generation).
