# Categorized ARM operation findings

- Spec: `specification/portalservices/resource-manager/Microsoft.PortalServices/extensions`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Provider operation (1)

### PORO-5E157AC399BC2876 — Provider operation

**Operation:** [`Microsoft.PortalServices.PortalTenant.compilefile`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/portalservices/resource-manager/Microsoft.PortalServices/extensions/ExtensionTenantCompileFile.tsp#L14)  
**HTTP:** `POST /providers/Microsoft.PortalServices/compilefile`  
**Origin:** [Rule diagnostic](README.md#poro-5e157ac399bc2876)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** If this operation is genuinely provider-scoped, add `@providerOperation` or use a provider operation template.

**Evidence:**

- Tenant provider route; no registered resource instance matched.
- Successful response 200 body: `Microsoft.PortalServices.PortalTenantCompileFileResult` (other).
