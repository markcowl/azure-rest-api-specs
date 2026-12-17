# subscription › Microsoft.Subscription/Subscription

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/subscription/resource-manager/Microsoft.Subscription/Subscription](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/subscription/resource-manager/Microsoft.Subscription/Subscription)
- **Bicep folders:** `subscription`
- **TypeSpec issues:** 1 (1 needing work) · **complexity:** 🟡 moderate · **via PORO:** 0 fixed, 0 related, 0 rule gap · **Bicep-specific:** 1
- **Other issues (library, emitter, missing resources; no spec change):** 1

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Resource body properties differ](#properties) | 1 | 🟡 moderate |
| [Bicep api-versions not in TypeSpec](#version-not-in-typespec) | 1 | — |

<a id="properties"></a>
## Resource body properties differ (1)

<a id="properties-1"></a>
#### 1. `Microsoft.Subscription/policies`

- **Fix type:** [Resource body properties differ](../fix-guide.md#properties) · size 🟡 moderate
- **TypeSpec:** [subscription/resource-manager/Microsoft.Subscription/Subscription](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/subscription/resource-manager/Microsoft.Subscription/Subscription) · [Microsoft.Subscription/Subscription/GetTenantPolicyResponse.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/subscription/resource-manager/Microsoft.Subscription/Subscription/GetTenantPolicyResponse.tsp#L13) · **Bicep folder:** [subscription](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/subscription)
- **Verdict:** Needs further research — Properties agree with the generated swagger; the difference is in how the body is assembled.
  - Generated swagger 2025-11-01-preview: TypeSpec-only properties `allowtransfers` present, `servicetenants` present; Bicep-only properties —.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2025-11-01-preview
- **Problem:** extra in typespec: allowtransfers, servicetenants
- **Fix:** The `properties` bag differs for these versions. Check `@added`/`@removed`/`@renamedFrom` on the listed properties and flattened/inherited models so the version projection matches the swagger for that version.
- **Sources:** [Microsoft.Subscription/Subscription/GetTenantPolicyResponse.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/subscription/resource-manager/Microsoft.Subscription/Subscription/GetTenantPolicyResponse.tsp#L13)
- **Bicep:** [subscription/microsoft.subscription/2025-11-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/subscription/microsoft.subscription/2025-11-01-preview/types.md)

<a id="version-not-in-typespec"></a>
## Bicep api-versions not in TypeSpec (1)

<a id="version-not-in-typespec-2"></a>
#### 2. Bicep api-versions not in TypeSpec

- **Fix type:** [Bicep api-versions not in TypeSpec](../fix-guide.md#version-not-in-typespec) · size —
- **TypeSpec:** [subscription/resource-manager/Microsoft.Subscription/Subscription](https://github.com/Azure/azure-rest-api-specs/tree/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/subscription/resource-manager/Microsoft.Subscription/Subscription) · **Bicep folder:** [subscription](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/subscription)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2017-11-01-preview, 2018-03-01-preview, 2018-11-01-preview, 2019-03-01-preview, 2019-10-01-preview, 2020-01-01, 2020-09-01, 2021-10-01, 2024-08-01-preview
- **Problem:** 9/10 bicep api-versions have no TypeSpec version: 2017-11-01-preview, 2018-03-01-preview, 2018-11-01-preview, 2019-03-01-preview, 2019-10-01-preview, 2020-01-01, 2020-09-01, 2021-10-01, 2024-08-01-preview
- **Fix:** None in TypeSpec: these versions remain swagger-generated (hybrid generation).
