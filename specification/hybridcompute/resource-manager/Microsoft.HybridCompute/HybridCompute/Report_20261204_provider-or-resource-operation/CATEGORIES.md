# Categorized ARM operation findings

- Spec: `specification/hybridcompute/resource-manager/Microsoft.HybridCompute/HybridCompute`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Unregistered resource (1)

### PORO-865A4623ECEDBF86 — Unregistered resource

**Operation:** [`Microsoft.HybridCompute.Operations.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/hybridcompute/resource-manager/Microsoft.HybridCompute/HybridCompute/main.tsp#L102)  
**HTTP:** `GET /providers/Microsoft.HybridCompute/operations`  
**Origin:** [Rule diagnostic](README.md#poro-865a4623ecedbf86)  
**Diagnostic:** The resource "OperationListResult" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `OperationListResult` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `OperationListResult` is not registered.

## Provider operation (1)

### PORO-13C590ED55B66076 — Provider operation

**Operation:** [`Microsoft.HybridCompute.PrivateLinkScopesOperationGroup.getValidationDetails`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/hybridcompute/resource-manager/Microsoft.HybridCompute/HybridCompute/routes.tsp#L92)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.HybridCompute/locations/{location}/privateLinkScopes/{privateLinkScopeId}`  
**Origin:** [Rule diagnostic](README.md#poro-13c590ed55b66076)  
**Diagnostic:** This read operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** If this operation is genuinely provider-scoped, add `@providerOperation` or use a provider operation template.

**Evidence:**

- Subscription, location-qualified provider route; no registered resource instance matched.
- Successful response 200 body: `Microsoft.HybridCompute.PrivateLinkScopeValidationDetails` (other).
