# Categorized ARM operation findings

- Spec: `specification/billingbenefits/resource-manager/Microsoft.BillingBenefits/BillingBenefits`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Unregistered resource (1)

### PORO-822D94955F9DB4AF — Unregistered resource

**Operation:** [`Microsoft.BillingBenefits.ApplicableMaccsOperationGroup.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/billingbenefits/resource-manager/Microsoft.BillingBenefits/BillingBenefits/routes.tsp#L170)  
**HTTP:** `GET /providers/microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.BillingBenefits/applicableMaccs`  
**Origin:** [Rule diagnostic](README.md#poro-822d94955f9db4af)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** If `Microsoft.BillingBenefits.ApplicableMacc` is the resource for this route, register it with the appropriate ARM resource registration decorator or resource template, and associate this operation with it using the appropriate resource operation decorator or template.

**Evidence:**

- The successful response uses ARM resource model `Microsoft.BillingBenefits.ApplicableMacc`, which is not registered.
- Successful response 200 body: `Microsoft.BillingBenefits.ApplicableMaccList` (resource-list).

## Needs review (5)

### PORO-B1F36BC4ED47DD32 — Needs review

**Operation:** [`Microsoft.BillingBenefits.DiscountsOperationGroup.scopeList`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/billingbenefits/resource-manager/Microsoft.BillingBenefits/BillingBenefits/routes.tsp#L79)  
**HTTP:** `GET /{scope}/providers/Microsoft.BillingBenefits/applicableDiscounts`  
**Origin:** [Rule diagnostic](README.md#poro-b1f36bc4ed47dd32)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Microsoft.BillingBenefits.DiscountList` (resource-list).

### PORO-295F5A894D664384 — Needs review

**Operation:** [`Microsoft.BillingBenefits.ContributorsOperationGroup.listFromApplicableMacc`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/billingbenefits/resource-manager/Microsoft.BillingBenefits/BillingBenefits/routes.tsp#L115)  
**HTTP:** `GET /providers/microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.BillingBenefits/applicableMaccs/{systemId}/providers/microsoft.BillingBenefits/applicableContributors`  
**Origin:** [Rule diagnostic](README.md#poro-295f5a894d664384)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Microsoft.BillingBenefits.ContributorList` (resource-list).

### PORO-C2F8689CE2E4DD95 — Needs review

**Operation:** [`Microsoft.BillingBenefits.CreditsOperationGroup.listApplicable`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/billingbenefits/resource-manager/Microsoft.BillingBenefits/BillingBenefits/routes.tsp#L200)  
**HTTP:** `GET /{scope}/providers/Microsoft.BillingBenefits/applicableCredits`  
**Origin:** [Rule diagnostic](README.md#poro-c2f8689ce2e4dd95)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Microsoft.BillingBenefits.CreditsList` (resource-list).

### PORO-9CDEE29E2F6A40C7 — Needs review

**Operation:** [`Microsoft.BillingBenefits.ConditionalCreditsOperationGroup.scopeList`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/billingbenefits/resource-manager/Microsoft.BillingBenefits/BillingBenefits/routes.tsp#L219)  
**HTTP:** `GET /{scope}/providers/Microsoft.BillingBenefits/applicableConditionalCredits`  
**Origin:** [Rule diagnostic](README.md#poro-9cdee29e2f6a40c7)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Microsoft.BillingBenefits.ConditionalCreditList` (resource-list).

### PORO-9D227D67F49CFAFD — Needs review

**Operation:** [`Microsoft.BillingBenefits.ConditionalCreditContributorsOperationGroup.listFromApplicableConditionalCredit`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/billingbenefits/resource-manager/Microsoft.BillingBenefits/BillingBenefits/routes.tsp#L242)  
**HTTP:** `GET /providers/microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.BillingBenefits/applicableConditionalCredits/{systemId}/providers/microsoft.BillingBenefits/applicableContributors`  
**Origin:** [Rule diagnostic](README.md#poro-9d227d67f49cfafd)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Microsoft.BillingBenefits.ConditionalCreditContributorList` (resource-list).
