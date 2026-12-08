# Categorized ARM operation findings

- Spec: `specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleManagementAlerts`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Needs review (1)

### PORO-E21D544F7D4AAC7B — Needs review

**Operation:** [`Microsoft.RoleManagementAlerts.AlertOperationOperationGroup.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/authorization/resource-manager/Microsoft.Authorization/Authorization/RoleManagementAlerts/routes.tsp#L47)  
**HTTP:** `GET /{scope}/providers/Microsoft.Authorization/roleManagementAlertOperations/{operationId}`  
**Origin:** [Rule diagnostic](README.md#poro-e21d544f7d4aac7b)  
**Diagnostic:** This read operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Microsoft.RoleManagementAlerts.AlertOperationResult` (other).
