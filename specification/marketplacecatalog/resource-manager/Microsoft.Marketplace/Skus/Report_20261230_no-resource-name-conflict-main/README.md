# no-resource-name-conflict details

- Spec: `specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Skus`
- Source commit: `8d01d9039a4cdac41a988fadce162e867e461248`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/no-resource-name-conflict`
- Operation correlation: `logical-name-and-path`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261230_no-resource-name-conflict-main/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Conflicts

### NRNC-F046603454E1

**Logical resource name:** `Sku`  
**Diagnostic:** [`specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Skus/main.tsp:151:3`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Skus/main.tsp#L151)  
**Correlation:** `matched`  
**Recommendation (override-operation-resource-name):** Set the optional resource-name argument on the ARM resource decorator for `getByBillingProfile` to a distinct value such as `SkuBillingProfile`, and use the same value for every operation that belongs to this resolved resource. If the operations are currently declared independently, refactor them into one resource operation interface so the name is defined once.

**Evidence:**

- `getByBillingProfile` is a `GET` read operation at [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Skus/main.tsp#L151).
- It is declared in interface `Skus` at [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Skus/main.tsp#L34).
- The conflicting operation resolves to `Microsoft.Marketplace/skus`.

**Conflicting resources and operations:**

- [`Microsoft.Marketplace/skus`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Skus/main.tsp#L27)
  - Scope: billing profile scope
  - Resource instance path: `/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/billingProfiles/{billingProfileId}/providers/Microsoft.Marketplace/skus/{skuId}`
  - Operations:
    - [`getByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Skus/main.tsp#L151) — `GET` (read)
    - [`listByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Skus/main.tsp#L77) — `GET` (list)
- [`Microsoft.Marketplace/skus`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Skus/main.tsp#L27)
  - Scope: billing account scope
  - Resource instance path: `/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.Marketplace/skus/{skuId}`
  - Operations:
    - [`getByBillingAccount`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Skus/main.tsp#L118) — `GET` (read)
    - [`listByBillingAccount`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/marketplacecatalog/resource-manager/Microsoft.Marketplace/Skus/main.tsp#L36) — `GET` (list)
