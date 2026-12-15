# model-as-resource details

- Spec: `specification/automation/resource-manager/Microsoft.Automation/Automation`
- Source commit: `27731940fbefb9f976cc56b92e67d51983c471d6`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/model-as-resource`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261214_model-as-resource/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### MAR-092406A39CF65AEF

**Operation:** [`Microsoft.Automation.AutomationAccounts.softwareUpdateConfigurationsList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L145)  
**Location:** [`specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp:145:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L145)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/softwareUpdateConfigurations`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/softwareUpdateConfigurations`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Automation/automationAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}`
  - Operations:
    - [`agentRegistrationInformationGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L177) — `GET` (action)
    - [`automation`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L164) — `GET` (action)
    - [`convertGraphRunbookContent`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L328) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L70) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L93) — `DELETE` (delete)
    - [`generateUri`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L458) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L62) — `GET` (read)
    - [`jobListByAutomationAccount`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L263) — `GET` (action)
    - [`keysListByAutomationAccount`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L252) — `POST` (action)
    - [`linkedWorkspaceGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L291) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L109) — `GET` (list)
    - [`listByAutomationAccount`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L215) — `GET` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L101) — `GET` (list)
    - [`listDeletedRunbooks`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L204) — `POST` (action)
    - [`regenerateKey`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L191) — `POST` (action)
    - [`softwareUpdateConfigurationMachineRunsList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L360) — `GET` (action)
    - [`softwareUpdateConfigurationRunsList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L419) — `GET` (action)
    - [`softwareUpdateConfigurationsList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L137) — `GET` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L81) — `PATCH` (update)
    - [`usagesListByAutomationAccount`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L237) — `GET` (action)

### MAR-CFB854001E240DBA

**Operation:** [`Microsoft.Automation.AutomationAccounts.automation`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L171)  
**Location:** [`specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp:171:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L171)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/privateLinkResources`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/privateLinkResources`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Automation/automationAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}`
  - Operations:
    - [`agentRegistrationInformationGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L177) — `GET` (action)
    - [`automation`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L164) — `GET` (action)
    - [`convertGraphRunbookContent`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L328) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L70) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L93) — `DELETE` (delete)
    - [`generateUri`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L458) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L62) — `GET` (read)
    - [`jobListByAutomationAccount`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L263) — `GET` (action)
    - [`keysListByAutomationAccount`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L252) — `POST` (action)
    - [`linkedWorkspaceGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L291) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L109) — `GET` (list)
    - [`listByAutomationAccount`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L215) — `GET` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L101) — `GET` (list)
    - [`listDeletedRunbooks`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L204) — `POST` (action)
    - [`regenerateKey`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L191) — `POST` (action)
    - [`softwareUpdateConfigurationMachineRunsList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L360) — `GET` (action)
    - [`softwareUpdateConfigurationRunsList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L419) — `GET` (action)
    - [`softwareUpdateConfigurationsList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L137) — `GET` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L81) — `PATCH` (update)
    - [`usagesListByAutomationAccount`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L237) — `GET` (action)

### MAR-809BF230E480F8A7

**Operation:** [`Microsoft.Automation.AutomationAccounts.jobListByAutomationAccount`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L272)  
**Location:** [`specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp:272:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L272)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/jobs`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/jobs`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Automation/automationAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}`
  - Operations:
    - [`agentRegistrationInformationGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L177) — `GET` (action)
    - [`automation`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L164) — `GET` (action)
    - [`convertGraphRunbookContent`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L328) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L70) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L93) — `DELETE` (delete)
    - [`generateUri`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L458) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L62) — `GET` (read)
    - [`jobListByAutomationAccount`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L263) — `GET` (action)
    - [`keysListByAutomationAccount`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L252) — `POST` (action)
    - [`linkedWorkspaceGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L291) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L109) — `GET` (list)
    - [`listByAutomationAccount`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L215) — `GET` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L101) — `GET` (list)
    - [`listDeletedRunbooks`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L204) — `POST` (action)
    - [`regenerateKey`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L191) — `POST` (action)
    - [`softwareUpdateConfigurationMachineRunsList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L360) — `GET` (action)
    - [`softwareUpdateConfigurationRunsList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L419) — `GET` (action)
    - [`softwareUpdateConfigurationsList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L137) — `GET` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L81) — `PATCH` (update)
    - [`usagesListByAutomationAccount`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L237) — `GET` (action)

### MAR-0E785BF812FAB110

**Operation:** [`Microsoft.Automation.AutomationAccounts.softwareUpdateConfigurationMachineRunsList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L368)  
**Location:** [`specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp:368:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L368)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/softwareUpdateConfigurationMachineRuns`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/softwareUpdateConfigurationMachineRuns`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Automation/automationAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}`
  - Operations:
    - [`agentRegistrationInformationGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L177) — `GET` (action)
    - [`automation`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L164) — `GET` (action)
    - [`convertGraphRunbookContent`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L328) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L70) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L93) — `DELETE` (delete)
    - [`generateUri`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L458) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L62) — `GET` (read)
    - [`jobListByAutomationAccount`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L263) — `GET` (action)
    - [`keysListByAutomationAccount`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L252) — `POST` (action)
    - [`linkedWorkspaceGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L291) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L109) — `GET` (list)
    - [`listByAutomationAccount`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L215) — `GET` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L101) — `GET` (list)
    - [`listDeletedRunbooks`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L204) — `POST` (action)
    - [`regenerateKey`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L191) — `POST` (action)
    - [`softwareUpdateConfigurationMachineRunsList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L360) — `GET` (action)
    - [`softwareUpdateConfigurationRunsList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L419) — `GET` (action)
    - [`softwareUpdateConfigurationsList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L137) — `GET` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L81) — `PATCH` (update)
    - [`usagesListByAutomationAccount`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L237) — `GET` (action)

### MAR-2C7D01DEFE686E34

**Operation:** [`Microsoft.Automation.AutomationAccounts.softwareUpdateConfigurationRunsList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L427)  
**Location:** [`specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp:427:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L427)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/softwareUpdateConfigurationRuns`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/softwareUpdateConfigurationRuns`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Automation/automationAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}`
  - Operations:
    - [`agentRegistrationInformationGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L177) — `GET` (action)
    - [`automation`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L164) — `GET` (action)
    - [`convertGraphRunbookContent`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L328) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L70) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L93) — `DELETE` (delete)
    - [`generateUri`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L458) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L62) — `GET` (read)
    - [`jobListByAutomationAccount`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L263) — `GET` (action)
    - [`keysListByAutomationAccount`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L252) — `POST` (action)
    - [`linkedWorkspaceGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L291) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L109) — `GET` (list)
    - [`listByAutomationAccount`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L215) — `GET` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L101) — `GET` (list)
    - [`listDeletedRunbooks`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L204) — `POST` (action)
    - [`regenerateKey`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L191) — `POST` (action)
    - [`softwareUpdateConfigurationMachineRunsList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L360) — `GET` (action)
    - [`softwareUpdateConfigurationRunsList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L419) — `GET` (action)
    - [`softwareUpdateConfigurationsList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L137) — `GET` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L81) — `PATCH` (update)
    - [`usagesListByAutomationAccount`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L237) — `GET` (action)

### MAR-6268998382217B48

**Operation:** [`Microsoft.Automation.Modules.listByModule`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/Module.tsp#L134)  
**Location:** [`specification/automation/resource-manager/Microsoft.Automation/Automation/Module.tsp:134:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/Module.tsp#L134)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/modules/{moduleName}/activities`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/modules/{moduleName}/activities`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Automation/automationAccounts/modules`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/Module.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/modules/{moduleName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/Module.tsp#L65) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/Module.tsp#L88) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/Module.tsp#L57) — `GET` (read)
    - [`listByAutomationAccount`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/Module.tsp#L97) — `GET` (list)
    - [`listByModule`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/Module.tsp#L125) — `GET` (action)
    - [`listByType`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/Module.tsp#L164) — `GET` (action)
    - [`listFieldsByModuleAndType`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/Module.tsp#L140) — `GET` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/Module.tsp#L76) — `PATCH` (update)

### MAR-E3C540D9648F5BE8

**Operation:** [`Microsoft.Automation.deletedAutomationAccountsOperationGroup.listBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/routes.tsp#L28)  
**Location:** [`specification/automation/resource-manager/Microsoft.Automation/Automation/routes.tsp:28:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/routes.tsp#L28)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Automation/deletedAutomationAccounts`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.Automation/deletedAutomationAccounts`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-720BB603D09A389F

**Operation:** [`Microsoft.Automation.SourceControls.sourceControlSyncJobListByAutomationAccount`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/SourceControl.tsp#L141)  
**Location:** [`specification/automation/resource-manager/Microsoft.Automation/Automation/SourceControl.tsp:141:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/SourceControl.tsp#L141)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/sourceControls/{sourceControlName}/sourceControlSyncJobs`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/sourceControls/{sourceControlName}/sourceControlSyncJobs`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Automation/automationAccounts/sourceControls`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/SourceControl.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/sourceControls/{sourceControlName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/SourceControl.tsp#L49) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/SourceControl.tsp#L72) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/SourceControl.tsp#L41) — `GET` (read)
    - [`listByAutomationAccount`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/SourceControl.tsp#L81) — `GET` (list)
    - [`listBySyncJob`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/SourceControl.tsp#L154) — `GET` (action)
    - [`sourceControlSyncJobListByAutomationAccount`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/SourceControl.tsp#L132) — `GET` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/automation/resource-manager/Microsoft.Automation/Automation/SourceControl.tsp#L60) — `PATCH` (update)
