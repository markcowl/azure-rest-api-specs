# no-resource-name-conflict details

- Spec: `specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products`
- Source commit: `5b9885a4607421359d9ee65968e7f632f8b7cb3d`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261203_no-resource-name-conflict/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Conflicts

### NRNC-7D0FD533DCFD

**Logical resource name:** `ProductSingle`  
**Diagnostic:** [`specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp:239:3`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp#L239)  
**Correlation:** `matched`  
**Recommendation (override-operation-resource-name):** Set the optional resource-name argument on the ARM resource decorator for `getBySubscription` to a distinct value such as `ProductSingleSubscription`, and use the same value for every operation that belongs to this resolved resource. If the operations are currently declared independently, refactor them into one resource operation interface so the name is defined once.
**Implementation group:** `NRNC-GROUP-656E979D5478`  
**Change safety:** `mechanical` - The diagnostic is fully correlated, the target operation is known, and the change only supplies an existing optional logical-name argument.

**Evidence:**

- `getBySubscription` is a `GET` read operation at [source](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp#L239).
- It is declared in interface `ProductGet` at [source](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp#L196).
- The conflicting operation resolves to `Microsoft.Marketplace/products`.

**Conflicting resources and operations:**

- [`Microsoft.Marketplace/products`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp#L31)
  - Scope: billing profile scope
  - Resource instance path: `/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/billingProfiles/{billingProfileId}/providers/Microsoft.Marketplace/products/{productId}`
  - Operations:
    - [`getByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp#L311) — `GET` (read)
- [`Microsoft.Marketplace/products`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp#L31)
  - Scope: billing account scope
  - Resource instance path: `/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.Marketplace/products/{productId}`
  - Operations:
    - [`getByBillingAccount`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp#L277) — `GET` (read)
- [`Microsoft.Marketplace/products`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp#L31)
  - Scope: tenant or provider scope
  - Resource instance path: `/providers/Microsoft.Marketplace/products/{productId}`
  - Operations:
    - [`getByTenant`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp#L198) — `GET` (read)
- [`Microsoft.Marketplace/products`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp#L31)
  - Scope: subscription scope
  - Resource instance path: `/subscriptions/{subscriptionId}/providers/Microsoft.Marketplace/products/{productId}`
  - Operations:
    - [`getBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp#L239) — `GET` (read)
**Expected wire/API invariants:**

- Preserve every existing HTTP route and API version.
- Preserve request and response schemas, status codes, and long-running-operation behavior.
- Preserve each operation's existing HTTP verb; change only logical ARM resource naming or grouping metadata.

**Targeted validation:**

- `pnpm exec tsp compile "specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp" --no-emit`
- `node eng/tools/typespec-arm-resource-data/cmd/typespec-arm-resource-data.js --project "specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products" --source-ref 5b9885a4607421359d9ee65968e7f632f8b7cb3d --tool-source-commit 45c0afe6a7ea98e18f69cce8264e5927f1ef6e94 --report-directory Report_20261203_no-resource-name-conflict --timeout 300`

### NRNC-D03142A6FF6C

**Logical resource name:** `ProductSingle`  
**Diagnostic:** [`specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp:277:3`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp#L277)  
**Correlation:** `matched`  
**Recommendation (override-operation-resource-name):** Set the optional resource-name argument on the ARM resource decorator for `getByBillingAccount` to a distinct value such as `ProductSingleBillingAccount`, and use the same value for every operation that belongs to this resolved resource. If the operations are currently declared independently, refactor them into one resource operation interface so the name is defined once.
**Implementation group:** `NRNC-GROUP-656E979D5478`  
**Change safety:** `mechanical` - The diagnostic is fully correlated, the target operation is known, and the change only supplies an existing optional logical-name argument.

**Evidence:**

- `getByBillingAccount` is a `GET` read operation at [source](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp#L277).
- It is declared in interface `ProductGet` at [source](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp#L196).
- The conflicting operation resolves to `Microsoft.Marketplace/products`.

**Conflicting resources and operations:**

- [`Microsoft.Marketplace/products`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp#L31)
  - Scope: billing profile scope
  - Resource instance path: `/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/billingProfiles/{billingProfileId}/providers/Microsoft.Marketplace/products/{productId}`
  - Operations:
    - [`getByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp#L311) — `GET` (read)
- [`Microsoft.Marketplace/products`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp#L31)
  - Scope: billing account scope
  - Resource instance path: `/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.Marketplace/products/{productId}`
  - Operations:
    - [`getByBillingAccount`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp#L277) — `GET` (read)
- [`Microsoft.Marketplace/products`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp#L31)
  - Scope: tenant or provider scope
  - Resource instance path: `/providers/Microsoft.Marketplace/products/{productId}`
  - Operations:
    - [`getByTenant`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp#L198) — `GET` (read)
- [`Microsoft.Marketplace/products`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp#L31)
  - Scope: subscription scope
  - Resource instance path: `/subscriptions/{subscriptionId}/providers/Microsoft.Marketplace/products/{productId}`
  - Operations:
    - [`getBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp#L239) — `GET` (read)
**Expected wire/API invariants:**

- Preserve every existing HTTP route and API version.
- Preserve request and response schemas, status codes, and long-running-operation behavior.
- Preserve each operation's existing HTTP verb; change only logical ARM resource naming or grouping metadata.

**Targeted validation:**

- `pnpm exec tsp compile "specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp" --no-emit`
- `node eng/tools/typespec-arm-resource-data/cmd/typespec-arm-resource-data.js --project "specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products" --source-ref 5b9885a4607421359d9ee65968e7f632f8b7cb3d --tool-source-commit 45c0afe6a7ea98e18f69cce8264e5927f1ef6e94 --report-directory Report_20261203_no-resource-name-conflict --timeout 300`

### NRNC-1B95C01C42DF

**Logical resource name:** `ProductSingle`  
**Diagnostic:** [`specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp:311:3`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp#L311)  
**Correlation:** `matched`  
**Recommendation (override-operation-resource-name):** Set the optional resource-name argument on the ARM resource decorator for `getByBillingProfile` to a distinct value such as `ProductSingleBillingProfile`, and use the same value for every operation that belongs to this resolved resource. If the operations are currently declared independently, refactor them into one resource operation interface so the name is defined once.
**Implementation group:** `NRNC-GROUP-656E979D5478`  
**Change safety:** `mechanical` - The diagnostic is fully correlated, the target operation is known, and the change only supplies an existing optional logical-name argument.

**Evidence:**

- `getByBillingProfile` is a `GET` read operation at [source](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp#L311).
- It is declared in interface `ProductGet` at [source](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp#L196).
- The conflicting operation resolves to `Microsoft.Marketplace/products`.

**Conflicting resources and operations:**

- [`Microsoft.Marketplace/products`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp#L31)
  - Scope: billing profile scope
  - Resource instance path: `/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/billingProfiles/{billingProfileId}/providers/Microsoft.Marketplace/products/{productId}`
  - Operations:
    - [`getByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp#L311) — `GET` (read)
- [`Microsoft.Marketplace/products`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp#L31)
  - Scope: billing account scope
  - Resource instance path: `/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.Marketplace/products/{productId}`
  - Operations:
    - [`getByBillingAccount`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp#L277) — `GET` (read)
- [`Microsoft.Marketplace/products`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp#L31)
  - Scope: tenant or provider scope
  - Resource instance path: `/providers/Microsoft.Marketplace/products/{productId}`
  - Operations:
    - [`getByTenant`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp#L198) — `GET` (read)
- [`Microsoft.Marketplace/products`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp#L31)
  - Scope: subscription scope
  - Resource instance path: `/subscriptions/{subscriptionId}/providers/Microsoft.Marketplace/products/{productId}`
  - Operations:
    - [`getBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp#L239) — `GET` (read)
**Expected wire/API invariants:**

- Preserve every existing HTTP route and API version.
- Preserve request and response schemas, status codes, and long-running-operation behavior.
- Preserve each operation's existing HTTP verb; change only logical ARM resource naming or grouping metadata.

**Targeted validation:**

- `pnpm exec tsp compile "specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products/main.tsp" --no-emit`
- `node eng/tools/typespec-arm-resource-data/cmd/typespec-arm-resource-data.js --project "specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Products" --source-ref 5b9885a4607421359d9ee65968e7f632f8b7cb3d --tool-source-commit 45c0afe6a7ea98e18f69cce8264e5927f1ef6e94 --report-directory Report_20261203_no-resource-name-conflict --timeout 300`
