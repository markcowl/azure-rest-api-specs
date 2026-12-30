# no-resource-name-conflict details

- Spec: `specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products`
- Source commit: `8d01d9039a4cdac41a988fadce162e867e461248`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/no-resource-name-conflict`
- Operation correlation: `logical-name-and-path`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261230_no-resource-name-conflict-main/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Conflicts

### NRNC-E9B3152DBB0C

**Logical resource name:** `ProductSingle`  
**Diagnostic:** [`specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp:260:3`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp#L260)  
**Correlation:** `matched`  
**Recommendation (override-operation-resource-name):** Set the optional resource-name argument on the ARM resource decorator for `getBySubscription` to a distinct value such as `ProductSingleSubscription`, and use the same value for every operation that belongs to this resolved resource. If the operations are currently declared independently, refactor them into one resource operation interface so the name is defined once.

**Evidence:**

- `getBySubscription` is a `GET` read operation at [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp#L260).
- It is declared in interface `ProductGet` at [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp#L206).
- The conflicting operation resolves to `Microsoft.Marketplace/products`.

**Conflicting resources and operations:**

- [`Microsoft.Marketplace/products`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp#L31)
  - Scope: billing profile scope
  - Resource instance path: `/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/billingProfiles/{billingProfileId}/providers/Microsoft.Marketplace/products/{productId}`
  - Operations:
    - [`getByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp#L349) — `GET` (read)
- [`Microsoft.Marketplace/products`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp#L31)
  - Scope: billing account scope
  - Resource instance path: `/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.Marketplace/products/{productId}`
  - Operations:
    - [`getByBillingAccount`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp#L307) — `GET` (read)
- [`Microsoft.Marketplace/products`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp#L31)
  - Scope: tenant or provider scope
  - Resource instance path: `/providers/Microsoft.Marketplace/products/{productId}`
  - Operations:
    - [`getByTenant`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp#L208) — `GET` (read)
- [`Microsoft.Marketplace/products`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp#L31)
  - Scope: subscription scope
  - Resource instance path: `/subscriptions/{subscriptionId}/providers/Microsoft.Marketplace/products/{productId}`
  - Operations:
    - [`getBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp#L260) — `GET` (read)

### NRNC-28186CD31852

**Logical resource name:** `ProductSingle`  
**Diagnostic:** [`specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp:307:3`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp#L307)  
**Correlation:** `matched`  
**Recommendation (override-operation-resource-name):** Set the optional resource-name argument on the ARM resource decorator for `getByBillingAccount` to a distinct value such as `ProductSingleBillingAccount`, and use the same value for every operation that belongs to this resolved resource. If the operations are currently declared independently, refactor them into one resource operation interface so the name is defined once.

**Evidence:**

- `getByBillingAccount` is a `GET` read operation at [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp#L307).
- It is declared in interface `ProductGet` at [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp#L206).
- The conflicting operation resolves to `Microsoft.Marketplace/products`.

**Conflicting resources and operations:**

- [`Microsoft.Marketplace/products`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp#L31)
  - Scope: billing profile scope
  - Resource instance path: `/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/billingProfiles/{billingProfileId}/providers/Microsoft.Marketplace/products/{productId}`
  - Operations:
    - [`getByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp#L349) — `GET` (read)
- [`Microsoft.Marketplace/products`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp#L31)
  - Scope: billing account scope
  - Resource instance path: `/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.Marketplace/products/{productId}`
  - Operations:
    - [`getByBillingAccount`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp#L307) — `GET` (read)
- [`Microsoft.Marketplace/products`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp#L31)
  - Scope: tenant or provider scope
  - Resource instance path: `/providers/Microsoft.Marketplace/products/{productId}`
  - Operations:
    - [`getByTenant`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp#L208) — `GET` (read)
- [`Microsoft.Marketplace/products`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp#L31)
  - Scope: subscription scope
  - Resource instance path: `/subscriptions/{subscriptionId}/providers/Microsoft.Marketplace/products/{productId}`
  - Operations:
    - [`getBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp#L260) — `GET` (read)

### NRNC-6DCD2E0CCDC7

**Logical resource name:** `ProductSingle`  
**Diagnostic:** [`specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp:349:3`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp#L349)  
**Correlation:** `matched`  
**Recommendation (override-operation-resource-name):** Set the optional resource-name argument on the ARM resource decorator for `getByBillingProfile` to a distinct value such as `ProductSingleBillingProfile`, and use the same value for every operation that belongs to this resolved resource. If the operations are currently declared independently, refactor them into one resource operation interface so the name is defined once.

**Evidence:**

- `getByBillingProfile` is a `GET` read operation at [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp#L349).
- It is declared in interface `ProductGet` at [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp#L206).
- The conflicting operation resolves to `Microsoft.Marketplace/products`.

**Conflicting resources and operations:**

- [`Microsoft.Marketplace/products`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp#L31)
  - Scope: billing profile scope
  - Resource instance path: `/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/billingProfiles/{billingProfileId}/providers/Microsoft.Marketplace/products/{productId}`
  - Operations:
    - [`getByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp#L349) — `GET` (read)
- [`Microsoft.Marketplace/products`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp#L31)
  - Scope: billing account scope
  - Resource instance path: `/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.Marketplace/products/{productId}`
  - Operations:
    - [`getByBillingAccount`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp#L307) — `GET` (read)
- [`Microsoft.Marketplace/products`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp#L31)
  - Scope: tenant or provider scope
  - Resource instance path: `/providers/Microsoft.Marketplace/products/{productId}`
  - Operations:
    - [`getByTenant`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp#L208) — `GET` (read)
- [`Microsoft.Marketplace/products`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp#L31)
  - Scope: subscription scope
  - Resource instance path: `/subscriptions/{subscriptionId}/providers/Microsoft.Marketplace/products/{productId}`
  - Operations:
    - [`getBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp#L260) — `GET` (read)
