# Categorized ARM operation findings

- Spec: `specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleDefinitions`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Unregistered resource (1)

### PORO-C760566293E6178A — Unregistered resource

**Operation:** [`Microsoft.RoleDefinitions.PermissionsOperationGroup.listForResource`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleDefinitions/routes.tsp#L126)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{parentResourcePath}/{resourceType}/{resourceName}/providers/Microsoft.Authorization/permissions`  
**Origin:** [Rule diagnostic](README.md#poro-c760566293e6178a)  
**Diagnostic:** The resource "Permission" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `Permission` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `Permission` is not registered.
