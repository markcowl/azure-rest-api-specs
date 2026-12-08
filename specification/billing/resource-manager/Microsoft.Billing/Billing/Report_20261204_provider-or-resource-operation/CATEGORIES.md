# Categorized ARM operation findings

- Spec: `specification/billing/resource-manager/Microsoft.Billing/Billing`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Provider operation (1)

### PORO-9D847FC5A73348D1 — Provider operation

**Operation:** [`Microsoft.Billing.Operations.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/billing/resource-manager/Microsoft.Billing/Billing/main.tsp#L94)  
**HTTP:** `GET /providers/Microsoft.Billing/operations`  
**Origin:** [Rule diagnostic](README.md#poro-9d847fc5a73348d1)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** If this operation is genuinely provider-scoped, add `@providerOperation` or use a provider operation template.

**Evidence:**

- Tenant provider route; no registered resource instance matched.
- Successful response 200 body: `Microsoft.Billing.OperationListResult` (other).

## Needs review (3)

### PORO-1692D01C1C5B7F58 — Needs review

**Operation:** [`Microsoft.Billing.AvailableBalances.getByBillingAccount`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/billing/resource-manager/Microsoft.Billing/Billing/AvailableBalance.tsp#L55)  
**HTTP:** `GET /providers/Microsoft.Billing/billingAccounts/{billingAccountName}/availableBalance/default`  
**Origin:** [Rule diagnostic](README.md#poro-1692d01c1c5b7f58)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Microsoft.Billing.AvailableBalance` (resource).

### PORO-2635EE266A6A4F95 — Needs review

**Operation:** [`Microsoft.Billing.AvailableBalanceOperationGroup.getByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/billing/resource-manager/Microsoft.Billing/Billing/AvailableBalance.tsp#L77)  
**HTTP:** `GET /providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/availableBalance/default`  
**Origin:** [Rule diagnostic](README.md#poro-2635ee266a6a4f95)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Microsoft.Billing.AvailableBalance` (resource).

### PORO-19BACB75A4552613 — Needs review

**Operation:** [`Microsoft.Billing.InvoicesOperationGroup.downloadDocumentsByBillingSubscription`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/billing/resource-manager/Microsoft.Billing/Billing/routes.tsp#L46)  
**HTTP:** `POST /providers/Microsoft.Billing/billingAccounts/default/billingSubscriptions/{subscriptionId}/downloadDocuments`  
**Origin:** [Rule diagnostic](README.md#poro-19bacb75a4552613)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
