# Categorized ARM operation findings

- Spec: `specification/servicelinker/resource-manager/Microsoft.ServiceLinker/ServiceLinker`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Needs review (1)

### PORO-A5BECFE0DDDDF300 — Needs review

**Operation:** [`Microsoft.ServiceLinker.LinkersOperationGroup.listDaprConfigurations`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/servicelinker/resource-manager/Microsoft.ServiceLinker/ServiceLinker/routes.tsp#L23)  
**HTTP:** `GET /{resourceUri}/providers/Microsoft.ServiceLinker/daprConfigurations`  
**Origin:** [Rule diagnostic](README.md#poro-a5becfe0ddddf300)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Microsoft.ServiceLinker.DaprConfigurationList` (other).
