# Categorized ARM operation findings

- Spec: `specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Unregistered resource (5)

### PORO-3DDA8FE90CC365D3 — Unregistered resource

**Operation:** [`Microsoft.CostManagement.BenefitRecommendationsOperationGroup.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/routes.tsp#L70)  
**HTTP:** `GET /{billingScope}/providers/Microsoft.CostManagement/benefitRecommendations`  
**Origin:** [Rule diagnostic](README.md#poro-3dda8fe90cc365d3)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** If `Microsoft.CostManagement.BenefitRecommendationModel` is the resource for this route, register it with the appropriate ARM resource registration decorator or resource template, and associate this operation with it using the appropriate resource operation decorator or template.

**Evidence:**

- The successful response uses ARM resource model `Microsoft.CostManagement.BenefitRecommendationModel`, which is not registered.
- Successful response 200 body: `Microsoft.CostManagement.benefitRecommendationsListResult` (resource-list).

### PORO-3192B3E28995DB61 — Unregistered resource

**Operation:** [`Microsoft.CostManagement.BenefitUtilizationSummariesOperationGroup.listByBillingAccountId`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/routes.tsp#L116)  
**HTTP:** `GET /providers/microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.CostManagement/benefitUtilizationSummaries`  
**Origin:** [Rule diagnostic](README.md#poro-3192b3e28995db61)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** If `Microsoft.CostManagement.BenefitUtilizationSummary` is the resource for this route, register it with the appropriate ARM resource registration decorator or resource template, and associate this operation with it using the appropriate resource operation decorator or template.

**Evidence:**

- The successful response uses ARM resource model `Microsoft.CostManagement.BenefitUtilizationSummary`, which is not registered.
- Successful response 200 body: `Microsoft.CostManagement.BenefitUtilizationSummariesListResult` (resource-list).

### PORO-DF46F258A4006FA0 — Unregistered resource

**Operation:** [`Microsoft.CostManagement.BenefitUtilizationSummariesOperationGroup.listByBillingProfileId`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/routes.tsp#L160)  
**HTTP:** `GET /providers/microsoft.Billing/billingAccounts/{billingAccountId}/billingProfiles/{billingProfileId}/providers/Microsoft.CostManagement/benefitUtilizationSummaries`  
**Origin:** [Rule diagnostic](README.md#poro-df46f258a4006fa0)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** If `Microsoft.CostManagement.BenefitUtilizationSummary` is the resource for this route, register it with the appropriate ARM resource registration decorator or resource template, and associate this operation with it using the appropriate resource operation decorator or template.

**Evidence:**

- The successful response uses ARM resource model `Microsoft.CostManagement.BenefitUtilizationSummary`, which is not registered.
- Successful response 200 body: `Microsoft.CostManagement.BenefitUtilizationSummariesListResult` (resource-list).

### PORO-0FB3CBE5F7A1FBD0 — Unregistered resource

**Operation:** [`Microsoft.CostManagement.BenefitUtilizationSummariesOperationGroup.listBySavingsPlanOrder`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/routes.tsp#L211)  
**HTTP:** `GET /providers/microsoft.BillingBenefits/savingsPlanOrders/{savingsPlanOrderId}/providers/Microsoft.CostManagement/benefitUtilizationSummaries`  
**Origin:** [Rule diagnostic](README.md#poro-0fb3cbe5f7a1fbd0)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** If `Microsoft.CostManagement.BenefitUtilizationSummary` is the resource for this route, register it with the appropriate ARM resource registration decorator or resource template, and associate this operation with it using the appropriate resource operation decorator or template.

**Evidence:**

- The successful response uses ARM resource model `Microsoft.CostManagement.BenefitUtilizationSummary`, which is not registered.
- Successful response 200 body: `Microsoft.CostManagement.BenefitUtilizationSummariesListResult` (resource-list).

### PORO-01F9FA02C2875140 — Unregistered resource

**Operation:** [`Microsoft.CostManagement.BenefitUtilizationSummariesOperationGroup.listBySavingsPlanId`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/routes.tsp#L254)  
**HTTP:** `GET /providers/microsoft.BillingBenefits/savingsPlanOrders/{savingsPlanOrderId}/savingsPlans/{savingsPlanId}/providers/Microsoft.CostManagement/benefitUtilizationSummaries`  
**Origin:** [Rule diagnostic](README.md#poro-01f9fa02c2875140)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** If `Microsoft.CostManagement.BenefitUtilizationSummary` is the resource for this route, register it with the appropriate ARM resource registration decorator or resource template, and associate this operation with it using the appropriate resource operation decorator or template.

**Evidence:**

- The successful response uses ARM resource model `Microsoft.CostManagement.BenefitUtilizationSummary`, which is not registered.
- Successful response 200 body: `Microsoft.CostManagement.BenefitUtilizationSummariesListResult` (resource-list).

## Needs review (19)

### PORO-8F18F4BAA0417A94 — Needs review

**Operation:** [`Microsoft.CostManagement.CostAllocationRulesOperationGroup.checkNameAvailability`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/routes.tsp#L27)  
**HTTP:** `POST /providers/microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.CostManagement/costAllocationRules/checkNameAvailability`  
**Origin:** [Rule diagnostic](README.md#poro-8f18f4baa0417a94)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.

### PORO-83AD14010326E646 — Needs review

**Operation:** [`Microsoft.CostManagement.GenerateBenefitUtilizationSummariesReportOperationGroup.generateByBillingAccount`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/routes.tsp#L305)  
**HTTP:** `POST /providers/microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.CostManagement/generateBenefitUtilizationSummariesReport`  
**Origin:** [Rule diagnostic](README.md#poro-83ad14010326e646)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.

### PORO-57CFE93BE7212884 — Needs review

**Operation:** [`Microsoft.CostManagement.GenerateBenefitUtilizationSummariesReportOperationGroup.generateByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/routes.tsp#L343)  
**HTTP:** `POST /providers/microsoft.Billing/billingAccounts/{billingAccountId}/billingProfiles/{billingProfileId}/providers/Microsoft.CostManagement/generateBenefitUtilizationSummariesReport`  
**Origin:** [Rule diagnostic](README.md#poro-57cfe93be7212884)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.

### PORO-31BD3C9C71525404 — Needs review

**Operation:** [`Microsoft.CostManagement.GenerateBenefitUtilizationSummariesReportOperationGroup.generateByReservationOrderId`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/routes.tsp#L388)  
**HTTP:** `POST /providers/microsoft.Capacity/reservationorders/{reservationOrderId}/providers/Microsoft.CostManagement/generateBenefitUtilizationSummariesReport`  
**Origin:** [Rule diagnostic](README.md#poro-31bd3c9c71525404)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.

### PORO-FCA957A9C984525F — Needs review

**Operation:** [`Microsoft.CostManagement.GenerateBenefitUtilizationSummariesReportOperationGroup.generateByReservationId`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/routes.tsp#L426)  
**HTTP:** `POST /providers/microsoft.Capacity/reservationorders/{reservationOrderId}/reservations/{reservationId}/providers/Microsoft.CostManagement/generateBenefitUtilizationSummariesReport`  
**Origin:** [Rule diagnostic](README.md#poro-fca957a9c984525f)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.

### PORO-6E2286C946D8410A — Needs review

**Operation:** [`Microsoft.CostManagement.GenerateBenefitUtilizationSummariesReportOperationGroup.generateBySavingsPlanOrderId`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/routes.tsp#L470)  
**HTTP:** `POST /providers/microsoft.BillingBenefits/savingsPlanOrders/{savingsPlanOrderId}/providers/Microsoft.CostManagement/generateBenefitUtilizationSummariesReport`  
**Origin:** [Rule diagnostic](README.md#poro-6e2286c946d8410a)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.

### PORO-15F03718A54FBC06 — Needs review

**Operation:** [`Microsoft.CostManagement.GenerateBenefitUtilizationSummariesReportOperationGroup.generateBySavingsPlanId`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/routes.tsp#L507)  
**HTTP:** `POST /providers/microsoft.BillingBenefits/savingsPlanOrders/{savingsPlanOrderId}/savingsPlans/{savingsPlanId}/providers/Microsoft.CostManagement/generateBenefitUtilizationSummariesReport`  
**Origin:** [Rule diagnostic](README.md#poro-15f03718a54fbc06)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.

### PORO-A93BD30FBF3F6F0A — Needs review

**Operation:** [`Microsoft.CostManagement.GenerateCostDetailsReportOperationGroup.createOperation`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/routes.tsp#L554)  
**HTTP:** `POST /{scope}/providers/Microsoft.CostManagement/generateCostDetailsReport`  
**Origin:** [Rule diagnostic](README.md#poro-a93bd30fbf3f6f0a)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.

### PORO-6A5B9F11E9975D95 — Needs review

**Operation:** [`Microsoft.CostManagement.GenerateDetailedCostReportOperationGroup.createOperation`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/routes.tsp#L588)  
**HTTP:** `POST /{scope}/providers/Microsoft.CostManagement/generateDetailedCostReport`  
**Origin:** [Rule diagnostic](README.md#poro-6a5b9f11e9975d95)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.

### PORO-47FD81D517998DE0 — Needs review

**Operation:** [`Microsoft.CostManagement.ForecastOperationGroup.usage`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/routes.tsp#L657)  
**HTTP:** `POST /{scope}/providers/Microsoft.CostManagement/forecast`  
**Origin:** [Rule diagnostic](README.md#poro-47fd81d517998de0)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.

### PORO-0D091C263C33D2D4 — Needs review

**Operation:** [`Microsoft.CostManagement.DimensionsOperationGroup.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/routes.tsp#L729)  
**HTTP:** `GET /{scope}/providers/Microsoft.CostManagement/dimensions`  
**Origin:** [Rule diagnostic](README.md#poro-0d091c263c33d2d4)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Microsoft.CostManagement.DimensionsListResult` (resource-list).
- Successful response 204 has no body.

### PORO-26EB0D4EABD1FA53 — Needs review

**Operation:** [`Microsoft.CostManagement.QueryOperationGroup.usage`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/routes.tsp#L833)  
**HTTP:** `POST /{scope}/providers/Microsoft.CostManagement/query`  
**Origin:** [Rule diagnostic](README.md#poro-26eb0d4eabd1fa53)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.

### PORO-65517D072D587471 — Needs review

**Operation:** [`Microsoft.CostManagement.GenerateReservationDetailsReportOperationGroup.byBillingAccountId`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/routes.tsp#L891)  
**HTTP:** `POST /providers/microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.CostManagement/generateReservationDetailsReport`  
**Origin:** [Rule diagnostic](README.md#poro-65517d072d587471)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.

### PORO-6FCD4800835C397B — Needs review

**Operation:** [`Microsoft.CostManagement.GenerateReservationDetailsReportOperationGroup.byBillingProfileId`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/routes.tsp#L936)  
**HTTP:** `POST /providers/microsoft.Billing/billingAccounts/{billingAccountId}/billingProfiles/{billingProfileId}/providers/Microsoft.CostManagement/generateReservationDetailsReport`  
**Origin:** [Rule diagnostic](README.md#poro-6fcd4800835c397b)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.

### PORO-31AB5714939BCDAA — Needs review

**Operation:** [`Microsoft.CostManagement.PriceSheetOperationGroup.downloadByInvoice`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/routes.tsp#L991)  
**HTTP:** `POST /providers/microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/invoices/{invoiceName}/providers/Microsoft.CostManagement/pricesheets/default/download`  
**Origin:** [Rule diagnostic](README.md#poro-31ab5714939bcdaa)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.

### PORO-B854161D3FADB2B5 — Needs review

**Operation:** [`Microsoft.CostManagement.PriceSheetOperationGroup.downloadByBillingProfile`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/routes.tsp#L1048)  
**HTTP:** `POST /providers/microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/providers/Microsoft.CostManagement/pricesheets/default/download`  
**Origin:** [Rule diagnostic](README.md#poro-b854161d3fadb2b5)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.

### PORO-433F2CB660EF3042 — Needs review

**Operation:** [`Microsoft.CostManagement.PriceSheetOperationGroup.downloadByBillingAccount`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/routes.tsp#L1108)  
**HTTP:** `POST /providers/microsoft.Billing/billingAccounts/{billingAccountId}/billingPeriods/{billingPeriodName}/providers/Microsoft.CostManagement/pricesheets/default/download`  
**Origin:** [Rule diagnostic](README.md#poro-433f2cb660ef3042)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.

### PORO-F331148F32532FF5 — Needs review

**Operation:** [`Microsoft.CostManagement.ScheduledActionsOperationGroup.checkNameAvailabilityByScope`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/routes.tsp#L1159)  
**HTTP:** `POST /{scope}/providers/Microsoft.CostManagement/checkNameAvailability`  
**Origin:** [Rule diagnostic](README.md#poro-f331148f32532ff5)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.

### PORO-E8ED7BC6B157B513 — Needs review

**Operation:** [`Microsoft.CostManagement.GenerateCostDetailsReport.getOperationResults`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/routes.tsp#L1187)  
**HTTP:** `GET /{scope}/providers/Microsoft.CostManagement/costDetailsOperationResults/{operationId}`  
**Origin:** [Rule diagnostic](README.md#poro-e8ed7bc6b157b513)  
**Diagnostic:** This read operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Microsoft.CostManagement.CostDetailsOperationResults` (resource).
- Successful response 202 has no body.
