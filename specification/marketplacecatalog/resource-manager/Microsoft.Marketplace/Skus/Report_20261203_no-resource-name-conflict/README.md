# no-resource-name-conflict details

- Spec: `specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Skus`
- Source commit: `5b9885a4607421359d9ee65968e7f632f8b7cb3d`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261203_no-resource-name-conflict/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Conflicts

### NRNC-80ABDA84AB6D

**Logical resource name:** `Sku`  
**Diagnostic:** [`specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Skus/main.tsp:145:3`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Skus/main.tsp#L145)  
**Correlation:** `matched`  
**Recommendation (override-operation-resource-name):** Set the optional resource-name argument on the ARM resource decorator for `getByBillingProfile` to a distinct value such as `SkuBillingProfile`, and use the same value for every operation that belongs to this resolved resource. If the operations are currently declared independently, refactor them into one resource operation interface so the name is defined once.
**Implementation group:** `NRNC-GROUP-856433C3D86D`  
**Change safety:** `mechanical` - The diagnostic is fully correlated, the target operation is known, and the change only supplies an existing optional logical-name argument.

**Evidence:**

- `getByBillingProfile` is a `GET` read operation at [source](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Skus/main.tsp#L145).
- It is declared in interface `Skus` at [source](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Skus/main.tsp#L34).
- The conflicting operation resolves to `Microsoft.Marketplace/skus`.

**Conflicting resources and operations:**

- [`Microsoft.Marketplace/skus`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Skus/main.tsp#L27)
  - Scope: billing profile scope
  - Resource instance path: `/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/billingProfiles/{billingProfileId}/providers/Microsoft.Marketplace/skus/{skuId}`
  - Operations:
    - [`getByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Skus/main.tsp#L145) — `GET` (read)
    - [`listByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Skus/main.tsp#L76) — `GET` (list)
- [`Microsoft.Marketplace/skus`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Skus/main.tsp#L27)
  - Scope: billing account scope
  - Resource instance path: `/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.Marketplace/skus/{skuId}`
  - Operations:
    - [`getByBillingAccount`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Skus/main.tsp#L116) — `GET` (read)
    - [`listByBillingAccount`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Skus/main.tsp#L36) — `GET` (list)
**Expected wire/API invariants:**

- Preserve every existing HTTP route and API version.
- Preserve request and response schemas, status codes, and long-running-operation behavior.
- Preserve each operation's existing HTTP verb; change only logical ARM resource naming or grouping metadata.

**Targeted validation:**

- `pnpm exec tsp compile "specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Skus/main.tsp" --no-emit`
- `node eng/tools/typespec-arm-resource-data/cmd/typespec-arm-resource-data.js --project "specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Skus" --source-ref 5b9885a4607421359d9ee65968e7f632f8b7cb3d --tool-source-commit 45c0afe6a7ea98e18f69cce8264e5927f1ef6e94 --report-directory Report_20261203_no-resource-name-conflict --timeout 300`
