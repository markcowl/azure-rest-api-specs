# PORO violations: monitoringservice › Microsoft.Monitor/Slis

[← PORO correlation](../lint-correlation.md)

## No change to Bicep types (1)

- [PORO-03B997B5F47995E5](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/monitoringservice/resource-manager/Microsoft.Monitor/Slis/signalPreview.tsp#L73) `needs-review` POST `/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.Monitor/sliSignalPreview` — `sliSignalPreview`
  - POST `sliSignalPreview` is not a list* action; Bicep only exposes list* actions as functions.
