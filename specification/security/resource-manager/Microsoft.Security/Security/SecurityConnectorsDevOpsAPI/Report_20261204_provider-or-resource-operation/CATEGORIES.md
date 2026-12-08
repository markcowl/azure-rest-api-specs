# Categorized ARM operation findings

- Spec: `specification/security/resource-manager/Microsoft.Security/Security/SecurityConnectorsDevOpsAPI`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Unregistered resource (1)

### PORO-41A39C58C5CF9C30 — Unregistered resource

**Operation:** [`SecurityConnectorsDevOpsAPI.DevOpsConfigurations.devOpsOperationResultsGet`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/security/resource-manager/Microsoft.Security/Security/SecurityConnectorsDevOpsAPI/DevOpsConfiguration.tsp#L202)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/securityConnectors/{securityConnectorName}/devops/default/operationResults/{operationResultId}`  
**Origin:** [Rule diagnostic](README.md#poro-41a39c58c5cf9c30)  
**Diagnostic:** The resource "OperationStatusResult" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `OperationStatusResult` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `OperationStatusResult` is not registered.
