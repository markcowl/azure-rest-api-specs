# no-resource-name-conflict details

- Spec: `specification/automation/resource-manager/Microsoft.Automation/Automation`
- Source commit: `8d01d9039a4cdac41a988fadce162e867e461248`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/no-resource-name-conflict`
- Operation correlation: `logical-name-and-path`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261230_no-resource-name-conflict-main/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Conflicts

### NRNC-DE64D948EB28

**Logical resource name:** `AutomationAccount`  
**Diagnostic:** [`specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp:119:3`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L119)  
**Correlation:** `matched`  
**Recommendation (override-operation-resource-name):** Set the optional resource-name argument on the ARM resource decorator for `nodeCountInformationGet` to a distinct value such as `AutomationAccountResourceGroup`, and use the same value for every operation that belongs to this resolved resource. If the operations are currently declared independently, refactor them into one resource operation interface so the name is defined once.

**Evidence:**

- `nodeCountInformationGet` is a `GET` read operation at [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L119).
- It is instantiated from `ArmResourceRead`.
- It is declared in interface `AutomationAccounts` at [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L61).
- The conflicting operation resolves to `Microsoft.Automation/automationAccounts/nodecounts`.

**Conflicting resources and operations:**

- [`Microsoft.Automation/automationAccounts/nodecounts`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/nodecounts/{countType}`
  - Operations:
    - [`nodeCountInformationGet`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L119) — `GET` (read)
- [`Microsoft.Automation/automationAccounts/softwareUpdateConfigurationMachineRuns`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/softwareUpdateConfigurationMachineRuns/{softwareUpdateConfigurationMachineRunId}`
  - Operations:
    - [`getById`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L348) — `GET` (read)
- [`Microsoft.Automation/automationAccounts/softwareUpdateConfigurationRuns`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/softwareUpdateConfigurationRuns/{softwareUpdateConfigurationRunId}`
  - Operations:
    - [`softwareUpdateConfigurationRunsGetById`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L409) — `GET` (read)
- [`Microsoft.Automation/automationAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}`
  - Operations:
    - [`agentRegistrationInformationGet`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L183) — `GET` (action)
    - [`automation`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L169) — `GET` (action)
    - [`convertGraphRunbookContent`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L336) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L72) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L96) — `DELETE` (delete)
    - [`generateUri`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L470) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L64) — `GET` (read)
    - [`jobListByAutomationAccount`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L270) — `GET` (action)
    - [`keysListByAutomationAccount`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L259) — `POST` (action)
    - [`linkedWorkspaceGet`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L298) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L112) — `GET` (list)
    - [`listByAutomationAccount`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L222) — `GET` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L104) — `GET` (list)
    - [`listDeletedRunbooks`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L211) — `POST` (action)
    - [`regenerateKey`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L198) — `POST` (action)
    - [`softwareUpdateConfigurationMachineRunsList`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L369) — `GET` (action)
    - [`softwareUpdateConfigurationRunsList`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L430) — `GET` (action)
    - [`softwareUpdateConfigurationsList`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L141) — `GET` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L84) — `PATCH` (update)
    - [`usagesListByAutomationAccount`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L244) — `GET` (action)

### NRNC-68307085AF1B

**Logical resource name:** `AutomationAccount`  
**Diagnostic:** [`specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp:348:3`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L348)  
**Correlation:** `matched`  
**Recommendation (override-operation-resource-name):** Set the optional resource-name argument on the ARM resource decorator for `getById` to a distinct value such as `AutomationAccountResourceGroup`, and use the same value for every operation that belongs to this resolved resource. If the operations are currently declared independently, refactor them into one resource operation interface so the name is defined once.

**Evidence:**

- `getById` is a `GET` read operation at [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L348).
- It is instantiated from `ArmResourceRead`.
- It is declared in interface `AutomationAccounts` at [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L61).
- The conflicting operation resolves to `Microsoft.Automation/automationAccounts/softwareUpdateConfigurationMachineRuns`.

**Conflicting resources and operations:**

- [`Microsoft.Automation/automationAccounts/nodecounts`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/nodecounts/{countType}`
  - Operations:
    - [`nodeCountInformationGet`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L119) — `GET` (read)
- [`Microsoft.Automation/automationAccounts/softwareUpdateConfigurationMachineRuns`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/softwareUpdateConfigurationMachineRuns/{softwareUpdateConfigurationMachineRunId}`
  - Operations:
    - [`getById`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L348) — `GET` (read)
- [`Microsoft.Automation/automationAccounts/softwareUpdateConfigurationRuns`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/softwareUpdateConfigurationRuns/{softwareUpdateConfigurationRunId}`
  - Operations:
    - [`softwareUpdateConfigurationRunsGetById`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L409) — `GET` (read)
- [`Microsoft.Automation/automationAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}`
  - Operations:
    - [`agentRegistrationInformationGet`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L183) — `GET` (action)
    - [`automation`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L169) — `GET` (action)
    - [`convertGraphRunbookContent`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L336) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L72) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L96) — `DELETE` (delete)
    - [`generateUri`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L470) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L64) — `GET` (read)
    - [`jobListByAutomationAccount`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L270) — `GET` (action)
    - [`keysListByAutomationAccount`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L259) — `POST` (action)
    - [`linkedWorkspaceGet`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L298) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L112) — `GET` (list)
    - [`listByAutomationAccount`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L222) — `GET` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L104) — `GET` (list)
    - [`listDeletedRunbooks`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L211) — `POST` (action)
    - [`regenerateKey`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L198) — `POST` (action)
    - [`softwareUpdateConfigurationMachineRunsList`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L369) — `GET` (action)
    - [`softwareUpdateConfigurationRunsList`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L430) — `GET` (action)
    - [`softwareUpdateConfigurationsList`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L141) — `GET` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L84) — `PATCH` (update)
    - [`usagesListByAutomationAccount`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L244) — `GET` (action)

### NRNC-2667E0F96139

**Logical resource name:** `AutomationAccount`  
**Diagnostic:** [`specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp:409:3`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L409)  
**Correlation:** `matched`  
**Recommendation (override-operation-resource-name):** Set the optional resource-name argument on the ARM resource decorator for `softwareUpdateConfigurationRunsGetById` to a distinct value such as `AutomationAccountResourceGroup`, and use the same value for every operation that belongs to this resolved resource. If the operations are currently declared independently, refactor them into one resource operation interface so the name is defined once.

**Evidence:**

- `softwareUpdateConfigurationRunsGetById` is a `GET` read operation at [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L409).
- It is instantiated from `ArmResourceRead`.
- It is declared in interface `AutomationAccounts` at [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L61).
- The conflicting operation resolves to `Microsoft.Automation/automationAccounts/softwareUpdateConfigurationRuns`.

**Conflicting resources and operations:**

- [`Microsoft.Automation/automationAccounts/nodecounts`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/nodecounts/{countType}`
  - Operations:
    - [`nodeCountInformationGet`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L119) — `GET` (read)
- [`Microsoft.Automation/automationAccounts/softwareUpdateConfigurationMachineRuns`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/softwareUpdateConfigurationMachineRuns/{softwareUpdateConfigurationMachineRunId}`
  - Operations:
    - [`getById`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L348) — `GET` (read)
- [`Microsoft.Automation/automationAccounts/softwareUpdateConfigurationRuns`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/softwareUpdateConfigurationRuns/{softwareUpdateConfigurationRunId}`
  - Operations:
    - [`softwareUpdateConfigurationRunsGetById`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L409) — `GET` (read)
- [`Microsoft.Automation/automationAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}`
  - Operations:
    - [`agentRegistrationInformationGet`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L183) — `GET` (action)
    - [`automation`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L169) — `GET` (action)
    - [`convertGraphRunbookContent`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L336) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L72) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L96) — `DELETE` (delete)
    - [`generateUri`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L470) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L64) — `GET` (read)
    - [`jobListByAutomationAccount`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L270) — `GET` (action)
    - [`keysListByAutomationAccount`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L259) — `POST` (action)
    - [`linkedWorkspaceGet`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L298) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L112) — `GET` (list)
    - [`listByAutomationAccount`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L222) — `GET` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L104) — `GET` (list)
    - [`listDeletedRunbooks`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L211) — `POST` (action)
    - [`regenerateKey`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L198) — `POST` (action)
    - [`softwareUpdateConfigurationMachineRunsList`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L369) — `GET` (action)
    - [`softwareUpdateConfigurationRunsList`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L430) — `GET` (action)
    - [`softwareUpdateConfigurationsList`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L141) — `GET` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L84) — `PATCH` (update)
    - [`usagesListByAutomationAccount`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/AutomationAccount.tsp#L244) — `GET` (action)

### NRNC-410C2BDC8ADA

**Logical resource name:** `DscNode`  
**Diagnostic:** [`specification/automation/resource-manager/Microsoft.Automation/Automation/DscNode.tsp:115:3`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/DscNode.tsp#L115)  
**Correlation:** `matched`  
**Recommendation (override-operation-resource-name):** Set the optional resource-name argument on the ARM resource decorator for `nodeReportsGet` to a distinct value such as `DscNodeResourceGroup`, and use the same value for every operation that belongs to this resolved resource. If the operations are currently declared independently, refactor them into one resource operation interface so the name is defined once.

**Evidence:**

- `nodeReportsGet` is a `GET` read operation at [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/DscNode.tsp#L115).
- It is instantiated from `ArmResourceRead`.
- It is declared in interface `DscNodes` at [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/DscNode.tsp#L29).
- The conflicting operation resolves to `Microsoft.Automation/automationAccounts/nodes/reports`.

**Conflicting resources and operations:**

- [`Microsoft.Automation/automationAccounts/nodes/reports`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/DscNode.tsp#L15)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/nodes/{nodeId}/reports/{reportId}`
  - Operations:
    - [`nodeReportsGet`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/DscNode.tsp#L115) — `GET` (read)
- [`Microsoft.Automation/automationAccounts/nodes`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/DscNode.tsp#L15)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/nodes/{nodeId}`
  - Operations:
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/DscNode.tsp#L48) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/DscNode.tsp#L31) — `GET` (read)
    - [`listByAutomationAccount`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/DscNode.tsp#L57) — `GET` (list)
    - [`listByNode`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/DscNode.tsp#L93) — `GET` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/DscNode.tsp#L39) — `PATCH` (update)

### NRNC-26BE2077A29D

**Logical resource name:** `Job`  
**Diagnostic:** [`specification/automation/resource-manager/Microsoft.Automation/Automation/Job.tsp:187:3`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/Job.tsp#L187)  
**Correlation:** `matched`  
**Recommendation (override-operation-resource-name):** Set the optional resource-name argument on the ARM resource decorator for `jobStreamGet` to a distinct value such as `JobResourceGroup`, and use the same value for every operation that belongs to this resolved resource. If the operations are currently declared independently, refactor them into one resource operation interface so the name is defined once.

**Evidence:**

- `jobStreamGet` is a `GET` read operation at [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/Job.tsp#L187).
- It is instantiated from `ArmResourceRead`.
- It is declared in interface `Jobs` at [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/Job.tsp#L28).
- The conflicting operation resolves to `Microsoft.Automation/automationAccounts/jobs/streams`.

**Conflicting resources and operations:**

- [`Microsoft.Automation/automationAccounts/jobs/streams`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/Job.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/jobs/{jobName}/streams/{jobStreamId}`
  - Operations:
    - [`jobStreamGet`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/Job.tsp#L187) — `GET` (read)
- [`Microsoft.Automation/automationAccounts/jobs`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/Job.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/jobs/{jobName}`
  - Operations:
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/Job.tsp#L48) — `PUT` (createOrUpdate)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/Job.tsp#L31) — `GET` (read)
    - [`getOutput`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/Job.tsp#L69) — `GET` (action)
    - [`getRunbookContent`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/Job.tsp#L98) — `GET` (action)
    - [`listByJob`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/Job.tsp#L215) — `GET` (action)
    - [`resume`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/Job.tsp#L167) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/Job.tsp#L147) — `POST` (action)
    - [`suspend`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/Job.tsp#L127) — `POST` (action)

### NRNC-B3E04F037A8E

**Logical resource name:** `SourceControl`  
**Diagnostic:** [`specification/automation/resource-manager/Microsoft.Automation/Automation/SourceControl.tsp:100:3`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/SourceControl.tsp#L100)  
**Correlation:** `matched`  
**Recommendation (override-operation-resource-name):** Set the optional resource-name argument on the ARM resource decorator for `create` to a distinct value such as `SourceControlResourceGroup`, and use the same value for every operation that belongs to this resolved resource. If the operations are currently declared independently, refactor them into one resource operation interface so the name is defined once.

**Evidence:**

- `create` is a `PUT` read operation at [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/SourceControl.tsp#L100).
- It is instantiated from `ArmResourceRead`.
- It is declared in interface `SourceControls` at [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/SourceControl.tsp#L40).
- The conflicting operation resolves to `Microsoft.Automation/automationAccounts/sourceControls/sourceControlSyncJobs`.

**Conflicting resources and operations:**

- [`Microsoft.Automation/automationAccounts/sourceControls/sourceControlSyncJobs/streams`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/SourceControl.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/sourceControls/{sourceControlName}/sourceControlSyncJobs/{sourceControlSyncJobId}/streams/{streamId}`
  - Operations:
    - [`sourceControlSyncJobStreamsGet`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/SourceControl.tsp#L180) — `GET` (read)
- [`Microsoft.Automation/automationAccounts/sourceControls/sourceControlSyncJobs`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/SourceControl.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/sourceControls/{sourceControlName}/sourceControlSyncJobs/{sourceControlSyncJobId}`
  - Operations:
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/SourceControl.tsp#L100) — `PUT` (read)
    - [`listBySyncJob`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/SourceControl.tsp#L158) — `GET` (action)
    - [`sourceControlSyncJobGet`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/SourceControl.tsp#L121) — `GET` (read)
- [`Microsoft.Automation/automationAccounts/sourceControls`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/SourceControl.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/sourceControls/{sourceControlName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/SourceControl.tsp#L50) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/SourceControl.tsp#L74) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/SourceControl.tsp#L42) — `GET` (read)
    - [`listByAutomationAccount`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/SourceControl.tsp#L83) — `GET` (list)
    - [`listBySyncJob`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/SourceControl.tsp#L158) — `GET` (action)
    - [`sourceControlSyncJobListByAutomationAccount`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/SourceControl.tsp#L136) — `GET` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/SourceControl.tsp#L62) — `PATCH` (update)

### NRNC-71F6DD2B8FB9

**Logical resource name:** `SourceControl`  
**Diagnostic:** [`specification/automation/resource-manager/Microsoft.Automation/Automation/SourceControl.tsp:180:3`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/SourceControl.tsp#L180)  
**Correlation:** `matched`  
**Recommendation (override-operation-resource-name):** Set the optional resource-name argument on the ARM resource decorator for `sourceControlSyncJobStreamsGet` to a distinct value such as `SourceControlResourceGroup`, and use the same value for every operation that belongs to this resolved resource. If the operations are currently declared independently, refactor them into one resource operation interface so the name is defined once.

**Evidence:**

- `sourceControlSyncJobStreamsGet` is a `GET` read operation at [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/SourceControl.tsp#L180).
- It is instantiated from `ArmResourceRead`.
- It is declared in interface `SourceControls` at [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/SourceControl.tsp#L40).
- The conflicting operation resolves to `Microsoft.Automation/automationAccounts/sourceControls/sourceControlSyncJobs/streams`.

**Conflicting resources and operations:**

- [`Microsoft.Automation/automationAccounts/sourceControls/sourceControlSyncJobs/streams`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/SourceControl.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/sourceControls/{sourceControlName}/sourceControlSyncJobs/{sourceControlSyncJobId}/streams/{streamId}`
  - Operations:
    - [`sourceControlSyncJobStreamsGet`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/SourceControl.tsp#L180) — `GET` (read)
- [`Microsoft.Automation/automationAccounts/sourceControls/sourceControlSyncJobs`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/SourceControl.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/sourceControls/{sourceControlName}/sourceControlSyncJobs/{sourceControlSyncJobId}`
  - Operations:
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/SourceControl.tsp#L100) — `PUT` (read)
    - [`listBySyncJob`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/SourceControl.tsp#L158) — `GET` (action)
    - [`sourceControlSyncJobGet`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/SourceControl.tsp#L121) — `GET` (read)
- [`Microsoft.Automation/automationAccounts/sourceControls`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/SourceControl.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/sourceControls/{sourceControlName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/SourceControl.tsp#L50) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/SourceControl.tsp#L74) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/SourceControl.tsp#L42) — `GET` (read)
    - [`listByAutomationAccount`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/SourceControl.tsp#L83) — `GET` (list)
    - [`listBySyncJob`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/SourceControl.tsp#L158) — `GET` (action)
    - [`sourceControlSyncJobListByAutomationAccount`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/SourceControl.tsp#L136) — `GET` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/automation/resource-manager/Microsoft.Automation/Automation/SourceControl.tsp#L62) — `PATCH` (update)
