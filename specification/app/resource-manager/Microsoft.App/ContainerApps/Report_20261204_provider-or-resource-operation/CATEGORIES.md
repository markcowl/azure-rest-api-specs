# Categorized ARM operation findings

- Spec: `specification/app/resource-manager/Microsoft.App/ContainerApps`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Unregistered resource (3)

### PORO-5D96E223DE3F1036 — Unregistered resource

**Operation:** [`Microsoft.App.ContainerAppPrivateLinkResources.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/app/resource-manager/Microsoft.App/ContainerApps/PrivateEndpointConnection.tsp#L202)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/containerApps/{containerAppName}/privateLinkResources`  
**Origin:** [Rule diagnostic](README.md#poro-5d96e223de3f1036)  
**Diagnostic:** The resource "PrivateLinkResource" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `PrivateLinkResource` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `PrivateLinkResource` is not registered.

### PORO-3002819522234398 — Unregistered resource

**Operation:** [`Microsoft.App.ContainerAppPrivateLinkResources.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/app/resource-manager/Microsoft.App/ContainerApps/PrivateEndpointConnection.tsp#L211)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/containerApps/{containerAppName}/privateLinkResources/{privateLinkResourceName}`  
**Origin:** [Rule diagnostic](README.md#poro-3002819522234398)  
**Diagnostic:** The resource "PrivateLinkResource" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `PrivateLinkResource` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `PrivateLinkResource` is not registered.

### PORO-79AE6A9ACD8544A3 — Unregistered resource

**Operation:** [`Microsoft.App.ManagedEnvironmentPrivateLinkResources.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/app/resource-manager/Microsoft.App/ContainerApps/PrivateEndpointConnection.tsp#L223)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/managedEnvironments/{environmentName}/privateLinkResources/{privateLinkResourceName}`  
**Origin:** [Rule diagnostic](README.md#poro-79ae6a9acd8544a3)  
**Diagnostic:** The resource "PrivateLinkResource" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `PrivateLinkResource` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `PrivateLinkResource` is not registered.

## Wrong resource (1)

### AUDIT-EB22CA14EB408976 — Wrong resource

**Operation:** [`Microsoft.App.ContainerAppsAuthConfigs.listByContainerApp`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/app/resource-manager/Microsoft.App/ContainerApps/ContainerAppsAuthConfig.tsp#L51)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/containerApps/{containerAppName}/authConfigs`  
**Origin:** Supplementary potential finding; not emitted by the rule  
**Recommended fix:** Review whether the operation should be associated with child resource `AuthConfig` instead of parent `ContainerApp`; if so, use the child resource in the appropriate ARM operation decorator or template.

**Evidence:**

- Currently associated resource: `ContainerApp` (`Microsoft.App/containerApps`).
- Matching registered resource: `AuthConfig` (`Microsoft.App/containerApps/authConfigs`); https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/app/resource-manager/Microsoft.App/ContainerApps/ContainerAppsAuthConfig.tsp#L13
- Current operation category: `action`; route suggests `list`.
- Successful response 200 body: `Microsoft.App.AuthConfigCollection` (resource-list).

## Wrong operation decorator (1)

### AUDIT-EB22CA14EB408976 — Wrong operation decorator

**Operation:** [`Microsoft.App.ContainerAppsAuthConfigs.listByContainerApp`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/app/resource-manager/Microsoft.App/ContainerApps/ContainerAppsAuthConfig.tsp#L51)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/containerApps/{containerAppName}/authConfigs`  
**Origin:** Supplementary potential finding; not emitted by the rule  
**Recommended fix:** Review the intended semantics and use `@armResourceList` or the corresponding template for `AuthConfig` rather than the current `action` classification.

**Evidence:**

- Currently associated resource: `ContainerApp` (`Microsoft.App/containerApps`).
- Matching registered resource: `AuthConfig` (`Microsoft.App/containerApps/authConfigs`); https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/app/resource-manager/Microsoft.App/ContainerApps/ContainerAppsAuthConfig.tsp#L13
- Current operation category: `action`; route suggests `list`.
- Successful response 200 body: `Microsoft.App.AuthConfigCollection` (resource-list).
