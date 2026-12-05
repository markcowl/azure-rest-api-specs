# provider-or-resource-operation details

- Spec: `specification/billingbenefits/resource-manager/Microsoft.BillingBenefits/BillingBenefits`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/provider-or-resource-operation`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### PORO-B1F36BC4ED47DD32

**Operation:** [`Microsoft.BillingBenefits.DiscountsOperationGroup.scopeList`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/billingbenefits/resource-manager/Microsoft.BillingBenefits/BillingBenefits/routes.tsp#L79)  
**Location:** [`specification/billingbenefits/resource-manager/Microsoft.BillingBenefits/BillingBenefits/routes.tsp:79:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/billingbenefits/resource-manager/Microsoft.BillingBenefits/BillingBenefits/routes.tsp#L79)  
**HTTP:** `GET /{scope}/providers/Microsoft.BillingBenefits/applicableDiscounts`  
**Diagnostic (warning, unclassified):** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (review-operation-classification):** Review the operation's intended role. Use `@providerOperation` or a standard provider template only for a genuine provider operation. If it belongs to a resource, use `@armResourceRead` or `@armResourceList` or a matching template with its registered model. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /{scope}/providers/Microsoft.BillingBenefits/applicableDiscounts`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-295F5A894D664384

**Operation:** [`Microsoft.BillingBenefits.ContributorsOperationGroup.listFromApplicableMacc`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/billingbenefits/resource-manager/Microsoft.BillingBenefits/BillingBenefits/routes.tsp#L115)  
**Location:** [`specification/billingbenefits/resource-manager/Microsoft.BillingBenefits/BillingBenefits/routes.tsp:115:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/billingbenefits/resource-manager/Microsoft.BillingBenefits/BillingBenefits/routes.tsp#L115)  
**HTTP:** `GET /providers/microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.BillingBenefits/applicableMaccs/{systemId}/providers/microsoft.BillingBenefits/applicableContributors`  
**Diagnostic (warning, unclassified):** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (review-operation-classification):** Review the operation's intended role. Use `@providerOperation` or a standard provider template only for a genuine provider operation. If it belongs to a resource, use `@armResourceRead` or `@armResourceList` or a matching template with its registered model. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /providers/microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.BillingBenefits/applicableMaccs/{systemId}/providers/microsoft.BillingBenefits/applicableContributors`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-822D94955F9DB4AF

**Operation:** [`Microsoft.BillingBenefits.ApplicableMaccsOperationGroup.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/billingbenefits/resource-manager/Microsoft.BillingBenefits/BillingBenefits/routes.tsp#L170)  
**Location:** [`specification/billingbenefits/resource-manager/Microsoft.BillingBenefits/BillingBenefits/routes.tsp:170:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/billingbenefits/resource-manager/Microsoft.BillingBenefits/BillingBenefits/routes.tsp#L170)  
**HTTP:** `GET /providers/microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.BillingBenefits/applicableMaccs`  
**Diagnostic (warning, unclassified):** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (review-operation-classification):** Review the operation's intended role. Use `@providerOperation` or a standard provider template only for a genuine provider operation. If it belongs to a resource, use `@armResourceRead` or `@armResourceList` or a matching template with its registered model. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /providers/microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.BillingBenefits/applicableMaccs`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-C2F8689CE2E4DD95

**Operation:** [`Microsoft.BillingBenefits.CreditsOperationGroup.listApplicable`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/billingbenefits/resource-manager/Microsoft.BillingBenefits/BillingBenefits/routes.tsp#L200)  
**Location:** [`specification/billingbenefits/resource-manager/Microsoft.BillingBenefits/BillingBenefits/routes.tsp:200:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/billingbenefits/resource-manager/Microsoft.BillingBenefits/BillingBenefits/routes.tsp#L200)  
**HTTP:** `GET /{scope}/providers/Microsoft.BillingBenefits/applicableCredits`  
**Diagnostic (warning, unclassified):** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (review-operation-classification):** Review the operation's intended role. Use `@providerOperation` or a standard provider template only for a genuine provider operation. If it belongs to a resource, use `@armResourceRead` or `@armResourceList` or a matching template with its registered model. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /{scope}/providers/Microsoft.BillingBenefits/applicableCredits`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-9CDEE29E2F6A40C7

**Operation:** [`Microsoft.BillingBenefits.ConditionalCreditsOperationGroup.scopeList`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/billingbenefits/resource-manager/Microsoft.BillingBenefits/BillingBenefits/routes.tsp#L219)  
**Location:** [`specification/billingbenefits/resource-manager/Microsoft.BillingBenefits/BillingBenefits/routes.tsp:219:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/billingbenefits/resource-manager/Microsoft.BillingBenefits/BillingBenefits/routes.tsp#L219)  
**HTTP:** `GET /{scope}/providers/Microsoft.BillingBenefits/applicableConditionalCredits`  
**Diagnostic (warning, unclassified):** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (review-operation-classification):** Review the operation's intended role. Use `@providerOperation` or a standard provider template only for a genuine provider operation. If it belongs to a resource, use `@armResourceRead` or `@armResourceList` or a matching template with its registered model. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /{scope}/providers/Microsoft.BillingBenefits/applicableConditionalCredits`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-9D227D67F49CFAFD

**Operation:** [`Microsoft.BillingBenefits.ConditionalCreditContributorsOperationGroup.listFromApplicableConditionalCredit`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/billingbenefits/resource-manager/Microsoft.BillingBenefits/BillingBenefits/routes.tsp#L242)  
**Location:** [`specification/billingbenefits/resource-manager/Microsoft.BillingBenefits/BillingBenefits/routes.tsp:242:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/billingbenefits/resource-manager/Microsoft.BillingBenefits/BillingBenefits/routes.tsp#L242)  
**HTTP:** `GET /providers/microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.BillingBenefits/applicableConditionalCredits/{systemId}/providers/microsoft.BillingBenefits/applicableContributors`  
**Diagnostic (warning, unclassified):** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (review-operation-classification):** Review the operation's intended role. Use `@providerOperation` or a standard provider template only for a genuine provider operation. If it belongs to a resource, use `@armResourceRead` or `@armResourceList` or a matching template with its registered model. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /providers/microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.BillingBenefits/applicableConditionalCredits/{systemId}/providers/microsoft.BillingBenefits/applicableContributors`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.
