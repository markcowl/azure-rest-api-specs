# model-as-resource details

- Spec: `specification/billing/resource-manager/Microsoft.Billing/Billing`
- Source commit: `9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/model-as-resource`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261211_model-as-resource/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### MAR-3B3CBE1AEAFB39D5

**Operation:** [`Microsoft.Billing.BillingAccounts.billingRequestsListByBillingAccount`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingAccount.tsp#L195)  
**Location:** [`specification/billing/resource-manager/Microsoft.Billing/Billing/BillingAccount.tsp:195:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingAccount.tsp#L195)  
**HTTP:** `GET /providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingRequests`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingRequests`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Billing/billingAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingAccount.tsp#L13)
  - Scope: billing account scope
  - Resource instance path: `/providers/Microsoft.Billing/billingAccounts/{billingAccountName}`
  - Operations:
    - [`addPaymentTerms`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingAccount.tsp#L74) — `POST` (action)
    - [`billingRequestsListByBillingAccount`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingAccount.tsp#L186) — `GET` (action)
    - [`cancelPaymentTerms`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingAccount.tsp#L88) — `POST` (action)
    - [`checkAccessByBillingAccount`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingAccount.tsp#L172) — `POST` (action)
    - [`confirmTransition`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingAccount.tsp#L106) — `POST` (action)
    - [`createByBillingAccount`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingAccount.tsp#L239) — `POST` (action)
    - [`downloadDocumentsByBillingAccount`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingAccount.tsp#L319) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingAccount.tsp#L36) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingAccount.tsp#L61) — `GET` (list)
    - [`listByBillingAccount`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingAccount.tsp#L156) — `GET` (action)
    - [`listInvoiceSectionsByCreateSubscriptionPermission`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingAccount.tsp#L119) — `POST` (action)
    - [`reservationsListByBillingAccount`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingAccount.tsp#L340) — `GET` (action)
    - [`resolveByBillingAccount`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingAccount.tsp#L253) — `POST` (action)
    - [`savingsPlansListByBillingAccount`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingAccount.tsp#L268) — `GET` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingAccount.tsp#L47) — `PATCH` (update)
    - [`validatePaymentTerms`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingAccount.tsp#L142) — `POST` (action)

### MAR-C134F5F2BC2562A0

**Operation:** [`Microsoft.Billing.BillingAccounts.savingsPlansListByBillingAccount`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingAccount.tsp#L275)  
**Location:** [`specification/billing/resource-manager/Microsoft.Billing/Billing/BillingAccount.tsp:275:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingAccount.tsp#L275)  
**HTTP:** `GET /providers/Microsoft.Billing/billingAccounts/{billingAccountName}/savingsPlans`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /providers/Microsoft.Billing/billingAccounts/{billingAccountName}/savingsPlans`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Billing/billingAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingAccount.tsp#L13)
  - Scope: billing account scope
  - Resource instance path: `/providers/Microsoft.Billing/billingAccounts/{billingAccountName}`
  - Operations:
    - [`addPaymentTerms`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingAccount.tsp#L74) — `POST` (action)
    - [`billingRequestsListByBillingAccount`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingAccount.tsp#L186) — `GET` (action)
    - [`cancelPaymentTerms`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingAccount.tsp#L88) — `POST` (action)
    - [`checkAccessByBillingAccount`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingAccount.tsp#L172) — `POST` (action)
    - [`confirmTransition`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingAccount.tsp#L106) — `POST` (action)
    - [`createByBillingAccount`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingAccount.tsp#L239) — `POST` (action)
    - [`downloadDocumentsByBillingAccount`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingAccount.tsp#L319) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingAccount.tsp#L36) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingAccount.tsp#L61) — `GET` (list)
    - [`listByBillingAccount`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingAccount.tsp#L156) — `GET` (action)
    - [`listInvoiceSectionsByCreateSubscriptionPermission`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingAccount.tsp#L119) — `POST` (action)
    - [`reservationsListByBillingAccount`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingAccount.tsp#L340) — `GET` (action)
    - [`resolveByBillingAccount`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingAccount.tsp#L253) — `POST` (action)
    - [`savingsPlansListByBillingAccount`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingAccount.tsp#L268) — `GET` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingAccount.tsp#L47) — `PATCH` (update)
    - [`validatePaymentTerms`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingAccount.tsp#L142) — `POST` (action)

### MAR-7935BB178E847C39

**Operation:** [`Microsoft.Billing.BillingAccounts.reservationsListByBillingAccount`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingAccount.tsp#L347)  
**Location:** [`specification/billing/resource-manager/Microsoft.Billing/Billing/BillingAccount.tsp:347:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingAccount.tsp#L347)  
**HTTP:** `GET /providers/Microsoft.Billing/billingAccounts/{billingAccountName}/reservations`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /providers/Microsoft.Billing/billingAccounts/{billingAccountName}/reservations`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Billing/billingAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingAccount.tsp#L13)
  - Scope: billing account scope
  - Resource instance path: `/providers/Microsoft.Billing/billingAccounts/{billingAccountName}`
  - Operations:
    - [`addPaymentTerms`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingAccount.tsp#L74) — `POST` (action)
    - [`billingRequestsListByBillingAccount`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingAccount.tsp#L186) — `GET` (action)
    - [`cancelPaymentTerms`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingAccount.tsp#L88) — `POST` (action)
    - [`checkAccessByBillingAccount`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingAccount.tsp#L172) — `POST` (action)
    - [`confirmTransition`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingAccount.tsp#L106) — `POST` (action)
    - [`createByBillingAccount`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingAccount.tsp#L239) — `POST` (action)
    - [`downloadDocumentsByBillingAccount`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingAccount.tsp#L319) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingAccount.tsp#L36) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingAccount.tsp#L61) — `GET` (list)
    - [`listByBillingAccount`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingAccount.tsp#L156) — `GET` (action)
    - [`listInvoiceSectionsByCreateSubscriptionPermission`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingAccount.tsp#L119) — `POST` (action)
    - [`reservationsListByBillingAccount`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingAccount.tsp#L340) — `GET` (action)
    - [`resolveByBillingAccount`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingAccount.tsp#L253) — `POST` (action)
    - [`savingsPlansListByBillingAccount`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingAccount.tsp#L268) — `GET` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingAccount.tsp#L47) — `PATCH` (update)
    - [`validatePaymentTerms`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingAccount.tsp#L142) — `POST` (action)

### MAR-C92C8485451BA255

**Operation:** [`Microsoft.Billing.BillingProfiles.billingRequestsListByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L145)  
**Location:** [`specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp:145:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L145)  
**HTTP:** `GET /providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/billingRequests`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/billingRequests`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Billing/billingAccounts/billingProfiles`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L14)
  - Scope: billing profile scope
  - Resource instance path: `/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}`
  - Operations:
    - [`billingRequestsListByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L136) — `GET` (action)
    - [`checkAccessByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L109) — `POST` (action)
    - [`createByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L189) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L49) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L69) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L38) — `GET` (read)
    - [`invoicesListByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L218) — `GET` (action)
    - [`listByBillingAccount`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L80) — `GET` (list)
    - [`listByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L93) — `GET` (action)
    - [`productsListByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L282) — `GET` (action)
    - [`reservationsListByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L335) — `GET` (action)
    - [`resolveByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L203) — `POST` (action)
    - [`transactionsListByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L386) — `GET` (action)
    - [`validateDeleteEligibility`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L123) — `POST` (action)

### MAR-4837052881531108

**Operation:** [`Microsoft.Billing.BillingProfiles.invoicesListByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L227)  
**Location:** [`specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp:227:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L227)  
**HTTP:** `GET /providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/invoices`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/invoices`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Billing/billingAccounts/billingProfiles`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L14)
  - Scope: billing profile scope
  - Resource instance path: `/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}`
  - Operations:
    - [`billingRequestsListByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L136) — `GET` (action)
    - [`checkAccessByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L109) — `POST` (action)
    - [`createByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L189) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L49) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L69) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L38) — `GET` (read)
    - [`invoicesListByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L218) — `GET` (action)
    - [`listByBillingAccount`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L80) — `GET` (list)
    - [`listByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L93) — `GET` (action)
    - [`productsListByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L282) — `GET` (action)
    - [`reservationsListByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L335) — `GET` (action)
    - [`resolveByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L203) — `POST` (action)
    - [`transactionsListByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L386) — `GET` (action)
    - [`validateDeleteEligibility`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L123) — `POST` (action)

### MAR-F482345EC5B5C5EA

**Operation:** [`Microsoft.Billing.BillingProfiles.productsListByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L291)  
**Location:** [`specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp:291:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L291)  
**HTTP:** `GET /providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/products`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/products`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Billing/billingAccounts/billingProfiles`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L14)
  - Scope: billing profile scope
  - Resource instance path: `/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}`
  - Operations:
    - [`billingRequestsListByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L136) — `GET` (action)
    - [`checkAccessByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L109) — `POST` (action)
    - [`createByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L189) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L49) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L69) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L38) — `GET` (read)
    - [`invoicesListByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L218) — `GET` (action)
    - [`listByBillingAccount`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L80) — `GET` (list)
    - [`listByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L93) — `GET` (action)
    - [`productsListByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L282) — `GET` (action)
    - [`reservationsListByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L335) — `GET` (action)
    - [`resolveByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L203) — `POST` (action)
    - [`transactionsListByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L386) — `GET` (action)
    - [`validateDeleteEligibility`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L123) — `POST` (action)

### MAR-D455F454EEE5793B

**Operation:** [`Microsoft.Billing.BillingProfiles.reservationsListByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L342)  
**Location:** [`specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp:342:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L342)  
**HTTP:** `GET /providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/reservations`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/reservations`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Billing/billingAccounts/billingProfiles`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L14)
  - Scope: billing profile scope
  - Resource instance path: `/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}`
  - Operations:
    - [`billingRequestsListByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L136) — `GET` (action)
    - [`checkAccessByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L109) — `POST` (action)
    - [`createByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L189) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L49) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L69) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L38) — `GET` (read)
    - [`invoicesListByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L218) — `GET` (action)
    - [`listByBillingAccount`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L80) — `GET` (list)
    - [`listByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L93) — `GET` (action)
    - [`productsListByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L282) — `GET` (action)
    - [`reservationsListByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L335) — `GET` (action)
    - [`resolveByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L203) — `POST` (action)
    - [`transactionsListByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L386) — `GET` (action)
    - [`validateDeleteEligibility`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L123) — `POST` (action)

### MAR-6CD3E5154CF5D887

**Operation:** [`Microsoft.Billing.BillingProfiles.transactionsListByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L395)  
**Location:** [`specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp:395:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L395)  
**HTTP:** `GET /providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/transactions`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/transactions`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Billing/billingAccounts/billingProfiles`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L14)
  - Scope: billing profile scope
  - Resource instance path: `/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}`
  - Operations:
    - [`billingRequestsListByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L136) — `GET` (action)
    - [`checkAccessByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L109) — `POST` (action)
    - [`createByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L189) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L49) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L69) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L38) — `GET` (read)
    - [`invoicesListByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L218) — `GET` (action)
    - [`listByBillingAccount`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L80) — `GET` (list)
    - [`listByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L93) — `GET` (action)
    - [`productsListByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L282) — `GET` (action)
    - [`reservationsListByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L335) — `GET` (action)
    - [`resolveByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L203) — `POST` (action)
    - [`transactionsListByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L386) — `GET` (action)
    - [`validateDeleteEligibility`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/BillingProfile.tsp#L123) — `POST` (action)

### MAR-E48DBD10FFAA6D49

**Operation:** [`Microsoft.Billing.Customers.billingRequestsListByCustomer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp#L205)  
**Location:** [`specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp:205:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp#L205)  
**HTTP:** `GET /providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/customers/{customerName}/billingRequests`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/customers/{customerName}/billingRequests`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Billing/billingAccounts/billingProfiles/customers`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp#L14)
  - Scope: billing profile scope
  - Resource instance path: `/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/customers/{customerName}`
  - Operations:
    - [`billingRequestsListByCustomer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp#L195) — `GET` (action)
    - [`billingSubscriptionsListByCustomer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp#L277) — `GET` (action)
    - [`checkAccessByCustomer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp#L182) — `POST` (action)
    - [`createByCustomer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp#L248) — `POST` (action)
    - [`createOrUpdateByCustomer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp#L293) — `PUT` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp#L105) — `GET` (read)
    - [`listByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp#L113) — `GET` (list)
    - [`listByCustomer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp#L167) — `GET` (action)
    - [`resolveByCustomer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp#L262) — `POST` (action)
    - [`transactionsListByCustomer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp#L315) — `GET` (action)

### MAR-0D126D17E4BBF622

**Operation:** [`Microsoft.Billing.Customers.billingSubscriptionsListByCustomer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp#L286)  
**Location:** [`specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp:286:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp#L286)  
**HTTP:** `GET /providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/customers/{customerName}/billingSubscriptions`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/customers/{customerName}/billingSubscriptions`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Billing/billingAccounts/billingProfiles/customers`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp#L14)
  - Scope: billing profile scope
  - Resource instance path: `/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/customers/{customerName}`
  - Operations:
    - [`billingRequestsListByCustomer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp#L195) — `GET` (action)
    - [`billingSubscriptionsListByCustomer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp#L277) — `GET` (action)
    - [`checkAccessByCustomer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp#L182) — `POST` (action)
    - [`createByCustomer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp#L248) — `POST` (action)
    - [`createOrUpdateByCustomer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp#L293) — `PUT` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp#L105) — `GET` (read)
    - [`listByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp#L113) — `GET` (list)
    - [`listByCustomer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp#L167) — `GET` (action)
    - [`resolveByCustomer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp#L262) — `POST` (action)
    - [`transactionsListByCustomer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp#L315) — `GET` (action)

### MAR-B2E0F3763CAB7837

**Operation:** [`Microsoft.Billing.Customers.transactionsListByCustomer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp#L324)  
**Location:** [`specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp:324:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp#L324)  
**HTTP:** `GET /providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/customers/{customerName}/transactions`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/customers/{customerName}/transactions`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Billing/billingAccounts/billingProfiles/customers`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp#L14)
  - Scope: billing profile scope
  - Resource instance path: `/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/customers/{customerName}`
  - Operations:
    - [`billingRequestsListByCustomer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp#L195) — `GET` (action)
    - [`billingSubscriptionsListByCustomer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp#L277) — `GET` (action)
    - [`checkAccessByCustomer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp#L182) — `POST` (action)
    - [`createByCustomer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp#L248) — `POST` (action)
    - [`createOrUpdateByCustomer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp#L293) — `PUT` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp#L105) — `GET` (read)
    - [`listByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp#L113) — `GET` (list)
    - [`listByCustomer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp#L167) — `GET` (action)
    - [`resolveByCustomer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp#L262) — `POST` (action)
    - [`transactionsListByCustomer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp#L315) — `GET` (action)

### MAR-60313CA8552EC178

**Operation:** [`Microsoft.Billing.CustomerOperationGroup.billingSubscriptionsListByCustomerAtBillingAccount`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp#L529)  
**Location:** [`specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp:529:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp#L529)  
**HTTP:** `GET /providers/Microsoft.Billing/billingAccounts/{billingAccountName}/customers/{customerName}/billingSubscriptions`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /providers/Microsoft.Billing/billingAccounts/{billingAccountName}/customers/{customerName}/billingSubscriptions`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Billing/billingAccounts/customers`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp#L14)
  - Scope: billing account scope
  - Resource instance path: `/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/customers/{customerName}`
  - Operations:
    - [`billingSubscriptionsListByCustomerAtBillingAccount`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp#L520) — `GET` (action)
    - [`getByBillingAccount`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp#L443) — `GET` (read)
    - [`listByBillingAccount`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp#L451) — `GET` (list)
    - [`listByCustomer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp#L536) — `GET` (action)
    - [`listByCustomerAtBillingAccount`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp#L505) — `GET` (action)

### MAR-A839C8AD86FE0678

**Operation:** [`Microsoft.Billing.CustomerOperationGroup.listByCustomer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp#L546)  
**Location:** [`specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp:546:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp#L546)  
**HTTP:** `GET /providers/Microsoft.Billing/billingAccounts/{billingAccountName}/customers/{customerName}/products`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /providers/Microsoft.Billing/billingAccounts/{billingAccountName}/customers/{customerName}/products`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Billing/billingAccounts/customers`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp#L14)
  - Scope: billing account scope
  - Resource instance path: `/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/customers/{customerName}`
  - Operations:
    - [`billingSubscriptionsListByCustomerAtBillingAccount`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp#L520) — `GET` (action)
    - [`getByBillingAccount`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp#L443) — `GET` (read)
    - [`listByBillingAccount`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp#L451) — `GET` (list)
    - [`listByCustomer`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp#L536) — `GET` (action)
    - [`listByCustomerAtBillingAccount`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp#L505) — `GET` (action)

### MAR-46F4336C3CD88454

**Operation:** [`Microsoft.Billing.EnrollmentAccountOperationGroup.billingSubscriptionsListByEnrollmentAccount`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/EnrollmentAccount.tsp#L282)  
**Location:** [`specification/billing/resource-manager/Microsoft.Billing/Billing/EnrollmentAccount.tsp:282:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/EnrollmentAccount.tsp#L282)  
**HTTP:** `GET /providers/Microsoft.Billing/billingAccounts/{billingAccountName}/enrollmentAccounts/{enrollmentAccountName}/billingSubscriptions`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /providers/Microsoft.Billing/billingAccounts/{billingAccountName}/enrollmentAccounts/{enrollmentAccountName}/billingSubscriptions`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Billing/billingAccounts/enrollmentAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/EnrollmentAccount.tsp#L14)
  - Scope: billing account scope
  - Resource instance path: `/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/enrollmentAccounts/{enrollmentAccountName}`
  - Operations:
    - [`billingSubscriptionsListByEnrollmentAccount`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/EnrollmentAccount.tsp#L273) — `GET` (action)
    - [`checkAccessByEnrollmentAccount`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/EnrollmentAccount.tsp#L260) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/EnrollmentAccount.tsp#L189) — `GET` (read)
    - [`listByBillingAccount`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/EnrollmentAccount.tsp#L197) — `GET` (list)
    - [`listByEnrollmentAccount`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/EnrollmentAccount.tsp#L245) — `GET` (action)

### MAR-9D9E33E7FA912D6B

**Operation:** [`Microsoft.Billing.Invoices.listByInvoice`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/Invoice.tsp#L191)  
**Location:** [`specification/billing/resource-manager/Microsoft.Billing/Billing/Invoice.tsp:191:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/Invoice.tsp#L191)  
**HTTP:** `GET /providers/Microsoft.Billing/billingAccounts/{billingAccountName}/invoices/{invoiceName}/transactions`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /providers/Microsoft.Billing/billingAccounts/{billingAccountName}/invoices/{invoiceName}/transactions`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Billing/billingAccounts/invoices`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/Invoice.tsp#L14)
  - Scope: billing account scope
  - Resource instance path: `/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/invoices/{invoiceName}`
  - Operations:
    - [`amend`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/Invoice.tsp#L135) — `POST` (action)
    - [`downloadByBillingAccount`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/Invoice.tsp#L148) — `POST` (action)
    - [`downloadSummaryByBillingAccount`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/Invoice.tsp#L169) — `POST` (action)
    - [`getByBillingAccount`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/Invoice.tsp#L67) — `GET` (read)
    - [`getTransactionSummaryByInvoice`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/Invoice.tsp#L247) — `GET` (action)
    - [`listByBillingAccount`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/Invoice.tsp#L75) — `GET` (list)
    - [`listByInvoice`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/Invoice.tsp#L182) — `GET` (action)
    - [`transactionsDownloadByInvoice`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/Invoice.tsp#L234) — `POST` (action)

### MAR-002A3325C5AC3900

**Operation:** [`Microsoft.Billing.InvoiceSections.billingRequestsListByInvoiceSection`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/InvoiceSection.tsp#L158)  
**Location:** [`specification/billing/resource-manager/Microsoft.Billing/Billing/InvoiceSection.tsp:158:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/InvoiceSection.tsp#L158)  
**HTTP:** `GET /providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/invoiceSections/{invoiceSectionName}/billingRequests`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/invoiceSections/{invoiceSectionName}/billingRequests`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Billing/billingAccounts/billingProfiles/invoiceSections`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/InvoiceSection.tsp#L14)
  - Scope: billing profile scope
  - Resource instance path: `/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/invoiceSections/{invoiceSectionName}`
  - Operations:
    - [`billingRequestsListByInvoiceSection`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/InvoiceSection.tsp#L149) — `GET` (action)
    - [`billingSubscriptionsListByInvoiceSection`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/InvoiceSection.tsp#L231) — `GET` (action)
    - [`checkAccessByInvoiceSection`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/InvoiceSection.tsp#L135) — `POST` (action)
    - [`createByInvoiceSection`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/InvoiceSection.tsp#L202) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/InvoiceSection.tsp#L75) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/InvoiceSection.tsp#L95) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/InvoiceSection.tsp#L64) — `GET` (read)
    - [`listByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/InvoiceSection.tsp#L106) — `GET` (list)
    - [`listByInvoiceSection`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/InvoiceSection.tsp#L119) — `GET` (action)
    - [`productsListByInvoiceSection`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/InvoiceSection.tsp#L259) — `GET` (action)
    - [`resolveByInvoiceSection`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/InvoiceSection.tsp#L216) — `POST` (action)
    - [`transactionsListByInvoiceSection`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/InvoiceSection.tsp#L312) — `GET` (action)
    - [`validateDeleteEligibility`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/InvoiceSection.tsp#L247) — `POST` (action)

### MAR-3F2CA2B9ABB0709D

**Operation:** [`Microsoft.Billing.InvoiceSections.billingSubscriptionsListByInvoiceSection`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/InvoiceSection.tsp#L240)  
**Location:** [`specification/billing/resource-manager/Microsoft.Billing/Billing/InvoiceSection.tsp:240:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/InvoiceSection.tsp#L240)  
**HTTP:** `GET /providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/invoiceSections/{invoiceSectionName}/billingSubscriptions`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/invoiceSections/{invoiceSectionName}/billingSubscriptions`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Billing/billingAccounts/billingProfiles/invoiceSections`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/InvoiceSection.tsp#L14)
  - Scope: billing profile scope
  - Resource instance path: `/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/invoiceSections/{invoiceSectionName}`
  - Operations:
    - [`billingRequestsListByInvoiceSection`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/InvoiceSection.tsp#L149) — `GET` (action)
    - [`billingSubscriptionsListByInvoiceSection`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/InvoiceSection.tsp#L231) — `GET` (action)
    - [`checkAccessByInvoiceSection`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/InvoiceSection.tsp#L135) — `POST` (action)
    - [`createByInvoiceSection`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/InvoiceSection.tsp#L202) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/InvoiceSection.tsp#L75) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/InvoiceSection.tsp#L95) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/InvoiceSection.tsp#L64) — `GET` (read)
    - [`listByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/InvoiceSection.tsp#L106) — `GET` (list)
    - [`listByInvoiceSection`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/InvoiceSection.tsp#L119) — `GET` (action)
    - [`productsListByInvoiceSection`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/InvoiceSection.tsp#L259) — `GET` (action)
    - [`resolveByInvoiceSection`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/InvoiceSection.tsp#L216) — `POST` (action)
    - [`transactionsListByInvoiceSection`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/InvoiceSection.tsp#L312) — `GET` (action)
    - [`validateDeleteEligibility`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/InvoiceSection.tsp#L247) — `POST` (action)

### MAR-0539874B2FDB17A0

**Operation:** [`Microsoft.Billing.InvoiceSections.productsListByInvoiceSection`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/InvoiceSection.tsp#L268)  
**Location:** [`specification/billing/resource-manager/Microsoft.Billing/Billing/InvoiceSection.tsp:268:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/InvoiceSection.tsp#L268)  
**HTTP:** `GET /providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/invoiceSections/{invoiceSectionName}/products`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/invoiceSections/{invoiceSectionName}/products`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Billing/billingAccounts/billingProfiles/invoiceSections`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/InvoiceSection.tsp#L14)
  - Scope: billing profile scope
  - Resource instance path: `/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/invoiceSections/{invoiceSectionName}`
  - Operations:
    - [`billingRequestsListByInvoiceSection`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/InvoiceSection.tsp#L149) — `GET` (action)
    - [`billingSubscriptionsListByInvoiceSection`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/InvoiceSection.tsp#L231) — `GET` (action)
    - [`checkAccessByInvoiceSection`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/InvoiceSection.tsp#L135) — `POST` (action)
    - [`createByInvoiceSection`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/InvoiceSection.tsp#L202) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/InvoiceSection.tsp#L75) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/InvoiceSection.tsp#L95) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/InvoiceSection.tsp#L64) — `GET` (read)
    - [`listByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/InvoiceSection.tsp#L106) — `GET` (list)
    - [`listByInvoiceSection`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/InvoiceSection.tsp#L119) — `GET` (action)
    - [`productsListByInvoiceSection`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/InvoiceSection.tsp#L259) — `GET` (action)
    - [`resolveByInvoiceSection`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/InvoiceSection.tsp#L216) — `POST` (action)
    - [`transactionsListByInvoiceSection`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/InvoiceSection.tsp#L312) — `GET` (action)
    - [`validateDeleteEligibility`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/InvoiceSection.tsp#L247) — `POST` (action)

### MAR-2E74D62A6B116927

**Operation:** [`Microsoft.Billing.InvoiceSections.transactionsListByInvoiceSection`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/InvoiceSection.tsp#L321)  
**Location:** [`specification/billing/resource-manager/Microsoft.Billing/Billing/InvoiceSection.tsp:321:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/InvoiceSection.tsp#L321)  
**HTTP:** `GET /providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/invoiceSections/{invoiceSectionName}/transactions`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/invoiceSections/{invoiceSectionName}/transactions`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Billing/billingAccounts/billingProfiles/invoiceSections`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/InvoiceSection.tsp#L14)
  - Scope: billing profile scope
  - Resource instance path: `/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/invoiceSections/{invoiceSectionName}`
  - Operations:
    - [`billingRequestsListByInvoiceSection`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/InvoiceSection.tsp#L149) — `GET` (action)
    - [`billingSubscriptionsListByInvoiceSection`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/InvoiceSection.tsp#L231) — `GET` (action)
    - [`checkAccessByInvoiceSection`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/InvoiceSection.tsp#L135) — `POST` (action)
    - [`createByInvoiceSection`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/InvoiceSection.tsp#L202) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/InvoiceSection.tsp#L75) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/InvoiceSection.tsp#L95) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/InvoiceSection.tsp#L64) — `GET` (read)
    - [`listByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/InvoiceSection.tsp#L106) — `GET` (list)
    - [`listByInvoiceSection`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/InvoiceSection.tsp#L119) — `GET` (action)
    - [`productsListByInvoiceSection`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/InvoiceSection.tsp#L259) — `GET` (action)
    - [`resolveByInvoiceSection`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/InvoiceSection.tsp#L216) — `POST` (action)
    - [`transactionsListByInvoiceSection`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/InvoiceSection.tsp#L312) — `GET` (action)
    - [`validateDeleteEligibility`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/billing/resource-manager/Microsoft.Billing/Billing/InvoiceSection.tsp#L247) — `POST` (action)
