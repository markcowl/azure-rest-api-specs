# PORO violations: consumption › Microsoft.Consumption/Consumption

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [consumption › Microsoft.Consumption/Consumption](../specs/consumption__resource-manager__Microsoft.Consumption__Consumption.md)

## No change to Bicep types (1)

- [PORO-C798ED7C06F9F173](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp#L29) `needs-review` POST `/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/billingPeriods/{billingPeriodName}/providers/Microsoft.Consumption/pricesheets/download` — `downloadByBillingAccountPeriod`
  - POST `download` is not a list* action; Bicep only exposes list* actions as functions.

## Type/function not in Bicep (16)

- [PORO-E6674ACE7779C38E](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp#L594) `needs-review` GET `/{resourceScope}/providers/Microsoft.Consumption/reservationRecommendationDetails` — `get`
  - Bicep has no resource type `Microsoft.Consumption/reservationRecommendationDetails` in `consumption`.
- [PORO-F7E96DD4136C2286](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp#L256) `needs-review` GET `/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/billingPeriods/{billingPeriodName}/providers/Microsoft.Consumption/balances` — `getForBillingPeriodByBillingAccount`
  - Bicep has no resource type `Microsoft.Consumption/balances` in `consumption`.
- [PORO-BCD6C74FDAB1A583](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp#L843) `unregistered-resource` GET `/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/billingProfiles/{billingProfileId}/providers/Microsoft.Consumption/events` — `listByBillingProfile`
  - Bicep has no resource type `Microsoft.Consumption/events` in `consumption`.
- [PORO-5DBDCAC44BE46244](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp#L933) `unregistered-resource` GET `/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/billingProfiles/{billingProfileId}/providers/Microsoft.Consumption/lots` — `listByBillingProfile`
  - Bicep has no resource type `Microsoft.Consumption/lots` in `consumption`.
- [PORO-18BF047556E2831C](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp#L717) `unregistered-resource` GET `/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/billingProfiles/{billingProfileId}/providers/Microsoft.Consumption/reservationTransactions` — `listByBillingProfile`
  - Bicep has no resource type `Microsoft.Consumption/reservationTransactions` in `consumption`.
- [PORO-A89BFE4254DEB8BA](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp#L1007) `unregistered-resource` GET `/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/customers/{customerId}/providers/Microsoft.Consumption/lots` — `listByCustomer`
  - Bicep has no resource type `Microsoft.Consumption/lots` in `consumption`.
- [PORO-6B730ADAD13E6DCE](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp#L227) `needs-review` GET `/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.Consumption/balances` — `getByBillingAccount`
  - Bicep has no resource type `Microsoft.Consumption/balances` in `consumption`.
- [PORO-13BB18B01BD41AB6](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp#L893) `unregistered-resource` GET `/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.Consumption/events` — `listByBillingAccount`
  - Bicep has no resource type `Microsoft.Consumption/events` in `consumption`.
- [PORO-1005790725BE1053](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp#L971) `unregistered-resource` GET `/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.Consumption/lots` — `listByBillingAccount`
  - Bicep has no resource type `Microsoft.Consumption/lots` in `consumption`.
- [PORO-D5939BC180701CC8](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp#L668) `unregistered-resource` GET `/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.Consumption/reservationTransactions` — `list`
  - Bicep has no resource type `Microsoft.Consumption/reservationTransactions` in `consumption`.
- [PORO-D9AFD459CC9A48E2](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp#L444) `unregistered-resource` GET `/providers/Microsoft.Capacity/reservationorders/{reservationOrderId}/providers/Microsoft.Consumption/reservationDetails` — `listByReservationOrder`
  - Bicep has no resource type `Microsoft.Consumption/reservationDetails` in `consumption`.
- [PORO-DAA256C8B251E60B](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp#L297) `unregistered-resource` GET `/providers/Microsoft.Capacity/reservationorders/{reservationOrderId}/providers/Microsoft.Consumption/reservationSummaries` — `listByReservationOrder`
  - Bicep has no resource type `Microsoft.Consumption/reservationSummaries` in `consumption`.
- [PORO-E06E187CFDEC6E33](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp#L480) `unregistered-resource` GET `/providers/Microsoft.Capacity/reservationorders/{reservationOrderId}/reservations/{reservationId}/providers/Microsoft.Consumption/reservationDetails` — `listByReservationOrderAndReservation`
  - Bicep has no resource type `Microsoft.Consumption/reservationDetails` in `consumption`.
- [PORO-32AAE59CC8329390](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp#L339) `unregistered-resource` GET `/providers/Microsoft.Capacity/reservationorders/{reservationOrderId}/reservations/{reservationId}/providers/Microsoft.Consumption/reservationSummaries` — `listByReservationOrderAndReservation`
  - Bicep has no resource type `Microsoft.Consumption/reservationSummaries` in `consumption`.
- [PORO-F3D16DBC0DCA0059](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp#L798) `needs-review` GET `/providers/Microsoft.Management/managementGroups/{managementGroupId}/providers/Microsoft.Billing/billingPeriods/{billingPeriodName}/providers/Microsoft.Consumption/aggregatedCost` — `getForBillingPeriodByManagementGroup`
  - Bicep has no resource type `Microsoft.Consumption/aggregatedCost` in `consumption`.
- [PORO-2D4B549703FE9D44](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp#L763) `needs-review` GET `/providers/Microsoft.Management/managementGroups/{managementGroupId}/providers/Microsoft.Consumption/aggregatedcost` — `getByManagementGroup`
  - Bicep has no resource type `Microsoft.Consumption/aggregatedcost` in `consumption`.
