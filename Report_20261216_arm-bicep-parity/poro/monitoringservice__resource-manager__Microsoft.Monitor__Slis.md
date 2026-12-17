# PORO violations: monitoringservice › Microsoft.Monitor/Slis

[← PORO correlation](../lint-correlation.md)

## No change to Bicep types (1)

- [PORO-03B997B5F47995E5](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/monitoringservice/resource-manager/Microsoft.Monitor/Slis/signalPreview.tsp#L73) `needs-review` POST `/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.Monitor/sliSignalPreview` — `sliSignalPreview`
  - POST `sliSignalPreview` is not a list* action; Bicep only exposes list* actions as functions.
