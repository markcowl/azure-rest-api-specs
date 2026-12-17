# PORO violations: automation › Microsoft.Automation/Automation

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [automation › Microsoft.Automation/Automation](../specs/automation__resource-manager__Microsoft.Automation__Automation.md)

## No change to Bicep types (2)

- [AUDIT-6EA865700347CC10](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L265) `wrong-resource` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/jobs` — `jobListByAutomationAccount`
  - GET on a collection path; Bicep types do not use collection operations.
- [AUDIT-6EA865700347CC10](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L265) `wrong-operation-decorator` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/jobs` — `jobListByAutomationAccount`
  - GET on a collection path; Bicep types do not use collection operations.
