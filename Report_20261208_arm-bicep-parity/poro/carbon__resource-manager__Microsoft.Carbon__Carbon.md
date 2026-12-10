# PORO violations: carbon › Microsoft.Carbon/Carbon

[← PORO correlation](../lint-correlation.md)

## No change to Bicep types (3)

- [PORO-F64B932B6E4CBD8B](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/carbon/resource-manager/Microsoft.Carbon/Carbon/main.tsp#L677) `needs-review` POST `/{scope}/providers/Microsoft.Carbon/carbonEmissionReports` — `queryCarbonEmissionReportsByBillingAccount`
  - POST `carbonEmissionReports` is not a list* action; Bicep only exposes list* actions as functions.
- [PORO-1541B64894FC0F72](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/carbon/resource-manager/Microsoft.Carbon/Carbon/main.tsp#L658) `provider-operation` POST `/providers/Microsoft.Carbon/carbonEmissionReports` — `queryCarbonEmissionReports`
  - POST `carbonEmissionReports` is not a list* action; Bicep only exposes list* actions as functions.
- [PORO-48764CB4D0047485](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/carbon/resource-manager/Microsoft.Carbon/Carbon/main.tsp#L669) `provider-operation` POST `/providers/Microsoft.Carbon/queryCarbonEmissionDataAvailableDateRange` — `queryCarbonEmissionDataAvailableDateRange`
  - POST `queryCarbonEmissionDataAvailableDateRange` is not a list* action; Bicep only exposes list* actions as functions.
