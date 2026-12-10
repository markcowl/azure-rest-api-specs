# security › Microsoft.Security/Security/PricingsAPI

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/security/resource-manager/Microsoft.Security/Security/PricingsAPI](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/PricingsAPI)
- **Bicep folders:** `security`
- **TypeSpec issues:** 0 (0 needing work) · **complexity:** — · **via PORO:** 0 fixed, 0 related, 0 rule gap · **Bicep-specific:** 0
- **Other issues (library, emitter, missing resources; no spec change):** 2

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Version not in the TypeSpec project that defines the resource](#version-not-in-owning-project) | 2 | — |

<a id="version-not-in-owning-project"></a>
## Version not in the TypeSpec project that defines the resource (2)

<a id="version-not-in-owning-project-1"></a>
#### 1. `Microsoft.Security/pricings`

- **Fix type:** [Version not in the TypeSpec project that defines the resource](../fix-guide.md#version-not-in-owning-project) · size —
- **TypeSpec:** [security/resource-manager/Microsoft.Security/Security/PricingsAPI](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/PricingsAPI) · [Microsoft.Security/Security/PricingsAPI/Pricing.tsp:59](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/PricingsAPI/Pricing.tsp#L59) · **Bicep folder:** [security](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2025-10-01-preview
- **Problem:** `Microsoft.Security/pricings` is defined in TypeSpec project `specification/security/resource-manager/Microsoft.Security/Security/PricingsAPI`, which does not have 2025-10-01-preview; these Bicep versions are compared against another project that shares the folder.
- **Fix:** None in TypeSpec: these versions of this resource remain swagger-generated.
- **TypeSpec operations on this type's paths:**
  - GET `/{scopeId}/providers/Microsoft.Security/pricings/{pricingName}` — `get` ([Microsoft.Security/Security/PricingsAPI/Pricing.tsp:59](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/PricingsAPI/Pricing.tsp#L59)), resolved as `Microsoft.Security/pricings`
  - PUT `/{scopeId}/providers/Microsoft.Security/pricings/{pricingName}` — `update` ([Microsoft.Security/Security/PricingsAPI/Pricing.tsp:64](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/PricingsAPI/Pricing.tsp#L64)), resolved as `Microsoft.Security/pricings`
  - DELETE `/{scopeId}/providers/Microsoft.Security/pricings/{pricingName}` — `delete` ([Microsoft.Security/Security/PricingsAPI/Pricing.tsp:69](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/PricingsAPI/Pricing.tsp#L69)), resolved as `Microsoft.Security/pricings`
  - GET `/{scopeId}/providers/Microsoft.Security/pricings` — `list` ([Microsoft.Security/Security/PricingsAPI/Pricing.tsp:74](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/PricingsAPI/Pricing.tsp#L74)), resolved as `Microsoft.Security/pricings`
- **Bicep:** [security/microsoft.security/2025-10-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security/microsoft.security/2025-10-01-preview/types.md)

<a id="version-not-in-owning-project-2"></a>
#### 2. `Microsoft.Security/pricings`

- **Fix type:** [Version not in the TypeSpec project that defines the resource](../fix-guide.md#version-not-in-owning-project) · size —
- **TypeSpec:** [security/resource-manager/Microsoft.Security/Security/PricingsAPI](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/PricingsAPI) · **Bicep folder:** [security](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2025-10-01-preview
- **Problem:** `Microsoft.Security/pricings` is defined in TypeSpec project `specification/security/resource-manager/Microsoft.Security/Security/PricingsAPI`, which does not have 2025-10-01-preview; these Bicep versions are compared against another project that shares the folder.
- **Fix:** None in TypeSpec: these versions of this resource remain swagger-generated.
- **Bicep:** [security/microsoft.security/2025-10-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/security/microsoft.security/2025-10-01-preview/types.md)
