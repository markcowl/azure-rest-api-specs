# Categorized ARM operation findings

- Spec: `specification/security/resource-manager/Microsoft.Security/Security/GovernanceAPI`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Unregistered resource (1)

### PORO-33C25EB389B0CC80 — Unregistered resource

**Operation:** [`GovernanceAPI.GovernanceRules.operationResults`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/security/resource-manager/Microsoft.Security/Security/GovernanceAPI/GovernanceRule.tsp#L129)  
**HTTP:** `GET /{scope}/providers/Microsoft.Security/governanceRules/{ruleId}/operationResults/{operationId}`  
**Origin:** [Rule diagnostic](README.md#poro-33c25eb389b0cc80)  
**Diagnostic:** The resource "OperationResult" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `OperationResult` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `OperationResult` is not registered.
