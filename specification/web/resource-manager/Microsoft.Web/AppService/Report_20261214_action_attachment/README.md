# arm-resource-action-attachment details

- Spec: `specification/web/resource-manager/Microsoft.Web/AppService`
- Source commit: `7efda05c149aa3e70039cc4550335f58c321e763`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/arm-resource-action-attachment`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261214_action_attachment/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### ARAA-C0601D818FF8ACC1

**Operation:** [`Microsoft.Web.AppServicePlans.recycleManagedInstanceWorker`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L89)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp:89:3`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L89)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/serverfarms/{name}/workers/{workerName}/recycleinstance`  
**Diagnostic (warning, ancestor-resource-action):** The action should be attached to the appropriate resource. The operation path contains the resource segment 'workers/{workerName}' beyond the instance path of resource 'AppServicePlan'. Correct the path, or attach the action operation to the appropriate resource, creating intermediate resources if necessary.  
**Correlation:** `matched`  
**Recommendation (reattach-resource-action):** The action should be attached to the appropriate resource, using the last child type/{name} segment `workers/{workerName}` in the operation path. If the route is correct, attach the action to that child resource and register intermediate resources if necessary; if the extra segments are accidental, correct the route instead. Preserve the intended wire contract. The suggested remediation has not been validated.

**Bicep parity:** Not a Bicep [“Action attached to an ancestor resource (extra resource segments in the route)”](https://github.com/markcowl/azure-rest-api-specs/blob/ca201401d16ab59a0049b49d113d2b6930abe6e6/Report_20261208_arm-bicep-parity/poro-gaps.md#registered-ancestor) candidate — No Bicep finding references the operation.

- No Bicep finding in folder(s) `web` references this operation (compared API versions: 2025-03-01). The rule finding stands on its own; Bicep impact is not established.
- [Bicep spec issues](https://github.com/markcowl/azure-rest-api-specs/blob/ca201401d16ab59a0049b49d113d2b6930abe6e6/Report_20261208_arm-bicep-parity/specs/web__resource-manager__Microsoft.Web__AppService.md)

**Evidence:**

- The semantic operation resolves to `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/serverfarms/{name}/workers/{workerName}/recycleinstance`.
- The diagnostic names the referenced model `AppServicePlan`.
- 1 resolved resource record(s) contain the exact semantic operation.
- Current registered owner(s): `Microsoft.Web/serverfarms` at `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/serverfarms/{name}`.

**Correlated resource records and operations:**

- [`Microsoft.Web/serverfarms`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L15)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/serverfarms/{name}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L127) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L166) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L116) — `GET` (read)
    - [`getServerFarmInstanceDetails`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L103) — `POST` (action)
    - [`getServerFarmRdpPassword`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L70) — `POST` (action)
    - [`getServerFarmSkus`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L315) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L184) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L173) — `GET` (list)
    - [`listCapabilities`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L203) — `GET` (action)
    - [`listHybridConnections`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L217) — `GET` (action)
    - [`listUsages`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L329) — `GET` (action)
    - [`listWebApps`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L281) — `GET` (action)
    - [`rebootWorker`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L351) — `POST` (action)
    - [`recycleManagedInstanceWorker`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L83) — `POST` (action)
    - [`restartWebApps`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L232) — `POST` (action)
    - [`startWebApps`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L253) — `POST` (action)
    - [`stopWebApps`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L267) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L145) — `PATCH` (update)

### ARAA-EFB690EFADB55B97

**Operation:** [`Microsoft.Web.AppServicePlans.rebootWorker`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L358)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp:358:3`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L358)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/serverfarms/{name}/workers/{workerName}/reboot`  
**Diagnostic (warning, ancestor-resource-action):** The action should be attached to the appropriate resource. The operation path contains the resource segment 'workers/{workerName}' beyond the instance path of resource 'AppServicePlan'. Correct the path, or attach the action operation to the appropriate resource, creating intermediate resources if necessary.  
**Correlation:** `matched`  
**Recommendation (reattach-resource-action):** The action should be attached to the appropriate resource, using the last child type/{name} segment `workers/{workerName}` in the operation path. If the route is correct, attach the action to that child resource and register intermediate resources if necessary; if the extra segments are accidental, correct the route instead. Preserve the intended wire contract. The suggested remediation has not been validated.

**Bicep parity:** Not a Bicep [“Action attached to an ancestor resource (extra resource segments in the route)”](https://github.com/markcowl/azure-rest-api-specs/blob/ca201401d16ab59a0049b49d113d2b6930abe6e6/Report_20261208_arm-bicep-parity/poro-gaps.md#registered-ancestor) candidate — No Bicep finding references the operation.

- No Bicep finding in folder(s) `web` references this operation (compared API versions: 2025-03-01). The rule finding stands on its own; Bicep impact is not established.
- [Bicep spec issues](https://github.com/markcowl/azure-rest-api-specs/blob/ca201401d16ab59a0049b49d113d2b6930abe6e6/Report_20261208_arm-bicep-parity/specs/web__resource-manager__Microsoft.Web__AppService.md)

**Evidence:**

- The semantic operation resolves to `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/serverfarms/{name}/workers/{workerName}/reboot`.
- The diagnostic names the referenced model `AppServicePlan`.
- 1 resolved resource record(s) contain the exact semantic operation.
- Current registered owner(s): `Microsoft.Web/serverfarms` at `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/serverfarms/{name}`.

**Correlated resource records and operations:**

- [`Microsoft.Web/serverfarms`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L15)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/serverfarms/{name}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L127) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L166) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L116) — `GET` (read)
    - [`getServerFarmInstanceDetails`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L103) — `POST` (action)
    - [`getServerFarmRdpPassword`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L70) — `POST` (action)
    - [`getServerFarmSkus`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L315) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L184) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L173) — `GET` (list)
    - [`listCapabilities`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L203) — `GET` (action)
    - [`listHybridConnections`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L217) — `GET` (action)
    - [`listUsages`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L329) — `GET` (action)
    - [`listWebApps`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L281) — `GET` (action)
    - [`rebootWorker`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L351) — `POST` (action)
    - [`recycleManagedInstanceWorker`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L83) — `POST` (action)
    - [`restartWebApps`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L232) — `POST` (action)
    - [`startWebApps`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L253) — `POST` (action)
    - [`stopWebApps`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L267) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L145) — `PATCH` (update)

### ARAA-1A2A60882A681442

**Operation:** [`Microsoft.Web.SiteWorkflows.regenerateAccessKey`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1566)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp:1566:3`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1566)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/hostruntime/runtime/webhooks/workflow/api/management/workflows/{workflowName}/regenerateAccessKey`  
**Diagnostic (warning, ancestor-resource-action):** The action should be attached to the appropriate resource. The operation path contains the resource segment 'workflows/{workflowName}' beyond the instance path of resource 'Site'. Correct the path, or attach the action operation to the appropriate resource, creating intermediate resources if necessary.  
**Correlation:** `matched`  
**Recommendation (reattach-resource-action):** The action should be attached to the appropriate resource, using the last child type/{name} segment `workflows/{workflowName}` in the operation path. If the route is correct, attach the action to that child resource and register intermediate resources if necessary; if the extra segments are accidental, correct the route instead. Preserve the intended wire contract. The suggested remediation has not been validated.

**Bicep parity:** Not a Bicep [“Action attached to an ancestor resource (extra resource segments in the route)”](https://github.com/markcowl/azure-rest-api-specs/blob/ca201401d16ab59a0049b49d113d2b6930abe6e6/Report_20261208_arm-bicep-parity/poro-gaps.md#registered-ancestor) candidate — No Bicep finding references the operation.

- No Bicep finding in folder(s) `web` references this operation (compared API versions: 2025-03-01). The rule finding stands on its own; Bicep impact is not established.
- [Bicep spec issues](https://github.com/markcowl/azure-rest-api-specs/blob/ca201401d16ab59a0049b49d113d2b6930abe6e6/Report_20261208_arm-bicep-parity/specs/web__resource-manager__Microsoft.Web__AppService.md)

**Evidence:**

- The semantic operation resolves to `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/hostruntime/runtime/webhooks/workflow/api/management/workflows/{workflowName}/regenerateAccessKey`.
- The diagnostic names the referenced model `Site`.
- 1 resolved resource record(s) contain the exact semantic operation.
- Current registered owner(s): `Microsoft.Web/sites` at `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}`.

**Correlated resource records and operations:**

- [`Microsoft.Web/sites`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}`
  - Operations:
    - [`analyzeCustomHostname`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L200) — `GET` (action)
    - [`analyzeCustomHostnameSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1766) — `GET` (action)
    - [`applySlotConfigToProduction`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L220) — `POST` (action)
    - [`applySlotConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1787) — `POST` (action)
    - [`backup`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L235) — `POST` (action)
    - [`backupSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1802) — `POST` (action)
    - [`createOneDeployOperation`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L553) — `PUT` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L118) — `PUT` (createOrUpdate)
    - [`createOrUpdateHostSecret`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L622) — `PUT` (action)
    - [`createOrUpdateHostSecretSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2170) — `PUT` (action)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L156) — `DELETE` (delete)
    - [`deleteBackupConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L351) — `DELETE` (action)
    - [`deleteBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1919) — `DELETE` (action)
    - [`deleteHostSecret`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L649) — `DELETE` (action)
    - [`deleteHostSecretSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2201) — `DELETE` (action)
    - [`deployWorkflowArtifacts`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1434) — `POST` (action)
    - [`deployWorkflowArtifactsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2892) — `POST` (action)
    - [`disableAllForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1526) — `POST` (action)
    - [`discoverBackup`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L526) — `POST` (action)
    - [`discoverBackupSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2104) — `POST` (action)
    - [`generateNewSitePublishingPassword`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1036) — `POST` (action)
    - [`generateNewSitePublishingPasswordSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2490) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L107) — `GET` (read)
    - [`getAuthSettings`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L293) — `POST` (action)
    - [`getAuthSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1861) — `POST` (action)
    - [`getBackupConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L367) — `POST` (action)
    - [`getBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1935) — `POST` (action)
    - [`getContainerLogsZip`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L504) — `POST` (action)
    - [`getContainerLogsZipSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2081) — `POST` (action)
    - [`getFunctionsAdminToken`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L569) — `GET` (action)
    - [`getFunctionsAdminTokenSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2117) — `GET` (action)
    - [`getNetworkSecurityPerimeterConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L817) — `GET` (action)
    - [`getNetworkTraceOperation`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L842) — `GET` (action)
    - [`getNetworkTraceOperationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2299) — `GET` (action)
    - [`getNetworkTraceOperationSlotV2`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2442) — `GET` (action)
    - [`getNetworkTraceOperationV2`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L986) — `GET` (action)
    - [`getNetworkTraces`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L966) — `GET` (action)
    - [`getNetworkTracesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2423) — `GET` (action)
    - [`getNetworkTracesSlotV2`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2471) — `GET` (action)
    - [`getNetworkTracesV2`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1015) — `GET` (action)
    - [`getOneDeployStatus`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L539) — `GET` (action)
    - [`getPrivateLinkResources`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1104) — `GET` (action)
    - [`getPrivateLinkResourcesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2558) — `GET` (action)
    - [`getSitePhpErrorLogFlag`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1075) — `GET` (action)
    - [`getSitePhpErrorLogFlagSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2529) — `GET` (action)
    - [`getWebSiteContainerLogs`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L482) — `POST` (action)
    - [`getWebSiteContainerLogsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2058) — `POST` (action)
    - [`isCloneable`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L707) — `POST` (action)
    - [`isCloneableSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2259) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L188) — `GET` (list)
    - [`listApplicationSettings`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L264) — `POST` (action)
    - [`listApplicationSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1832) — `POST` (action)
    - [`listAzureStorageAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L322) — `POST` (action)
    - [`listAzureStorageAccountsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1890) — `POST` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1748) — `GET` (list)
    - [`listConnectionStrings`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L396) — `POST` (action)
    - [`listConnectionStringsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1964) — `POST` (action)
    - [`listHistoryForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1466) — `GET` (action)
    - [`listHostKeys`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L583) — `POST` (action)
    - [`listHostKeysSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2131) — `POST` (action)
    - [`listHybridConnections`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L677) — `GET` (action)
    - [`listHybridConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2229) — `GET` (action)
    - [`listMetadata`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L425) — `POST` (action)
    - [`listMetadataSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1993) — `POST` (action)
    - [`listNetworkSecurityPerimeterConfigurations`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L800) — `GET` (action)
    - [`listPerfMonCounters`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1053) — `GET` (action)
    - [`listPerfMonCountersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2507) — `GET` (action)
    - [`listPremierAddOns`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1089) — `GET` (action)
    - [`listPremierAddOnsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2543) — `GET` (action)
    - [`listPublishingCredentials`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L438) — `POST` (action)
    - [`listPublishingCredentialsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2006) — `POST` (action)
    - [`listPublishingProfileXmlWithSecrets`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1118) — `POST` (action)
    - [`listPublishingProfileXmlWithSecretsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2572) — `POST` (action)
    - [`listRecommendedRulesForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1496) — `GET` (action)
    - [`listRelayServiceConnections`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L692) — `GET` (action)
    - [`listRelayServiceConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2244) — `GET` (action)
    - [`listSiteBackups`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L720) — `POST` (action)
    - [`listSiteBackupsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2272) — `POST` (action)
    - [`listSitePushSettings`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L469) — `POST` (action)
    - [`listSitePushSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2045) — `POST` (action)
    - [`listSlotDifferencesFromProduction`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1232) — `POST` (action)
    - [`listSlotDifferencesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2690) — `POST` (action)
    - [`listSnapshots`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1263) — `GET` (action)
    - [`listSnapshotsFromDRSecondary`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1278) — `GET` (action)
    - [`listSnapshotsFromDRSecondarySlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2736) — `GET` (action)
    - [`listSnapshotsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2721) — `GET` (action)
    - [`listSyncFunctionTriggers`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L734) — `POST` (action)
    - [`listSyncFunctionTriggersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2286) — `POST` (action)
    - [`listSyncStatus`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L596) — `POST` (action)
    - [`listSyncStatusSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2144) — `POST` (action)
    - [`listUsages`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1412) — `GET` (action)
    - [`listUsagesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2870) — `GET` (action)
    - [`listWorkflowsConnections`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1449) — `POST` (action)
    - [`listWorkflowsConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2908) — `POST` (action)
    - [`migrateMySql`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L785) — `POST` (action)
    - [`migrateStorage`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L760) — `PUT` (action)
    - [`refreshSiteSilos`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/SiteSilo.tsp#L91) — `POST` (action)
    - [`regenerateAccessKey`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1562) — `POST` (action)
    - [`resetAllFiltersForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1542) — `POST` (action)
    - [`resetProductionSlotConfig`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1140) — `POST` (action)
    - [`resetSlotConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2594) — `POST` (action)
    - [`restart`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1155) — `POST` (action)
    - [`restartSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2609) — `POST` (action)
    - [`restoreFromBackupBlob`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1184) — `POST` (action)
    - [`restoreFromBackupBlobSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2639) — `POST` (action)
    - [`restoreFromDeletedApp`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1200) — `POST` (action)
    - [`restoreFromDeletedAppSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2656) — `POST` (action)
    - [`restoreSnapshot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1216) — `POST` (action)
    - [`restoreSnapshotSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2673) — `POST` (action)
    - [`start`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1294) — `POST` (action)
    - [`startNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1309) — `POST` (action)
    - [`startNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2767) — `POST` (action)
    - [`startSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2752) — `POST` (action)
    - [`startWebSiteNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L871) — `POST` (action)
    - [`startWebSiteNetworkTraceOperation`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L907) — `POST` (action)
    - [`startWebSiteNetworkTraceOperationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2364) — `POST` (action)
    - [`startWebSiteNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2328) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1353) — `POST` (action)
    - [`stopNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1368) — `POST` (action)
    - [`stopNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2825) — `POST` (action)
    - [`stopSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2810) — `POST` (action)
    - [`stopWebSiteNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L949) — `POST` (action)
    - [`stopWebSiteNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2406) — `POST` (action)
    - [`swapSlotSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2704) — `POST` (action)
    - [`swapSlotWithProduction`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1246) — `POST` (action)
    - [`syncFunctions`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L609) — `POST` (action)
    - [`syncFunctionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2157) — `POST` (action)
    - [`syncFunctionTriggers`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1399) — `POST` (action)
    - [`syncFunctionTriggersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2857) — `POST` (action)
    - [`syncRepository`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1384) — `POST` (action)
    - [`syncRepositorySlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2842) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L136) — `PATCH` (update)
    - [`updateApplicationSettings`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L248) — `PUT` (action)
    - [`updateApplicationSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1816) — `PUT` (action)
    - [`updateAuthSettings`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L277) — `PUT` (action)
    - [`updateAuthSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1845) — `PUT` (action)
    - [`updateAzureStorageAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L306) — `PUT` (action)
    - [`updateAzureStorageAccountsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1874) — `PUT` (action)
    - [`updateBackupConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L335) — `PUT` (action)
    - [`updateBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1903) — `PUT` (action)
    - [`updateConnectionStrings`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L380) — `PUT` (action)
    - [`updateConnectionStringsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1948) — `PUT` (action)
    - [`updateMachineKey`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L747) — `POST` (action)
    - [`updateMetadata`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L409) — `PUT` (action)
    - [`updateMetadataSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1977) — `PUT` (action)
    - [`updateSitePushSettings`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L453) — `PUT` (action)
    - [`updateSitePushSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2029) — `PUT` (action)
    - [`validate`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1575) — `POST` (action)

### ARAA-54CC95FA789556BA

**Operation:** [`Microsoft.Web.SiteWorkflows.validate`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1579)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp:1579:3`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1579)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/hostruntime/runtime/webhooks/workflow/api/management/workflows/{workflowName}/validate`  
**Diagnostic (warning, ancestor-resource-action):** The action should be attached to the appropriate resource. The operation path contains the resource segment 'workflows/{workflowName}' beyond the instance path of resource 'Site'. Correct the path, or attach the action operation to the appropriate resource, creating intermediate resources if necessary.  
**Correlation:** `matched`  
**Recommendation (reattach-resource-action):** The action should be attached to the appropriate resource, using the last child type/{name} segment `workflows/{workflowName}` in the operation path. If the route is correct, attach the action to that child resource and register intermediate resources if necessary; if the extra segments are accidental, correct the route instead. Preserve the intended wire contract. The suggested remediation has not been validated.

**Bicep parity:** Not a Bicep [“Action attached to an ancestor resource (extra resource segments in the route)”](https://github.com/markcowl/azure-rest-api-specs/blob/ca201401d16ab59a0049b49d113d2b6930abe6e6/Report_20261208_arm-bicep-parity/poro-gaps.md#registered-ancestor) candidate — No Bicep finding references the operation.

- No Bicep finding in folder(s) `web` references this operation (compared API versions: 2025-03-01). The rule finding stands on its own; Bicep impact is not established.
- [Bicep spec issues](https://github.com/markcowl/azure-rest-api-specs/blob/ca201401d16ab59a0049b49d113d2b6930abe6e6/Report_20261208_arm-bicep-parity/specs/web__resource-manager__Microsoft.Web__AppService.md)

**Evidence:**

- The semantic operation resolves to `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/hostruntime/runtime/webhooks/workflow/api/management/workflows/{workflowName}/validate`.
- The diagnostic names the referenced model `Site`.
- 1 resolved resource record(s) contain the exact semantic operation.
- Current registered owner(s): `Microsoft.Web/sites` at `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}`.

**Correlated resource records and operations:**

- [`Microsoft.Web/sites`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}`
  - Operations:
    - [`analyzeCustomHostname`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L200) — `GET` (action)
    - [`analyzeCustomHostnameSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1766) — `GET` (action)
    - [`applySlotConfigToProduction`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L220) — `POST` (action)
    - [`applySlotConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1787) — `POST` (action)
    - [`backup`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L235) — `POST` (action)
    - [`backupSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1802) — `POST` (action)
    - [`createOneDeployOperation`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L553) — `PUT` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L118) — `PUT` (createOrUpdate)
    - [`createOrUpdateHostSecret`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L622) — `PUT` (action)
    - [`createOrUpdateHostSecretSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2170) — `PUT` (action)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L156) — `DELETE` (delete)
    - [`deleteBackupConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L351) — `DELETE` (action)
    - [`deleteBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1919) — `DELETE` (action)
    - [`deleteHostSecret`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L649) — `DELETE` (action)
    - [`deleteHostSecretSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2201) — `DELETE` (action)
    - [`deployWorkflowArtifacts`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1434) — `POST` (action)
    - [`deployWorkflowArtifactsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2892) — `POST` (action)
    - [`disableAllForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1526) — `POST` (action)
    - [`discoverBackup`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L526) — `POST` (action)
    - [`discoverBackupSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2104) — `POST` (action)
    - [`generateNewSitePublishingPassword`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1036) — `POST` (action)
    - [`generateNewSitePublishingPasswordSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2490) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L107) — `GET` (read)
    - [`getAuthSettings`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L293) — `POST` (action)
    - [`getAuthSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1861) — `POST` (action)
    - [`getBackupConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L367) — `POST` (action)
    - [`getBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1935) — `POST` (action)
    - [`getContainerLogsZip`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L504) — `POST` (action)
    - [`getContainerLogsZipSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2081) — `POST` (action)
    - [`getFunctionsAdminToken`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L569) — `GET` (action)
    - [`getFunctionsAdminTokenSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2117) — `GET` (action)
    - [`getNetworkSecurityPerimeterConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L817) — `GET` (action)
    - [`getNetworkTraceOperation`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L842) — `GET` (action)
    - [`getNetworkTraceOperationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2299) — `GET` (action)
    - [`getNetworkTraceOperationSlotV2`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2442) — `GET` (action)
    - [`getNetworkTraceOperationV2`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L986) — `GET` (action)
    - [`getNetworkTraces`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L966) — `GET` (action)
    - [`getNetworkTracesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2423) — `GET` (action)
    - [`getNetworkTracesSlotV2`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2471) — `GET` (action)
    - [`getNetworkTracesV2`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1015) — `GET` (action)
    - [`getOneDeployStatus`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L539) — `GET` (action)
    - [`getPrivateLinkResources`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1104) — `GET` (action)
    - [`getPrivateLinkResourcesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2558) — `GET` (action)
    - [`getSitePhpErrorLogFlag`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1075) — `GET` (action)
    - [`getSitePhpErrorLogFlagSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2529) — `GET` (action)
    - [`getWebSiteContainerLogs`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L482) — `POST` (action)
    - [`getWebSiteContainerLogsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2058) — `POST` (action)
    - [`isCloneable`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L707) — `POST` (action)
    - [`isCloneableSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2259) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L188) — `GET` (list)
    - [`listApplicationSettings`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L264) — `POST` (action)
    - [`listApplicationSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1832) — `POST` (action)
    - [`listAzureStorageAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L322) — `POST` (action)
    - [`listAzureStorageAccountsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1890) — `POST` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1748) — `GET` (list)
    - [`listConnectionStrings`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L396) — `POST` (action)
    - [`listConnectionStringsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1964) — `POST` (action)
    - [`listHistoryForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1466) — `GET` (action)
    - [`listHostKeys`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L583) — `POST` (action)
    - [`listHostKeysSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2131) — `POST` (action)
    - [`listHybridConnections`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L677) — `GET` (action)
    - [`listHybridConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2229) — `GET` (action)
    - [`listMetadata`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L425) — `POST` (action)
    - [`listMetadataSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1993) — `POST` (action)
    - [`listNetworkSecurityPerimeterConfigurations`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L800) — `GET` (action)
    - [`listPerfMonCounters`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1053) — `GET` (action)
    - [`listPerfMonCountersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2507) — `GET` (action)
    - [`listPremierAddOns`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1089) — `GET` (action)
    - [`listPremierAddOnsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2543) — `GET` (action)
    - [`listPublishingCredentials`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L438) — `POST` (action)
    - [`listPublishingCredentialsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2006) — `POST` (action)
    - [`listPublishingProfileXmlWithSecrets`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1118) — `POST` (action)
    - [`listPublishingProfileXmlWithSecretsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2572) — `POST` (action)
    - [`listRecommendedRulesForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1496) — `GET` (action)
    - [`listRelayServiceConnections`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L692) — `GET` (action)
    - [`listRelayServiceConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2244) — `GET` (action)
    - [`listSiteBackups`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L720) — `POST` (action)
    - [`listSiteBackupsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2272) — `POST` (action)
    - [`listSitePushSettings`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L469) — `POST` (action)
    - [`listSitePushSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2045) — `POST` (action)
    - [`listSlotDifferencesFromProduction`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1232) — `POST` (action)
    - [`listSlotDifferencesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2690) — `POST` (action)
    - [`listSnapshots`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1263) — `GET` (action)
    - [`listSnapshotsFromDRSecondary`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1278) — `GET` (action)
    - [`listSnapshotsFromDRSecondarySlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2736) — `GET` (action)
    - [`listSnapshotsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2721) — `GET` (action)
    - [`listSyncFunctionTriggers`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L734) — `POST` (action)
    - [`listSyncFunctionTriggersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2286) — `POST` (action)
    - [`listSyncStatus`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L596) — `POST` (action)
    - [`listSyncStatusSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2144) — `POST` (action)
    - [`listUsages`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1412) — `GET` (action)
    - [`listUsagesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2870) — `GET` (action)
    - [`listWorkflowsConnections`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1449) — `POST` (action)
    - [`listWorkflowsConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2908) — `POST` (action)
    - [`migrateMySql`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L785) — `POST` (action)
    - [`migrateStorage`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L760) — `PUT` (action)
    - [`refreshSiteSilos`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/SiteSilo.tsp#L91) — `POST` (action)
    - [`regenerateAccessKey`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1562) — `POST` (action)
    - [`resetAllFiltersForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1542) — `POST` (action)
    - [`resetProductionSlotConfig`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1140) — `POST` (action)
    - [`resetSlotConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2594) — `POST` (action)
    - [`restart`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1155) — `POST` (action)
    - [`restartSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2609) — `POST` (action)
    - [`restoreFromBackupBlob`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1184) — `POST` (action)
    - [`restoreFromBackupBlobSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2639) — `POST` (action)
    - [`restoreFromDeletedApp`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1200) — `POST` (action)
    - [`restoreFromDeletedAppSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2656) — `POST` (action)
    - [`restoreSnapshot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1216) — `POST` (action)
    - [`restoreSnapshotSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2673) — `POST` (action)
    - [`start`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1294) — `POST` (action)
    - [`startNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1309) — `POST` (action)
    - [`startNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2767) — `POST` (action)
    - [`startSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2752) — `POST` (action)
    - [`startWebSiteNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L871) — `POST` (action)
    - [`startWebSiteNetworkTraceOperation`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L907) — `POST` (action)
    - [`startWebSiteNetworkTraceOperationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2364) — `POST` (action)
    - [`startWebSiteNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2328) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1353) — `POST` (action)
    - [`stopNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1368) — `POST` (action)
    - [`stopNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2825) — `POST` (action)
    - [`stopSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2810) — `POST` (action)
    - [`stopWebSiteNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L949) — `POST` (action)
    - [`stopWebSiteNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2406) — `POST` (action)
    - [`swapSlotSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2704) — `POST` (action)
    - [`swapSlotWithProduction`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1246) — `POST` (action)
    - [`syncFunctions`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L609) — `POST` (action)
    - [`syncFunctionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2157) — `POST` (action)
    - [`syncFunctionTriggers`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1399) — `POST` (action)
    - [`syncFunctionTriggersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2857) — `POST` (action)
    - [`syncRepository`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1384) — `POST` (action)
    - [`syncRepositorySlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2842) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L136) — `PATCH` (update)
    - [`updateApplicationSettings`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L248) — `PUT` (action)
    - [`updateApplicationSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1816) — `PUT` (action)
    - [`updateAuthSettings`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L277) — `PUT` (action)
    - [`updateAuthSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1845) — `PUT` (action)
    - [`updateAzureStorageAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L306) — `PUT` (action)
    - [`updateAzureStorageAccountsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1874) — `PUT` (action)
    - [`updateBackupConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L335) — `PUT` (action)
    - [`updateBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1903) — `PUT` (action)
    - [`updateConnectionStrings`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L380) — `PUT` (action)
    - [`updateConnectionStringsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1948) — `PUT` (action)
    - [`updateMachineKey`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L747) — `POST` (action)
    - [`updateMetadata`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L409) — `PUT` (action)
    - [`updateMetadataSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1977) — `PUT` (action)
    - [`updateSitePushSettings`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L453) — `PUT` (action)
    - [`updateSitePushSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2029) — `PUT` (action)
    - [`validate`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1575) — `POST` (action)

### ARAA-A5C2D398A5DF8D99

**Operation:** [`Microsoft.Web.StaticSiteARMResources.listStaticSiteUsers`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L163)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp:163:3`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L163)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/staticSites/{name}/authproviders/{authprovider}/listUsers`  
**Diagnostic (warning, ancestor-resource-action):** The action should be attached to the appropriate resource. The operation path contains the resource segment 'authproviders/{authprovider}' beyond the instance path of resource 'StaticSiteARMResource'. Correct the path, or attach the action operation to the appropriate resource, creating intermediate resources if necessary.  
**Correlation:** `matched`  
**Recommendation (reattach-resource-action):** The action should be attached to the appropriate resource, using the last child type/{name} segment `authproviders/{authprovider}` in the operation path. If the route is correct, attach the action to that child resource and register intermediate resources if necessary; if the extra segments are accidental, correct the route instead. Preserve the intended wire contract. The suggested remediation has not been validated.

**Bicep parity:** Matches the Bicep [“Action attached to an ancestor resource (extra resource segments in the route)”](https://github.com/markcowl/azure-rest-api-specs/blob/ca201401d16ab59a0049b49d113d2b6930abe6e6/Report_20261208_arm-bicep-parity/poro-gaps.md#registered-ancestor) candidate.

- Candidate: BPC-1D3E1743AC441A5B; Bicep issue [`Microsoft.Web/staticSites/authproviders`](https://github.com/markcowl/azure-rest-api-specs/blob/ca201401d16ab59a0049b49d113d2b6930abe6e6/Report_20261208_arm-bicep-parity/specs/web__resource-manager__Microsoft.Web__AppService.md) — Bicep function `listUsers` on `Microsoft.Web/staticSites/authproviders`: the POST exists in TypeSpec but is an action on `Microsoft.Web/staticSites`.
- Bicep analysis: POST `Microsoft.Web/staticSites/{name}/authproviders/{authprovider}/listUsers` is an action on `StaticSiteARMResource` (`Microsoft.Web/staticSites/{name}`), but the action path has extra segments `/authproviders/{authprovider}` that are not modeled as a resource.
- Owner agreement (`agrees`): The rule reports this operation, and its terminal segment `authproviders/{authprovider}` names the same owner type as the Bicep issue (`Microsoft.Web/staticSites/authproviders`).
- [Source at Bicep specs commit `7008c2cc8b`](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L142)

**Evidence:**

- The semantic operation resolves to `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/staticSites/{name}/authproviders/{authprovider}/listUsers`.
- The diagnostic names the referenced model `StaticSiteARMResource`.
- 1 resolved resource record(s) contain the exact semantic operation.
- Current registered owner(s): `Microsoft.Web/staticSites` at `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/staticSites/{name}`.

**Correlated resource records and operations:**

- [`Microsoft.Web/staticSites`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/staticSites/{name}`
  - Operations:
    - [`createOrUpdateStaticSite`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L77) — `PUT` (createOrUpdate)
    - [`createOrUpdateStaticSiteAppSettings`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L228) — `PUT` (action)
    - [`createOrUpdateStaticSiteFunctionAppSettings`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L245) — `PUT` (action)
    - [`createUserRolesInvitationLink`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L262) — `POST` (action)
    - [`createZipDeploymentForStaticSite`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L410) — `POST` (action)
    - [`deleteStaticSite`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L118) — `DELETE` (delete)
    - [`deleteStaticSiteUser`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L177) — `DELETE` (action)
    - [`detachStaticSite`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L275) — `POST` (action)
    - [`getDatabaseConnectionsWithDetails`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L396) — `POST` (action)
    - [`getPrivateLinkResources`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L365) — `GET` (action)
    - [`getStaticSite`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L66) — `GET` (read)
    - [`getStaticSitesByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L131) — `GET` (list)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L143) — `GET` (list)
    - [`listStaticSiteAppSettings`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L309) — `POST` (action)
    - [`listStaticSiteConfiguredRoles`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L323) — `POST` (action)
    - [`listStaticSiteFunctionAppSettings`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L337) — `POST` (action)
    - [`listStaticSiteFunctions`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L293) — `GET` (action)
    - [`listStaticSiteSecrets`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L351) — `POST` (action)
    - [`listStaticSiteUsers`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L154) — `POST` (action)
    - [`resetStaticSiteApiKey`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L379) — `POST` (action)
    - [`updateStaticSite`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L96) — `PATCH` (update)
    - [`updateStaticSiteUser`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L203) — `PATCH` (action)
