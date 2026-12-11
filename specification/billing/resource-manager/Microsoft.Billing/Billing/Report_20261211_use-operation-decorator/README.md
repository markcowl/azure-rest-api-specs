# use-operation-decorator details

- Spec: `specification/billing/resource-manager/Microsoft.Billing/Billing`
- Source commit: `4cc015901d05fa33f72a4c24f0fcd6b1ba441e64`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/use-operation-decorator`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261211_use-operation-decorator/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### UOD-09F031159BB5113F

**Operation:** [`Microsoft.Billing.AvailableBalances.getByBillingAccount`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/billing/resource-manager/Microsoft.Billing/Billing/AvailableBalance.tsp#L55)  
**Location:** [`specification/billing/resource-manager/Microsoft.Billing/Billing/AvailableBalance.tsp:55:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/billing/resource-manager/Microsoft.Billing/Billing/AvailableBalance.tsp#L55)  
**HTTP:** `GET /providers/Microsoft.Billing/billingAccounts/{billingAccountName}/availableBalance/default`  
**Diagnostic (warning, missing-resource-decorator):** Resource GET operation must be decorated with @armResourceRead or @armResourceList or @armResourceAction or @extensionResourceOperation or @legacyResourceOperation or @builtInResourceOperation or @legacyExtensionResourceOperation. Generic ARM resource operation decorators must use operationType "read" or "list" or "action".  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Confirm this is a resource operation and preserve its intended wire contract. For the reported verb, use `@armResourceRead` or `@armResourceList` or `@armResourceAction` or `@extensionResourceOperation` or `@legacyResourceOperation` or `@builtInResourceOperation` or `@legacyExtensionResourceOperation` with the exact appropriate resource model(s), or use a matching standard template. For a generic decorator, select operationType `"read"` or `"list"` or `"action"`. Inspect inherited decorators and correct conflicting registrations rather than stacking decorators. If the operation is genuinely provider-scoped, review its parameter and decorator classification first. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /providers/Microsoft.Billing/billingAccounts/{billingAccountName}/availableBalance/default`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### UOD-164B7BA825CF7245

**Operation:** [`Microsoft.Billing.AvailableBalanceOperationGroup.getByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/billing/resource-manager/Microsoft.Billing/Billing/AvailableBalance.tsp#L77)  
**Location:** [`specification/billing/resource-manager/Microsoft.Billing/Billing/AvailableBalance.tsp:77:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/billing/resource-manager/Microsoft.Billing/Billing/AvailableBalance.tsp#L77)  
**HTTP:** `GET /providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/availableBalance/default`  
**Diagnostic (warning, missing-resource-decorator):** Resource GET operation must be decorated with @armResourceRead or @armResourceList or @armResourceAction or @extensionResourceOperation or @legacyResourceOperation or @builtInResourceOperation or @legacyExtensionResourceOperation. Generic ARM resource operation decorators must use operationType "read" or "list" or "action".  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Confirm this is a resource operation and preserve its intended wire contract. For the reported verb, use `@armResourceRead` or `@armResourceList` or `@armResourceAction` or `@extensionResourceOperation` or `@legacyResourceOperation` or `@builtInResourceOperation` or `@legacyExtensionResourceOperation` with the exact appropriate resource model(s), or use a matching standard template. For a generic decorator, select operationType `"read"` or `"list"` or `"action"`. Inspect inherited decorators and correct conflicting registrations rather than stacking decorators. If the operation is genuinely provider-scoped, review its parameter and decorator classification first. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/availableBalance/default`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### UOD-C465099916D09FC1

**Operation:** [`Microsoft.Billing.Customers.createOrUpdateByCustomer`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp#L302)  
**Location:** [`specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp:302:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp#L302)  
**HTTP:** `PUT /providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/customers/{customerName}/policies/default`  
**Diagnostic (warning, invalid-operation-type):** Resource PUT operation decorator @legacyExtensionResourceOperation must use operationType "createOrUpdate".  
**Correlation:** `matched`  
**Recommendation (correct-generic-operation-type):** If the resource classification and HTTP verb are intended, correct operationType on `@legacyExtensionResourceOperation` to `"createOrUpdate"`. Choose the value matching actual semantics (GET permits read, list, or action), retain the exact resource model arguments, and inspect inherited template registrations. Do not add a public decorator alone: every generic decorator's operationType is checked. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `PUT /providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/customers/{customerName}/policies/default`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `PUT`.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Billing/billingAccounts/billingProfiles/customers`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp#L14)
  - Scope: billing profile scope
  - Resource instance path: `/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/customers/{customerName}`
  - Operations:
    - [`billingRequestsListByCustomer`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp#L195) — `GET` (action)
    - [`billingSubscriptionsListByCustomer`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp#L277) — `GET` (action)
    - [`checkAccessByCustomer`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp#L182) — `POST` (action)
    - [`createByCustomer`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp#L248) — `POST` (action)
    - [`createOrUpdateByCustomer`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp#L293) — `PUT` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp#L105) — `GET` (read)
    - [`listByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp#L113) — `GET` (list)
    - [`listByCustomer`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp#L167) — `GET` (action)
    - [`resolveByCustomer`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp#L262) — `POST` (action)
    - [`transactionsListByCustomer`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/billing/resource-manager/Microsoft.Billing/Billing/Customer.tsp#L315) — `GET` (action)
