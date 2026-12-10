# billing › Microsoft.Billing/Billing

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/billing/resource-manager/Microsoft.Billing/Billing](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/billing/resource-manager/Microsoft.Billing/Billing)
- **Bicep folders:** `billing`
- **TypeSpec issues:** 3 (3 needing work) · **complexity:** 🟢 simple · **via PORO:** 2 fixed, 0 related, 0 rule gap · **Bicep-specific:** 1
- **Other issues (library, emitter, missing resources; no spec change):** 1

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Register an unregistered resource](#register-resource) | 2 | 🟢 simple |
| [Deployment scopes differ](#scope) | 1 | 🟢 simple |
| [Bicep api-versions not in TypeSpec](#version-not-in-typespec) | 1 | — |

<a id="register-resource"></a>
## Register an unregistered resource (2)

<a id="register-resource-1"></a>
#### 1. `Microsoft.Billing/billingAccounts/availableBalance`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · size 🟢 simple
- **TypeSpec:** [billing/resource-manager/Microsoft.Billing/Billing](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/billing/resource-manager/Microsoft.Billing/Billing) · [Microsoft.Billing/Billing/AvailableBalance.tsp:55](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/billing/resource-manager/Microsoft.Billing/Billing/AvailableBalance.tsp#L55) · **Bicep folder:** [billing](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/billing)
- **Verdict:** TypeSpec encoding (API-neutral) — API-neutral resource registration / model association (see the fix). · cause: Resource registration (see the fix type) (PORO `unregistered-resource` (#5842))
- **PORO:** ✅ fixed by resolving a PORO violation
- **Bicep api-versions:** 2024-04-01
- **Problem:** TypeSpec declares GET `getByBillingAccount` for `Microsoft.Billing/billingAccounts/availableBalance`, but as provider operations; resolveArmResources returns no resource of this type.
- **Fix:** Register the response model as an ARM resource and declare these operations with ARM resource operation templates on its interface; set the segment to `availableBalance` (the default from the model name would be `availableBalances`); mark it `@singleton("default")`; add `@parentResource(BillingAccount)` (see registration details).
- **Registration details:**
  - Resource model: `Microsoft.Billing.AvailableBalance` ([Microsoft.Billing/Billing/AvailableBalance.tsp:31](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/billing/resource-manager/Microsoft.Billing/Billing/AvailableBalance.tsp#L31))
  - Base: ProxyResource; tenant scoped (`@tenantResource`)
  - Type segment: Bicep needs `availableBalance`; the default from the model name is `availableBalances` → set `SegmentName = "availableBalance"`
  - Name: literal `default` → `@singleton("default")`
  - Parent: add `@parentResource(BillingAccount)` (`Microsoft.Billing/billingAccounts`, already registered)
  - Bicep scopes: readable Tenant; writable None
- **provider-or-resource-operation:** **Yes** — Yes, if resolved by registering the resource; set the segment to `availableBalance` (the default from the model name would be `availableBalances`); mark it `@singleton("default")`; add `@parentResource(BillingAccount)`.
  - [PORO-1692D01C1C5B7F58](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/billing/resource-manager/Microsoft.Billing/Billing/AvailableBalance.tsp#L55) `needs-review` on GET `getByBillingAccount`
- **TypeSpec operations on this type's paths:**
  - GET `/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/availableBalance/default` — `getByBillingAccount` ([Microsoft.Billing/Billing/AvailableBalance.tsp:55](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/billing/resource-manager/Microsoft.Billing/Billing/AvailableBalance.tsp#L55)), resolved as provider operation
- **Bicep:** [billing/microsoft.billing/2024-04-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/billing/microsoft.billing/2024-04-01/types.md)

<a id="register-resource-2"></a>
#### 2. `Microsoft.Billing/billingAccounts/billingProfiles/availableBalance`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · size 🟢 simple
- **TypeSpec:** [billing/resource-manager/Microsoft.Billing/Billing](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/billing/resource-manager/Microsoft.Billing/Billing) · [Microsoft.Billing/Billing/AvailableBalance.tsp:77](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/billing/resource-manager/Microsoft.Billing/Billing/AvailableBalance.tsp#L77) · **Bicep folder:** [billing](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/billing)
- **Verdict:** TypeSpec encoding (API-neutral) — API-neutral resource registration / model association (see the fix). · cause: Resource registration (see the fix type) (PORO `unregistered-resource` (#5842))
- **PORO:** ✅ fixed by resolving a PORO violation
- **Bicep api-versions:** 2024-04-01
- **Problem:** TypeSpec declares GET `getByBillingProfile` for `Microsoft.Billing/billingAccounts/billingProfiles/availableBalance`, but as provider operations; resolveArmResources returns no resource of this type.
- **Fix:** Register the response model as an ARM resource and declare these operations with ARM resource operation templates on its interface; set the segment to `availableBalance` (the default from the model name would be `availableBalances`); mark it `@singleton("default")`; add `@parentResource(BillingProfile)` (see registration details).
- **Registration details:**
  - Resource model: `Microsoft.Billing.AvailableBalance` ([Microsoft.Billing/Billing/AvailableBalance.tsp:31](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/billing/resource-manager/Microsoft.Billing/Billing/AvailableBalance.tsp#L31))
  - Base: ProxyResource; tenant scoped (`@tenantResource`)
  - Type segment: Bicep needs `availableBalance`; the default from the model name is `availableBalances` → set `SegmentName = "availableBalance"`
  - Name: literal `default` → `@singleton("default")`
  - Parent: add `@parentResource(BillingProfile)` (`Microsoft.Billing/billingAccounts/billingProfiles`, already registered)
  - Bicep scopes: readable Tenant; writable None
- **provider-or-resource-operation:** **Yes** — Yes, if resolved by registering the resource; set the segment to `availableBalance` (the default from the model name would be `availableBalances`); mark it `@singleton("default")`; add `@parentResource(BillingProfile)`.
  - [PORO-2635EE266A6A4F95](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/billing/resource-manager/Microsoft.Billing/Billing/AvailableBalance.tsp#L77) `needs-review` on GET `getByBillingProfile`
- **TypeSpec operations on this type's paths:**
  - GET `/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/availableBalance/default` — `getByBillingProfile` ([Microsoft.Billing/Billing/AvailableBalance.tsp:77](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/billing/resource-manager/Microsoft.Billing/Billing/AvailableBalance.tsp#L77)), resolved as provider operation
- **Bicep:** [billing/microsoft.billing/2024-04-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/billing/microsoft.billing/2024-04-01/types.md)

<a id="scope"></a>
## Deployment scopes differ (1)

<a id="scope-3"></a>
#### 3. `Microsoft.Billing/billingAccounts/billingProfiles/customers/policies`

- **Fix type:** [Deployment scopes differ](../fix-guide.md#scope) · size 🟢 simple
- **TypeSpec:** [billing/resource-manager/Microsoft.Billing/Billing](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/billing/resource-manager/Microsoft.Billing/Billing) · [Microsoft.Billing/Billing/CustomerPolicy.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/billing/resource-manager/Microsoft.Billing/Billing/CustomerPolicy.tsp#L14) · **Bicep folder:** [billing](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/billing)
- **Verdict:** TypeSpec encoding (API-neutral) — Operation has no ARM operation decorator · cause: Operation has no ARM operation decorator (PORO `no-operation-decorator` (#5842))
  - PUT `Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/customers/{customerName}/policies/default` (`createOrUpdateByCustomer`) has no ARM operation decorator (only `@armOperationRoute`) although its interface is `@armResourceOperations`.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2024-04-01
- **Problem:** bicep writable=Tenant; typespec PUT ops derive None
- **Fix:** Bicep deploys this resource but TypeSpec has no PUT attached to it. Attach the PUT (`ArmResourceCreateOrReplaceAsync<>` / `@armResourceCreateOrUpdate`) to the resource's interface.
- **Sources:** [Microsoft.Billing/Billing/CustomerPolicy.tsp:14](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/billing/resource-manager/Microsoft.Billing/Billing/CustomerPolicy.tsp#L14) · [Microsoft.Billing/Billing/CustomerPolicy.tsp:82](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/billing/resource-manager/Microsoft.Billing/Billing/CustomerPolicy.tsp#L82)
- **Bicep:** [billing/microsoft.billing/2024-04-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/billing/microsoft.billing/2024-04-01/types.md)

<a id="version-not-in-typespec"></a>
## Bicep api-versions not in TypeSpec (1)

<a id="version-not-in-typespec-4"></a>
#### 4. Bicep api-versions not in TypeSpec

- **Fix type:** [Bicep api-versions not in TypeSpec](../fix-guide.md#version-not-in-typespec) · size —
- **TypeSpec:** [billing/resource-manager/Microsoft.Billing/Billing](https://github.com/Azure/azure-rest-api-specs/tree/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/billing/resource-manager/Microsoft.Billing/Billing) · **Bicep folder:** [billing](https://github.com/Azure/bicep-types-az/tree/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/billing)
- **Verdict:** API not in TypeSpec — Not described by TypeSpec.
- **Bicep api-versions:** 2017-02-27-preview, 2017-04-24-preview, 2018-03-01-preview, 2018-11-01-preview, 2019-10-01-preview, 2020-05-01, 2020-09-01-preview, 2020-11-01-preview, 2021-10-01, 2024-08-01-preview
- **Problem:** 10/11 bicep api-versions have no TypeSpec version: 2017-02-27-preview, 2017-04-24-preview, 2018-03-01-preview, 2018-11-01-preview, 2019-10-01-preview, 2020-05-01, 2020-09-01-preview, 2020-11-01-preview, 2021-10-01, 2024-08-01-preview
- **Fix:** None in TypeSpec: these versions remain swagger-generated (hybrid generation).
