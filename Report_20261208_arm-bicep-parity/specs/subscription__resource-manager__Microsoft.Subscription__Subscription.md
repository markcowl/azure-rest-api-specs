# subscription › Microsoft.Subscription/Subscription

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/subscription/resource-manager/Microsoft.Subscription/Subscription](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/subscription/resource-manager/Microsoft.Subscription/Subscription)
- **Bicep folders:** `subscription`
- **TypeSpec issues:** 0 (0 needing work) · **complexity:** — · **via PORO:** 0 fixed, 0 related, 0 rule gap · **Bicep-specific:** 0
- **Other issues (library, emitter, missing resources; no spec change):** 2

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Mapping: one resource type, different schemas per scope](#generator-multi-schema) | 1 | — |
| [Bicep api-versions not in TypeSpec](#version-not-in-typespec) | 1 | — |

<a id="generator-multi-schema"></a>
## Mapping: one resource type, different schemas per scope (1)

<a id="generator-multi-schema-1"></a>
#### 1. `Microsoft.Subscription/policies`

- **Fix type:** [Mapping: one resource type, different schemas per scope](../fix-guide.md#generator-multi-schema) · size —
- **TypeSpec:** [subscription/resource-manager/Microsoft.Subscription/Subscription](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/subscription/resource-manager/Microsoft.Subscription/Subscription) · [Microsoft.Subscription/Subscription/GetTenantPolicyResponse.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/subscription/resource-manager/Microsoft.Subscription/Subscription/GetTenantPolicyResponse.tsp#L13) · **Bicep folder:** [subscription](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/subscription)
- **Verdict:** Bicep emitter mapping (metadata sufficient) — Bicep emitter mapping or filter rule; the metadata is sufficient.
- **Bicep api-versions:** 2025-11-01-preview
- **Problem:** extra in typespec: allowtransfers, servicetenants
- **Root cause:** other: Two TypeSpec resources share the type Microsoft.Subscription/policies: GetTenantPolicyResponse at /providers/Microsoft.Subscription/policies/default and BillingAccountPoliciesResponse at /providers/Microsoft.Billing/billingAccounts/{id}/providers/Microsoft.Subscription/policies/default. Bicep's single type (readable at tenant+extension scope) keeps only the TenantPolicy bag, while the tool unions both TS models, so the billing-account properties allowTransfers/serviceTenants are reported extra.
- **Fix:** No spec change. Emitter: when scopes share a resource type with different schemas, emit a union/per-scope body (Bicep keeps one today).
- **Sources:** [Microsoft.Subscription/Subscription/GetTenantPolicyResponse.tsp:13](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/subscription/resource-manager/Microsoft.Subscription/Subscription/GetTenantPolicyResponse.tsp#L13)
- **Bicep:** [subscription/microsoft.subscription/2025-11-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/subscription/microsoft.subscription/2025-11-01-preview/types.md)

<a id="version-not-in-typespec"></a>
## Bicep api-versions not in TypeSpec (1)

<a id="version-not-in-typespec-2"></a>
#### 2. Bicep api-versions not in TypeSpec

- **Fix type:** [Bicep api-versions not in TypeSpec](../fix-guide.md#version-not-in-typespec) · size —
- **TypeSpec:** [subscription/resource-manager/Microsoft.Subscription/Subscription](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/subscription/resource-manager/Microsoft.Subscription/Subscription) · **Bicep folder:** [subscription](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/subscription)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2017-11-01-preview, 2018-03-01-preview, 2018-11-01-preview, 2019-03-01-preview, 2019-10-01-preview, 2020-01-01, 2020-09-01, 2021-10-01, 2024-08-01-preview
- **Problem:** 9/10 bicep api-versions have no TypeSpec version: 2017-11-01-preview, 2018-03-01-preview, 2018-11-01-preview, 2019-03-01-preview, 2019-10-01-preview, 2020-01-01, 2020-09-01, 2021-10-01, 2024-08-01-preview
- **Fix:** None in TypeSpec: these versions remain swagger-generated (hybrid generation).
