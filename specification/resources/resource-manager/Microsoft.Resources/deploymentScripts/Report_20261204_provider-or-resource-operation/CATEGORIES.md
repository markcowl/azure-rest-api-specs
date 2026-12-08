# Categorized ARM operation findings

- Spec: `specification/resources/resource-manager/Microsoft.Resources/deploymentScripts`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Wrong resource (1)

### AUDIT-DF1DBE9D335A7A1A — Wrong resource

**Operation:** [`DeploymentScriptsClient.DeploymentScripts.getLogs`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/deploymentScripts/DeploymentScript.tsp#L126)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Resources/deploymentScripts/{scriptName}/logs`  
**Origin:** Supplementary potential finding; not emitted by the rule  
**Recommended fix:** Review whether the operation should be associated with child resource `ScriptLog` instead of parent `DeploymentScript`; if so, use the child resource in the appropriate ARM operation decorator or template.

**Evidence:**

- Currently associated resource: `DeploymentScript` (`Microsoft.Resources/deploymentScripts`).
- Matching registered resource: `ScriptLog` (`Microsoft.Resources/deploymentScripts/logs`); https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/deploymentScripts/ScriptLog.tsp#L14
- Current operation category: `action`; route suggests `list`.
- Successful response 200 body: `DeploymentScriptsClient.ScriptLogsList` (resource-list).

## Wrong operation decorator (1)

### AUDIT-DF1DBE9D335A7A1A — Wrong operation decorator

**Operation:** [`DeploymentScriptsClient.DeploymentScripts.getLogs`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/deploymentScripts/DeploymentScript.tsp#L126)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Resources/deploymentScripts/{scriptName}/logs`  
**Origin:** Supplementary potential finding; not emitted by the rule  
**Recommended fix:** Review the intended semantics and use `@armResourceList` or the corresponding template for `ScriptLog` rather than the current `action` classification.

**Evidence:**

- Currently associated resource: `DeploymentScript` (`Microsoft.Resources/deploymentScripts`).
- Matching registered resource: `ScriptLog` (`Microsoft.Resources/deploymentScripts/logs`); https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/resources/resource-manager/Microsoft.Resources/deploymentScripts/ScriptLog.tsp#L14
- Current operation category: `action`; route suggests `list`.
- Successful response 200 body: `DeploymentScriptsClient.ScriptLogsList` (resource-list).
