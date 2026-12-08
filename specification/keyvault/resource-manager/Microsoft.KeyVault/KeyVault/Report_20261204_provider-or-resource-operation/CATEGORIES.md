# Categorized ARM operation findings

- Spec: `specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Unregistered resource (1)

### PORO-1767F5E4D5BE56BB — Unregistered resource

**Operation:** [`Microsoft.KeyVault.VaultsOperationGroup.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/routes.tsp#L42)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resources`  
**Origin:** [Rule diagnostic](README.md#poro-1767f5e4d5be56bb)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** If `Azure.ResourceManager.CommonTypes.TrackedResource` is the resource for this route, register it with the appropriate ARM resource registration decorator or resource template, and associate this operation with it using the appropriate resource operation decorator or template.

**Evidence:**

- The successful response uses ARM resource model `Azure.ResourceManager.CommonTypes.TrackedResource`, which is not registered.
- Successful response 200 body: `Microsoft.KeyVault.VaultListResult` (resource-list).
