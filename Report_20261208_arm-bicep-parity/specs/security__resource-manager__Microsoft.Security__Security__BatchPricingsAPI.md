# security › Microsoft.Security/Security/BatchPricingsAPI

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/security/resource-manager/Microsoft.Security/Security/BatchPricingsAPI](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/BatchPricingsAPI)
- **Bicep folders:** `security`
- **TypeSpec issues:** 0 (0 needing work) · **complexity:** — · **via PORO:** 0 fixed, 0 related, 0 rule gap · **Bicep-specific:** 0
- **Other issues (library, emitter, missing resources; no spec change):** 1

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [TypeSpec name stricter than Bicep (discuss with the Bicep team)](#generator-stricter-name) | 1 | — |

<a id="generator-stricter-name"></a>
## TypeSpec name stricter than Bicep (discuss with the Bicep team) (1)

<a id="generator-stricter-name-1"></a>
#### 1. `Microsoft.Security/batchPricings`

- **Fix type:** [TypeSpec name stricter than Bicep (discuss with the Bicep team)](../fix-guide.md#generator-stricter-name) · size —
- **TypeSpec:** [security/resource-manager/Microsoft.Security/Security/BatchPricingsAPI](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/BatchPricingsAPI) · [Microsoft.Security/Security/BatchPricingsAPI/BatchPricings.tsp:17](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/BatchPricingsAPI/BatchPricings.tsp#L17) · **Bicep folder:** [security](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security)
- **Verdict:** Discuss with the Bicep team — TypeSpec constrains the name to literal values; Bicep accepts any string. · tracked in [Azure/typespec-azure#6318](https://github.com/Azure/typespec-azure/issues/6318)
- **Bicep api-versions:** 2026-07-01
- **Problem:** typespec constrains name to [global]; bicep accepts any string
- **Fix:** No spec change; Bicep output gains a name constraint that the swagger lacked.
- **Sources:** [Microsoft.Security/Security/BatchPricingsAPI/BatchPricings.tsp:17](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/BatchPricingsAPI/BatchPricings.tsp#L17)
- **Bicep:** [security/microsoft.security/2026-07-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security/microsoft.security/2026-07-01/types.md)
