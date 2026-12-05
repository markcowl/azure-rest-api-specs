# provider-or-resource-operation details

- Spec: `specification/carbon/resource-manager/Microsoft.Carbon/Carbon`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/provider-or-resource-operation`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### PORO-1541B64894FC0F72

**Operation:** [`Microsoft.Carbon.CarbonService.queryCarbonEmissionReports`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/carbon/resource-manager/Microsoft.Carbon/Carbon/main.tsp#L658)  
**Location:** [`specification/carbon/resource-manager/Microsoft.Carbon/Carbon/main.tsp:658:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/carbon/resource-manager/Microsoft.Carbon/Carbon/main.tsp#L658)  
**HTTP:** `POST /providers/Microsoft.Carbon/carbonEmissionReports`  
**Diagnostic (warning, unclassified):** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (review-operation-classification):** Review the operation's intended role. Use `@providerOperation` or a standard provider template only for a genuine provider operation. If it belongs to a resource, use `@armResourceAction` or a matching template with its registered model. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `POST /providers/Microsoft.Carbon/carbonEmissionReports`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-48764CB4D0047485

**Operation:** [`Microsoft.Carbon.CarbonService.queryCarbonEmissionDataAvailableDateRange`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/carbon/resource-manager/Microsoft.Carbon/Carbon/main.tsp#L669)  
**Location:** [`specification/carbon/resource-manager/Microsoft.Carbon/Carbon/main.tsp:669:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/carbon/resource-manager/Microsoft.Carbon/Carbon/main.tsp#L669)  
**HTTP:** `POST /providers/Microsoft.Carbon/queryCarbonEmissionDataAvailableDateRange`  
**Diagnostic (warning, unclassified):** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (review-operation-classification):** Review the operation's intended role. Use `@providerOperation` or a standard provider template only for a genuine provider operation. If it belongs to a resource, use `@armResourceAction` or a matching template with its registered model. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `POST /providers/Microsoft.Carbon/queryCarbonEmissionDataAvailableDateRange`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### PORO-F64B932B6E4CBD8B

**Operation:** [`Microsoft.Carbon.CarbonService.queryCarbonEmissionReportsByBillingAccount`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/carbon/resource-manager/Microsoft.Carbon/Carbon/main.tsp#L677)  
**Location:** [`specification/carbon/resource-manager/Microsoft.Carbon/Carbon/main.tsp:677:3`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/carbon/resource-manager/Microsoft.Carbon/Carbon/main.tsp#L677)  
**HTTP:** `POST /{scope}/providers/Microsoft.Carbon/carbonEmissionReports`  
**Diagnostic (warning, unclassified):** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (review-operation-classification):** Review the operation's intended role. Use `@providerOperation` or a standard provider template only for a genuine provider operation. If it belongs to a resource, use `@armResourceAction` or a matching template with its registered model. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `POST /{scope}/providers/Microsoft.Carbon/carbonEmissionReports`.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.
