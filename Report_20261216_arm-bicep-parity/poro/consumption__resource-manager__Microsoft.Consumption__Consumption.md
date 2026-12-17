# PORO violations: consumption › Microsoft.Consumption/Consumption

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [consumption › Microsoft.Consumption/Consumption](../specs/consumption__resource-manager__Microsoft.Consumption__Consumption.md)

## No change to Bicep types (1)

- [PORO-C798ED7C06F9F173](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp#L29) `needs-review` POST `/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/billingPeriods/{billingPeriodName}/providers/Microsoft.Consumption/pricesheets/download` — `downloadByBillingAccountPeriod`
  - POST `download` is not a list* action; Bicep only exposes list* actions as functions.

## Type/function not in Bicep (16)

- [PORO-F9B89364D362764D](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp#L595) `needs-review` GET `/{resourceScope}/providers/Microsoft.Consumption/reservationRecommendationDetails` — `get`
  - Bicep has no resource type `Microsoft.Consumption/reservationRecommendationDetails` in `consumption`.
- [PORO-F7E96DD4136C2286](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp#L256) `needs-review` GET `/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/billingPeriods/{billingPeriodName}/providers/Microsoft.Consumption/balances` — `getForBillingPeriodByBillingAccount`
  - Bicep has no resource type `Microsoft.Consumption/balances` in `consumption`.
- [PORO-0196525969BB41D7](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp#L844) `unregistered-resource` GET `/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/billingProfiles/{billingProfileId}/providers/Microsoft.Consumption/events` — `listByBillingProfile`
  - Bicep has no resource type `Microsoft.Consumption/events` in `consumption`.
- [PORO-022C91F8D9B37D6D](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp#L934) `unregistered-resource` GET `/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/billingProfiles/{billingProfileId}/providers/Microsoft.Consumption/lots` — `listByBillingProfile`
  - Bicep has no resource type `Microsoft.Consumption/lots` in `consumption`.
- [PORO-E214F6BED5177B50](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp#L718) `unregistered-resource` GET `/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/billingProfiles/{billingProfileId}/providers/Microsoft.Consumption/reservationTransactions` — `listByBillingProfile`
  - Bicep has no resource type `Microsoft.Consumption/reservationTransactions` in `consumption`.
- [PORO-1A7904CD6F0753CF](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp#L1008) `unregistered-resource` GET `/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/customers/{customerId}/providers/Microsoft.Consumption/lots` — `listByCustomer`
  - Bicep has no resource type `Microsoft.Consumption/lots` in `consumption`.
- [PORO-6B730ADAD13E6DCE](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp#L227) `needs-review` GET `/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.Consumption/balances` — `getByBillingAccount`
  - Bicep has no resource type `Microsoft.Consumption/balances` in `consumption`.
- [PORO-498C4F7D2C0BCA30](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp#L894) `unregistered-resource` GET `/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.Consumption/events` — `listByBillingAccount`
  - Bicep has no resource type `Microsoft.Consumption/events` in `consumption`.
- [PORO-E210859D98ABBA73](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp#L972) `unregistered-resource` GET `/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.Consumption/lots` — `listByBillingAccount`
  - Bicep has no resource type `Microsoft.Consumption/lots` in `consumption`.
- [PORO-5E49A962EBEF6F8B](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp#L669) `unregistered-resource` GET `/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.Consumption/reservationTransactions` — `list`
  - Bicep has no resource type `Microsoft.Consumption/reservationTransactions` in `consumption`.
- [PORO-D9AFD459CC9A48E2](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp#L444) `unregistered-resource` GET `/providers/Microsoft.Capacity/reservationorders/{reservationOrderId}/providers/Microsoft.Consumption/reservationDetails` — `listByReservationOrder`
  - Bicep has no resource type `Microsoft.Consumption/reservationDetails` in `consumption`.
- [PORO-DAA256C8B251E60B](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp#L297) `unregistered-resource` GET `/providers/Microsoft.Capacity/reservationorders/{reservationOrderId}/providers/Microsoft.Consumption/reservationSummaries` — `listByReservationOrder`
  - Bicep has no resource type `Microsoft.Consumption/reservationSummaries` in `consumption`.
- [PORO-E06E187CFDEC6E33](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp#L480) `unregistered-resource` GET `/providers/Microsoft.Capacity/reservationorders/{reservationOrderId}/reservations/{reservationId}/providers/Microsoft.Consumption/reservationDetails` — `listByReservationOrderAndReservation`
  - Bicep has no resource type `Microsoft.Consumption/reservationDetails` in `consumption`.
- [PORO-32AAE59CC8329390](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp#L339) `unregistered-resource` GET `/providers/Microsoft.Capacity/reservationorders/{reservationOrderId}/reservations/{reservationId}/providers/Microsoft.Consumption/reservationSummaries` — `listByReservationOrderAndReservation`
  - Bicep has no resource type `Microsoft.Consumption/reservationSummaries` in `consumption`.
- [PORO-21E1C4012F7A4FCB](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp#L799) `needs-review` GET `/providers/Microsoft.Management/managementGroups/{managementGroupId}/providers/Microsoft.Billing/billingPeriods/{billingPeriodName}/providers/Microsoft.Consumption/aggregatedCost` — `getForBillingPeriodByManagementGroup`
  - Bicep has no resource type `Microsoft.Consumption/aggregatedCost` in `consumption`.
- [PORO-D1CF225100627883](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp#L764) `needs-review` GET `/providers/Microsoft.Management/managementGroups/{managementGroupId}/providers/Microsoft.Consumption/aggregatedcost` — `getByManagementGroup`
  - Bicep has no resource type `Microsoft.Consumption/aggregatedcost` in `consumption`.
