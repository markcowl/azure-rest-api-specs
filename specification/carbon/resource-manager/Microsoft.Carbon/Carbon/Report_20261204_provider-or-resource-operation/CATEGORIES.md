# Categorized ARM operation findings

- Spec: `specification/carbon/resource-manager/Microsoft.Carbon/Carbon`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Provider operation (2)

### PORO-1541B64894FC0F72 — Provider operation

**Operation:** [`Microsoft.Carbon.CarbonService.queryCarbonEmissionReports`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/carbon/resource-manager/Microsoft.Carbon/Carbon/main.tsp#L658)  
**HTTP:** `POST /providers/Microsoft.Carbon/carbonEmissionReports`  
**Origin:** [Rule diagnostic](README.md#poro-1541b64894fc0f72)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** If this operation is genuinely provider-scoped, add `@providerOperation` or use a provider operation template.

**Evidence:**

- Tenant provider route; no registered resource instance matched.
- Successful response 200 body: `Microsoft.Carbon.CarbonEmissionDataListResult` (other).

### PORO-48764CB4D0047485 — Provider operation

**Operation:** [`Microsoft.Carbon.CarbonService.queryCarbonEmissionDataAvailableDateRange`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/carbon/resource-manager/Microsoft.Carbon/Carbon/main.tsp#L669)  
**HTTP:** `POST /providers/Microsoft.Carbon/queryCarbonEmissionDataAvailableDateRange`  
**Origin:** [Rule diagnostic](README.md#poro-48764cb4d0047485)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** If this operation is genuinely provider-scoped, add `@providerOperation` or use a provider operation template.

**Evidence:**

- Tenant provider route; no registered resource instance matched.
- Successful response 200 body: `Microsoft.Carbon.CarbonEmissionDataAvailableDateRange` (other).

## Needs review (1)

### PORO-F64B932B6E4CBD8B — Needs review

**Operation:** [`Microsoft.Carbon.CarbonService.queryCarbonEmissionReportsByBillingAccount`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/carbon/resource-manager/Microsoft.Carbon/Carbon/main.tsp#L677)  
**HTTP:** `POST /{scope}/providers/Microsoft.Carbon/carbonEmissionReports`  
**Origin:** [Rule diagnostic](README.md#poro-f64b932b6e4cbd8b)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
