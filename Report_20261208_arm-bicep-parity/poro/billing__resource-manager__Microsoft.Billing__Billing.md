# PORO violations: billing › Microsoft.Billing/Billing

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [billing › Microsoft.Billing/Billing](../specs/billing__resource-manager__Microsoft.Billing__Billing.md)

## Fixes a Bicep issue (2)

- [PORO-1692D01C1C5B7F58](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/billing/resource-manager/Microsoft.Billing/Billing/AvailableBalance.tsp#L55) `needs-review` GET `/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/availableBalance/default` — `getByBillingAccount`
  - Resolving it fixes `Microsoft.Billing/billingAccounts/availableBalance`.
  - Bicep issue: [specification/billing/resource-manager/Microsoft.Billing/Billing|register-resource|resource.not-recognized|Microsoft.Billing/billingAccounts/availableBalance|TypeSpec declares GET `getByBillingAccount` for `Microsoft.Billing/billingAccounts/availableBalance`, but as provider operations; resolveArmResources returns no resource of this type.](../specs/billing__resource-manager__Microsoft.Billing__Billing.md#register-resource-1)
- [PORO-2635EE266A6A4F95](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/billing/resource-manager/Microsoft.Billing/Billing/AvailableBalance.tsp#L77) `needs-review` GET `/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/availableBalance/default` — `getByBillingProfile`
  - Resolving it fixes `Microsoft.Billing/billingAccounts/billingProfiles/availableBalance`.
  - Bicep issue: [specification/billing/resource-manager/Microsoft.Billing/Billing|register-resource|resource.not-recognized|Microsoft.Billing/billingAccounts/billingProfiles/availableBalance|TypeSpec declares GET `getByBillingProfile` for `Microsoft.Billing/billingAccounts/billingProfiles/availableBalance`, but as provider operations; resolveArmResources returns no resource of this type.](../specs/billing__resource-manager__Microsoft.Billing__Billing.md#register-resource-2)

## No change to Bicep types (1)

- [PORO-19BACB75A4552613](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/billing/resource-manager/Microsoft.Billing/Billing/routes.tsp#L46) `needs-review` POST `/providers/Microsoft.Billing/billingAccounts/default/billingSubscriptions/{subscriptionId}/downloadDocuments` — `downloadDocumentsByBillingSubscription`
  - POST `downloadDocuments` is not a list* action; Bicep only exposes list* actions as functions.

## Type/function not in Bicep (1)

- [PORO-9D847FC5A73348D1](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/billing/resource-manager/Microsoft.Billing/Billing/main.tsp#L94) `provider-operation` GET `/providers/Microsoft.Billing/operations` — `list`
  - Bicep has no resource type `Microsoft.Billing/operations` in `billing`.
