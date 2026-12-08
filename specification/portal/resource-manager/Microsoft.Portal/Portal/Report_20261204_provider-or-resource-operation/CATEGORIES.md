# Categorized ARM operation findings

- Spec: `specification/portal/resource-manager/Microsoft.Portal/Portal`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Provider operation (1)

### PORO-13B83D1C4B9B586F — Provider operation

**Operation:** [`Microsoft.Portal.ListTenantConfigurationViolationsOperations.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/portal/resource-manager/Microsoft.Portal/Portal/TenantConfiguration.tsp#L75)  
**HTTP:** `POST /providers/Microsoft.Portal/listTenantConfigurationViolations`  
**Origin:** [Rule diagnostic](README.md#poro-13b83d1c4b9b586f)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** If this operation is genuinely provider-scoped, add `@providerOperation` or use a provider operation template.

**Evidence:**

- Tenant provider route; no registered resource instance matched.
- Successful response 200 body: `Microsoft.Portal.ViolationsList` (other).
