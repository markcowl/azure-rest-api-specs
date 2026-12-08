# Categorized ARM operation findings

- Spec: `specification/automation/resource-manager/Microsoft.Automation/Automation`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Wrong resource (1)

### AUDIT-7F07E4C4BA71623E — Wrong resource

**Operation:** [`Microsoft.Automation.AutomationAccounts.jobListByAutomationAccount`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L263)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/jobs`  
**Origin:** Supplementary potential finding; not emitted by the rule  
**Recommended fix:** Review whether the operation should be associated with child resource `Job` instead of parent `AutomationAccount`; if so, use the child resource in the appropriate ARM operation decorator or template.

**Evidence:**

- Currently associated resource: `AutomationAccount` (`Microsoft.Automation/automationAccounts`).
- Matching registered resource: `Job` (`Microsoft.Automation/automationAccounts/jobs`); https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/automation/resource-manager/Microsoft.Automation/Automation/Job.tsp#L14
- Current operation category: `action`; route suggests `list`.
- Successful response 200 body: `Microsoft.Automation.JobListResultV2` (resource-list).

## Wrong operation decorator (1)

### AUDIT-7F07E4C4BA71623E — Wrong operation decorator

**Operation:** [`Microsoft.Automation.AutomationAccounts.jobListByAutomationAccount`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L263)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/jobs`  
**Origin:** Supplementary potential finding; not emitted by the rule  
**Recommended fix:** Review the intended semantics and use `@armResourceList` or the corresponding template for `Job` rather than the current `action` classification.

**Evidence:**

- Currently associated resource: `AutomationAccount` (`Microsoft.Automation/automationAccounts`).
- Matching registered resource: `Job` (`Microsoft.Automation/automationAccounts/jobs`); https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/automation/resource-manager/Microsoft.Automation/Automation/Job.tsp#L14
- Current operation category: `action`; route suggests `list`.
- Successful response 200 body: `Microsoft.Automation.JobListResultV2` (resource-list).
