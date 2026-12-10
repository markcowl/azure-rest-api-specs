# reservations › Microsoft.Capacity/Reservations/Quota

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/reservations/resource-manager/Microsoft.Capacity/Reservations/Quota](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/reservations/resource-manager/Microsoft.Capacity/Reservations/Quota)
- **Bicep folders:** `reservations`
- **TypeSpec issues:** 1 (1 needing work) · **complexity:** 🟢 simple · **via PORO:** 1 fixed, 0 related, 0 rule gap · **Bicep-specific:** 0
- **Other issues (library, emitter, missing resources; no spec change):** 1

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Register an unregistered resource](#register-resource) | 1 | 🟢 simple |
| [Bicep api-versions not in TypeSpec](#version-not-in-typespec) | 1 | — |

<a id="register-resource"></a>
## Register an unregistered resource (1)

<a id="register-resource-1"></a>
#### 1. `Microsoft.Capacity/resourceProviders/locations/serviceLimitsRequests`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · size 🟢 simple
- **TypeSpec:** [reservations/resource-manager/Microsoft.Capacity/Reservations/Quota](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/reservations/resource-manager/Microsoft.Capacity/Reservations/Quota) · [Microsoft.Capacity/Reservations/Quota/QuotaRequestDetails.tsp:76](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/reservations/resource-manager/Microsoft.Capacity/Reservations/Quota/QuotaRequestDetails.tsp#L76) · **Bicep folder:** [reservations](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/reservations)
- **Verdict:** TypeSpec encoding (API-neutral) — API-neutral resource registration / model association (see the fix). · cause: Resource registration (see the fix type) (PORO `unregistered-resource` (#5842))
- **PORO:** ✅ fixed by resolving a PORO violation
- **Bicep api-versions:** 2020-10-25
- **Problem:** TypeSpec declares GET `get` for `Microsoft.Capacity/resourceProviders/locations/serviceLimitsRequests`, but as not attached to any resource; resolveArmResources returns no resource of this type.
- **Fix:** Register the response model as an ARM resource and declare these operations with ARM resource operation templates on its interface; set the segment to `serviceLimitsRequests` (the default from the model name would be `quotaRequestDetails`) (see registration details).
- **Registration details:**
  - Resource model: `Quota.QuotaRequestDetails` ([Microsoft.Capacity/Reservations/Quota/QuotaRequestDetails.tsp:21](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/reservations/resource-manager/Microsoft.Capacity/Reservations/Quota/QuotaRequestDetails.tsp#L21))
  - Base: ProxyResource; subscription scoped (`@subscriptionResource`)
  - Type segment: Bicep needs `serviceLimitsRequests`; the default from the model name is `quotaRequestDetails` → set `SegmentName = "serviceLimitsRequests"`
  - Key: set `KeyName = "id"` to keep the path parameter (default would be `quotaRequestDetailsName`)
  - Parent: model already declares `@parentResource(LocationProxy)` (`Microsoft.Capacity/resourceProviders/locations`) ✓
  - Bicep scopes: readable Subscription; writable None
- **provider-or-resource-operation:** **Yes** — Yes, if resolved by registering the resource; set the segment to `serviceLimitsRequests` (the default from the model name would be `quotaRequestDetails`).
  - [PORO-4F3442EE2A101BB3](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/reservations/resource-manager/Microsoft.Capacity/Reservations/Quota/QuotaRequestDetails.tsp#L82) `unregistered-resource` on GET `list`
  - [PORO-CDB951C5E9EC0C33](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/reservations/resource-manager/Microsoft.Capacity/Reservations/Quota/QuotaRequestDetails.tsp#L76) `unregistered-resource` on GET `get`
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/providers/Microsoft.Capacity/resourceProviders/{providerId}/locations/{location}/serviceLimitsRequests/{id}` — `get` ([Microsoft.Capacity/Reservations/Quota/QuotaRequestDetails.tsp:76](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/reservations/resource-manager/Microsoft.Capacity/Reservations/Quota/QuotaRequestDetails.tsp#L76)), resolved as **not in resolver output**
  - GET `/subscriptions/{subscriptionId}/providers/Microsoft.Capacity/resourceProviders/{providerId}/locations/{location}/serviceLimitsRequests` — `list` ([Microsoft.Capacity/Reservations/Quota/QuotaRequestDetails.tsp:82](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/reservations/resource-manager/Microsoft.Capacity/Reservations/Quota/QuotaRequestDetails.tsp#L82)), resolved as **not in resolver output**
- **Bicep:** [reservations/microsoft.capacity/2020-10-25](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/reservations/microsoft.capacity/2020-10-25/types.md)

<a id="version-not-in-typespec"></a>
## Bicep api-versions not in TypeSpec (1)

<a id="version-not-in-typespec-2"></a>
#### 2. Bicep api-versions not in TypeSpec

- **Fix type:** [Bicep api-versions not in TypeSpec](../fix-guide.md#version-not-in-typespec) · size —
- **TypeSpec:** [reservations/resource-manager/Microsoft.Capacity/Reservations/Quota](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/reservations/resource-manager/Microsoft.Capacity/Reservations/Quota) · **Bicep folder:** [reservations](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/reservations)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2017-11-01, 2018-06-01, 2019-04-01, 2019-07-19-preview, 2020-10-01-preview, 2020-11-15-preview, 2021-07-01, 2022-03-01
- **Problem:** 8/10 bicep api-versions have no TypeSpec version: 2017-11-01, 2018-06-01, 2019-04-01, 2019-07-19-preview, 2020-10-01-preview, 2020-11-15-preview, 2021-07-01, 2022-03-01
- **Fix:** None in TypeSpec: these versions remain swagger-generated (hybrid generation).
