# Categorized ARM operation findings

- Spec: `specification/databox/resource-manager/Microsoft.DataBox/DataBox`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Provider operation (1)

### PORO-20D09693B6DD5A2B — Provider operation

**Operation:** [`Microsoft.DataBox.Operations.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/databox/resource-manager/Microsoft.DataBox/DataBox/main.tsp#L54)  
**HTTP:** `GET /providers/Microsoft.DataBox/operations`  
**Origin:** [Rule diagnostic](README.md#poro-20d09693b6dd5a2b)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** If this operation is genuinely provider-scoped, add `@providerOperation` or use a provider operation template.

**Evidence:**

- Tenant provider route; no registered resource instance matched.
- Successful response 200 body: `Microsoft.DataBox.OperationList` (other).

## Needs review (3)

### PORO-82D00043E15C332E — Needs review

**Operation:** [`Microsoft.DataBox.ServiceOperationGroup.listAvailableSkusByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/databox/resource-manager/Microsoft.DataBox/DataBox/routes.tsp#L62)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBox/locations/{location}/availableSkus`  
**Origin:** [Rule diagnostic](README.md#poro-82d00043e15c332e)  
**Diagnostic:** This action operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.

### PORO-BB17446E53A9BB3B — Needs review

**Operation:** [`Microsoft.DataBox.ServiceOperationGroup.regionConfigurationByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/databox/resource-manager/Microsoft.DataBox/DataBox/routes.tsp#L80)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBox/locations/{location}/regionConfiguration`  
**Origin:** [Rule diagnostic](README.md#poro-bb17446e53a9bb3b)  
**Diagnostic:** This action operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.

### PORO-1EB761CC8DE7BFAF — Needs review

**Operation:** [`Microsoft.DataBox.ServiceOperationGroup.validateInputsByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/databox/resource-manager/Microsoft.DataBox/DataBox/routes.tsp#L98)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBox/locations/{location}/validateInputs`  
**Origin:** [Rule diagnostic](README.md#poro-1eb761cc8de7bfaf)  
**Diagnostic:** This action operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
