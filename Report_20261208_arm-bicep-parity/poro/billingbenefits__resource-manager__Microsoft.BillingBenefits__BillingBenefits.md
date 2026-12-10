# PORO violations: billingbenefits › Microsoft.BillingBenefits/BillingBenefits

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [billingbenefits › Microsoft.BillingBenefits/BillingBenefits](../specs/billingbenefits__resource-manager__Microsoft.BillingBenefits__BillingBenefits.md)

## Type/function not in Bicep (6)

- [PORO-9CDEE29E2F6A40C7](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/billingbenefits/resource-manager/Microsoft.BillingBenefits/BillingBenefits/routes.tsp#L219) `needs-review` GET `/{scope}/providers/Microsoft.BillingBenefits/applicableConditionalCredits` — `scopeList`
  - Bicep has no resource type `Microsoft.BillingBenefits/applicableConditionalCredits` in `billingbenefits_0`, `billingbenefits_1`.
- [PORO-C2F8689CE2E4DD95](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/billingbenefits/resource-manager/Microsoft.BillingBenefits/BillingBenefits/routes.tsp#L200) `needs-review` GET `/{scope}/providers/Microsoft.BillingBenefits/applicableCredits` — `listApplicable`
  - Bicep has no resource type `Microsoft.BillingBenefits/applicableCredits` in `billingbenefits_0`, `billingbenefits_1`.
- [PORO-B1F36BC4ED47DD32](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/billingbenefits/resource-manager/Microsoft.BillingBenefits/BillingBenefits/routes.tsp#L79) `needs-review` GET `/{scope}/providers/Microsoft.BillingBenefits/applicableDiscounts` — `scopeList`
  - Bicep has no resource type `Microsoft.BillingBenefits/applicableDiscounts` in `billingbenefits_0`, `billingbenefits_1`.
- [PORO-9D227D67F49CFAFD](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/billingbenefits/resource-manager/Microsoft.BillingBenefits/BillingBenefits/routes.tsp#L242) `needs-review` GET `/providers/microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.BillingBenefits/applicableConditionalCredits/{systemId}/providers/microsoft.BillingBenefits/applicableContributors` — `listFromApplicableConditionalCredit`
  - Bicep has no resource type `microsoft.BillingBenefits/applicableContributors` in `billingbenefits_0`, `billingbenefits_1`.
- [PORO-822D94955F9DB4AF](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/billingbenefits/resource-manager/Microsoft.BillingBenefits/BillingBenefits/routes.tsp#L170) `unregistered-resource` GET `/providers/microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.BillingBenefits/applicableMaccs` — `list`
  - Bicep has no resource type `Microsoft.BillingBenefits/applicableMaccs` in `billingbenefits_0`, `billingbenefits_1`.
- [PORO-295F5A894D664384](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/billingbenefits/resource-manager/Microsoft.BillingBenefits/BillingBenefits/routes.tsp#L115) `needs-review` GET `/providers/microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.BillingBenefits/applicableMaccs/{systemId}/providers/microsoft.BillingBenefits/applicableContributors` — `listFromApplicableMacc`
  - Bicep has no resource type `microsoft.BillingBenefits/applicableContributors` in `billingbenefits_0`, `billingbenefits_1`.
