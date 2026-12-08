# Categorized ARM operation findings

- Spec: `specification/developerhub/resource-manager/Microsoft.DevHub/DeveloperHub`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Provider operation (2)

### PORO-260E9978FEA98AE0 — Provider operation

**Operation:** [`Microsoft.DevHub.Operations.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/developerhub/resource-manager/Microsoft.DevHub/DeveloperHub/main.tsp#L59)  
**HTTP:** `GET /providers/Microsoft.DevHub/operations`  
**Origin:** [Rule diagnostic](README.md#poro-260e9978fea98ae0)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** If this operation is genuinely provider-scoped, add `@providerOperation` or use a provider operation template.

**Evidence:**

- Tenant provider route; no registered resource instance matched.
- Successful response 200 body: `Azure.ResourceManager.CommonTypes.OperationListResult` (other).

### PORO-C59D83583E20FBBA — Provider operation

**Operation:** [`Microsoft.DevHub.generatePreviewArtifacts`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/developerhub/resource-manager/Microsoft.DevHub/DeveloperHub/routes.tsp#L24)  
**HTTP:** `POST /subscriptions/{subscriptionId}/providers/Microsoft.DevHub/locations/{location}/generatePreviewArtifacts`  
**Origin:** [Rule diagnostic](README.md#poro-c59d83583e20fbba)  
**Diagnostic:** This action operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** If this operation is genuinely provider-scoped, add `@providerOperation` or use a provider operation template.

**Evidence:**

- Subscription, location-qualified provider route; no registered resource instance matched.
- Successful response 200 body: `Record<string>` (other).
