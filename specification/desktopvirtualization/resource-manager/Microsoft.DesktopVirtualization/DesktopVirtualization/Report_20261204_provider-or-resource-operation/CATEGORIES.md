# Categorized ARM operation findings

- Spec: `specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Unregistered resource (2)

### PORO-5822AE3FDAA036C0 — Unregistered resource

**Operation:** [`Microsoft.DesktopVirtualization.SessionHostManagementProvisioningStatuses.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/SessionHostProvisioningStatus.tsp#L64)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/hostPools/{hostPoolName}/sessionHostManagements/default/sessionHostProvisioningStatuses/default`  
**Origin:** [Rule diagnostic](README.md#poro-5822ae3fdaa036c0)  
**Diagnostic:** The resource "SessionHostManagementProvisioningStatus" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `SessionHostManagementProvisioningStatus` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `SessionHostManagementProvisioningStatus` is not registered.

### PORO-B35E11B40D5EC92A — Unregistered resource

**Operation:** [`Microsoft.DesktopVirtualization.SessionHostManagementUpdateStatuses.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/SessionHostUpdateStatus.tsp#L61)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/hostPools/{hostPoolName}/sessionHostManagements/default/sessionHostUpdateStatuses/default`  
**Origin:** [Rule diagnostic](README.md#poro-b35e11b40d5ec92a)  
**Diagnostic:** The resource "SessionHostManagementUpdateStatus" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `SessionHostManagementUpdateStatus` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `SessionHostManagementUpdateStatus` is not registered.

## Wrong resource (1)

### AUDIT-44AFEBF40667CE98 — Wrong resource

**Operation:** [`Microsoft.DesktopVirtualization.ActiveSessionHostConfigurations.listByHostPool`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/ActiveSessionHostConfiguration.tsp#L44)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/hostPools/{hostPoolName}/activeSessionHostConfigurations`  
**Origin:** Supplementary potential finding; not emitted by the rule  
**Recommended fix:** Review whether the operation should be associated with child resource `ActiveSessionHostConfiguration` instead of parent `HostPool`; if so, use the child resource in the appropriate ARM operation decorator or template.

**Evidence:**

- Currently associated resource: `HostPool` (`Microsoft.DesktopVirtualization/hostPools`).
- Matching registered resource: `ActiveSessionHostConfiguration` (`Microsoft.DesktopVirtualization/hostPools/activeSessionHostConfigurations`); https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/ActiveSessionHostConfiguration.tsp#L15
- Current operation category: `action`; route suggests `list`.
- Successful response 200 body: `Microsoft.DesktopVirtualization.ActiveSessionHostConfigurationList` (resource-list).

## Wrong operation decorator (1)

### AUDIT-44AFEBF40667CE98 — Wrong operation decorator

**Operation:** [`Microsoft.DesktopVirtualization.ActiveSessionHostConfigurations.listByHostPool`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/ActiveSessionHostConfiguration.tsp#L44)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/hostPools/{hostPoolName}/activeSessionHostConfigurations`  
**Origin:** Supplementary potential finding; not emitted by the rule  
**Recommended fix:** Review the intended semantics and use `@armResourceList` or the corresponding template for `ActiveSessionHostConfiguration` rather than the current `action` classification.

**Evidence:**

- Currently associated resource: `HostPool` (`Microsoft.DesktopVirtualization/hostPools`).
- Matching registered resource: `ActiveSessionHostConfiguration` (`Microsoft.DesktopVirtualization/hostPools/activeSessionHostConfigurations`); https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/ActiveSessionHostConfiguration.tsp#L15
- Current operation category: `action`; route suggests `list`.
- Successful response 200 body: `Microsoft.DesktopVirtualization.ActiveSessionHostConfigurationList` (resource-list).

## Provider operation (1)

### PORO-5FB2B9AAF424F28F — Provider operation

**Operation:** [`Microsoft.DesktopVirtualization.Operations.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/main.tsp#L62)  
**HTTP:** `GET /providers/Microsoft.DesktopVirtualization/operations`  
**Origin:** [Rule diagnostic](README.md#poro-5fb2b9aaf424f28f)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** If this operation is genuinely provider-scoped, add `@providerOperation` or use a provider operation template.

**Evidence:**

- Tenant provider route; no registered resource instance matched.
- Successful response 200 body: `Microsoft.DesktopVirtualization.ResourceProviderOperationListResult` (other).
