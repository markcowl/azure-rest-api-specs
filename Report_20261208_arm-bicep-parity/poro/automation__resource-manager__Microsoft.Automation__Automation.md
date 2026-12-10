# PORO violations: automation › Microsoft.Automation/Automation

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [automation › Microsoft.Automation/Automation](../specs/automation__resource-manager__Microsoft.Automation__Automation.md)

## No change to Bicep types (2)

- [AUDIT-C77C77CA4A650A53](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L263) `wrong-resource` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/jobs` — `jobListByAutomationAccount`
  - GET on a collection path; Bicep types do not use collection operations.
- [AUDIT-C77C77CA4A650A53](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L263) `wrong-operation-decorator` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/jobs` — `jobListByAutomationAccount`
  - GET on a collection path; Bicep types do not use collection operations.
