# Categorized ARM operation findings

- Spec: `specification/monitoringservice/resource-manager/Microsoft.Monitor/Slis`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Needs review (1)

### PORO-03B997B5F47995E5 — Needs review

**Operation:** [`Microsoft.Monitor.SloView.sliSignalPreview`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/monitoringservice/resource-manager/Microsoft.Monitor/Slis/signalPreview.tsp#L73)  
**HTTP:** `POST /providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.Monitor/sliSignalPreview`  
**Origin:** [Rule diagnostic](README.md#poro-03b997b5f47995e5)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
