# Categorized ARM operation findings

- Spec: `specification/consumption/resource-manager/Microsoft.Consumption/Consumption`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Unregistered resource (11)

### PORO-DAA256C8B251E60B — Unregistered resource

**Operation:** [`Microsoft.Consumption.ReservationsSummariesOperationGroup.listByReservationOrder`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp#L297)  
**HTTP:** `GET /providers/Microsoft.Capacity/reservationorders/{reservationOrderId}/providers/Microsoft.Consumption/reservationSummaries`  
**Origin:** [Rule diagnostic](README.md#poro-daa256c8b251e60b)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** If `Microsoft.Consumption.ReservationSummary` is the resource for this route, register it with the appropriate ARM resource registration decorator or resource template, and associate this operation with it using the appropriate resource operation decorator or template.

**Evidence:**

- The successful response uses ARM resource model `Microsoft.Consumption.ReservationSummary`, which is not registered.
- Successful response 200 body: `Microsoft.Consumption.ReservationSummariesListResult` (resource-list).

### PORO-32AAE59CC8329390 — Unregistered resource

**Operation:** [`Microsoft.Consumption.ReservationsSummariesOperationGroup.listByReservationOrderAndReservation`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp#L339)  
**HTTP:** `GET /providers/Microsoft.Capacity/reservationorders/{reservationOrderId}/reservations/{reservationId}/providers/Microsoft.Consumption/reservationSummaries`  
**Origin:** [Rule diagnostic](README.md#poro-32aae59cc8329390)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** If `Microsoft.Consumption.ReservationSummary` is the resource for this route, register it with the appropriate ARM resource registration decorator or resource template, and associate this operation with it using the appropriate resource operation decorator or template.

**Evidence:**

- The successful response uses ARM resource model `Microsoft.Consumption.ReservationSummary`, which is not registered.
- Successful response 200 body: `Microsoft.Consumption.ReservationSummariesListResult` (resource-list).

### PORO-D9AFD459CC9A48E2 — Unregistered resource

**Operation:** [`Microsoft.Consumption.ReservationsDetailsOperationGroup.listByReservationOrder`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp#L444)  
**HTTP:** `GET /providers/Microsoft.Capacity/reservationorders/{reservationOrderId}/providers/Microsoft.Consumption/reservationDetails`  
**Origin:** [Rule diagnostic](README.md#poro-d9afd459cc9a48e2)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** If `Microsoft.Consumption.ReservationDetail` is the resource for this route, register it with the appropriate ARM resource registration decorator or resource template, and associate this operation with it using the appropriate resource operation decorator or template.

**Evidence:**

- The successful response uses ARM resource model `Microsoft.Consumption.ReservationDetail`, which is not registered.
- Successful response 200 body: `Microsoft.Consumption.ReservationDetailsListResult` (resource-list).

### PORO-E06E187CFDEC6E33 — Unregistered resource

**Operation:** [`Microsoft.Consumption.ReservationsDetailsOperationGroup.listByReservationOrderAndReservation`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp#L480)  
**HTTP:** `GET /providers/Microsoft.Capacity/reservationorders/{reservationOrderId}/reservations/{reservationId}/providers/Microsoft.Consumption/reservationDetails`  
**Origin:** [Rule diagnostic](README.md#poro-e06e187cfdec6e33)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** If `Microsoft.Consumption.ReservationDetail` is the resource for this route, register it with the appropriate ARM resource registration decorator or resource template, and associate this operation with it using the appropriate resource operation decorator or template.

**Evidence:**

- The successful response uses ARM resource model `Microsoft.Consumption.ReservationDetail`, which is not registered.
- Successful response 200 body: `Microsoft.Consumption.ReservationDetailsListResult` (resource-list).

### PORO-D5939BC180701CC8 — Unregistered resource

**Operation:** [`Microsoft.Consumption.ReservationTransactionsOperationGroup.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp#L668)  
**HTTP:** `GET /providers/Microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.Consumption/reservationTransactions`  
**Origin:** [Rule diagnostic](README.md#poro-d5939bc180701cc8)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** If `Microsoft.Consumption.ReservationTransaction` is the resource for this route, register it with the appropriate ARM resource registration decorator or resource template, and associate this operation with it using the appropriate resource operation decorator or template.

**Evidence:**

- The successful response uses ARM resource model `Microsoft.Consumption.ReservationTransaction`, which is not registered.
- Successful response 200 body: `Microsoft.Consumption.ReservationTransactionsListResult` (resource-list).

### PORO-18BF047556E2831C — Unregistered resource

**Operation:** [`Microsoft.Consumption.ReservationTransactionsOperationGroup.listByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp#L717)  
**HTTP:** `GET /providers/Microsoft.Billing/billingAccounts/{billingAccountId}/billingProfiles/{billingProfileId}/providers/Microsoft.Consumption/reservationTransactions`  
**Origin:** [Rule diagnostic](README.md#poro-18bf047556e2831c)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** If `Microsoft.Consumption.ModernReservationTransaction` is the resource for this route, register it with the appropriate ARM resource registration decorator or resource template, and associate this operation with it using the appropriate resource operation decorator or template.

**Evidence:**

- The successful response uses ARM resource model `Microsoft.Consumption.ModernReservationTransaction`, which is not registered.
- Successful response 200 body: `Microsoft.Consumption.ModernReservationTransactionsListResult` (resource-list).

### PORO-BCD6C74FDAB1A583 — Unregistered resource

**Operation:** [`Microsoft.Consumption.EventsOperationGroup.listByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp#L843)  
**HTTP:** `GET /providers/Microsoft.Billing/billingAccounts/{billingAccountId}/billingProfiles/{billingProfileId}/providers/Microsoft.Consumption/events`  
**Origin:** [Rule diagnostic](README.md#poro-bcd6c74fdab1a583)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** If `Microsoft.Consumption.EventSummary` is the resource for this route, register it with the appropriate ARM resource registration decorator or resource template, and associate this operation with it using the appropriate resource operation decorator or template.

**Evidence:**

- The successful response uses ARM resource model `Microsoft.Consumption.EventSummary`, which is not registered.
- Successful response 200 body: `Microsoft.Consumption.Events` (resource-list).

### PORO-13BB18B01BD41AB6 — Unregistered resource

**Operation:** [`Microsoft.Consumption.EventsOperationGroup.listByBillingAccount`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp#L893)  
**HTTP:** `GET /providers/Microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.Consumption/events`  
**Origin:** [Rule diagnostic](README.md#poro-13bb18b01bd41ab6)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** If `Microsoft.Consumption.EventSummary` is the resource for this route, register it with the appropriate ARM resource registration decorator or resource template, and associate this operation with it using the appropriate resource operation decorator or template.

**Evidence:**

- The successful response uses ARM resource model `Microsoft.Consumption.EventSummary`, which is not registered.
- Successful response 200 body: `Microsoft.Consumption.Events` (resource-list).

### PORO-5DBDCAC44BE46244 — Unregistered resource

**Operation:** [`Microsoft.Consumption.LotsOperationGroup.listByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp#L933)  
**HTTP:** `GET /providers/Microsoft.Billing/billingAccounts/{billingAccountId}/billingProfiles/{billingProfileId}/providers/Microsoft.Consumption/lots`  
**Origin:** [Rule diagnostic](README.md#poro-5dbdcac44be46244)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** If `Microsoft.Consumption.LotSummary` is the resource for this route, register it with the appropriate ARM resource registration decorator or resource template, and associate this operation with it using the appropriate resource operation decorator or template.

**Evidence:**

- The successful response uses ARM resource model `Microsoft.Consumption.LotSummary`, which is not registered.
- Successful response 200 body: `Microsoft.Consumption.Lots` (resource-list).

### PORO-1005790725BE1053 — Unregistered resource

**Operation:** [`Microsoft.Consumption.LotsOperationGroup.listByBillingAccount`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp#L971)  
**HTTP:** `GET /providers/Microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.Consumption/lots`  
**Origin:** [Rule diagnostic](README.md#poro-1005790725be1053)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** If `Microsoft.Consumption.LotSummary` is the resource for this route, register it with the appropriate ARM resource registration decorator or resource template, and associate this operation with it using the appropriate resource operation decorator or template.

**Evidence:**

- The successful response uses ARM resource model `Microsoft.Consumption.LotSummary`, which is not registered.
- Successful response 200 body: `Microsoft.Consumption.Lots` (resource-list).

### PORO-A89BFE4254DEB8BA — Unregistered resource

**Operation:** [`Microsoft.Consumption.LotsOperationGroup.listByCustomer`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp#L1007)  
**HTTP:** `GET /providers/Microsoft.Billing/billingAccounts/{billingAccountId}/customers/{customerId}/providers/Microsoft.Consumption/lots`  
**Origin:** [Rule diagnostic](README.md#poro-a89bfe4254deb8ba)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** If `Microsoft.Consumption.LotSummary` is the resource for this route, register it with the appropriate ARM resource registration decorator or resource template, and associate this operation with it using the appropriate resource operation decorator or template.

**Evidence:**

- The successful response uses ARM resource model `Microsoft.Consumption.LotSummary`, which is not registered.
- Successful response 200 body: `Microsoft.Consumption.Lots` (resource-list).

## Needs review (6)

### PORO-C798ED7C06F9F173 — Needs review

**Operation:** [`Microsoft.Consumption.PriceSheetOperationGroup.downloadByBillingAccountPeriod`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp#L29)  
**HTTP:** `POST /providers/Microsoft.Billing/billingAccounts/{billingAccountId}/billingPeriods/{billingPeriodName}/providers/Microsoft.Consumption/pricesheets/download`  
**Origin:** [Rule diagnostic](README.md#poro-c798ed7c06f9f173)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.

### PORO-6B730ADAD13E6DCE — Needs review

**Operation:** [`Microsoft.Consumption.BalancesOperationGroup.getByBillingAccount`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp#L227)  
**HTTP:** `GET /providers/Microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.Consumption/balances`  
**Origin:** [Rule diagnostic](README.md#poro-6b730adad13e6dce)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Microsoft.Consumption.Balance` (resource).

### PORO-F7E96DD4136C2286 — Needs review

**Operation:** [`Microsoft.Consumption.BalancesOperationGroup.getForBillingPeriodByBillingAccount`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp#L256)  
**HTTP:** `GET /providers/Microsoft.Billing/billingAccounts/{billingAccountId}/billingPeriods/{billingPeriodName}/providers/Microsoft.Consumption/balances`  
**Origin:** [Rule diagnostic](README.md#poro-f7e96dd4136c2286)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Microsoft.Consumption.Balance` (resource).

### PORO-E6674ACE7779C38E — Needs review

**Operation:** [`Microsoft.Consumption.ReservationRecommendationDetailsOperationGroup.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp#L594)  
**HTTP:** `GET /{resourceScope}/providers/Microsoft.Consumption/reservationRecommendationDetails`  
**Origin:** [Rule diagnostic](README.md#poro-e6674ace7779c38e)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Microsoft.Consumption.ReservationRecommendationDetailsModel` (resource).
- Successful response 204 has no body.

### PORO-2D4B549703FE9D44 — Needs review

**Operation:** [`Microsoft.Consumption.AggregatedCostOperationGroup.getByManagementGroup`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp#L763)  
**HTTP:** `GET /providers/Microsoft.Management/managementGroups/{managementGroupId}/providers/Microsoft.Consumption/aggregatedcost`  
**Origin:** [Rule diagnostic](README.md#poro-2d4b549703fe9d44)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Microsoft.Consumption.ManagementGroupAggregatedCostResult` (resource).

### PORO-F3D16DBC0DCA0059 — Needs review

**Operation:** [`Microsoft.Consumption.AggregatedCostOperationGroup.getForBillingPeriodByManagementGroup`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/consumption/resource-manager/Microsoft.Consumption/Consumption/routes.tsp#L798)  
**HTTP:** `GET /providers/Microsoft.Management/managementGroups/{managementGroupId}/providers/Microsoft.Billing/billingPeriods/{billingPeriodName}/providers/Microsoft.Consumption/aggregatedCost`  
**Origin:** [Rule diagnostic](README.md#poro-f3d16dbc0dca0059)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Microsoft.Consumption.ManagementGroupAggregatedCostResult` (resource).
