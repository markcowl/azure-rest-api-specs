# PORO violations: app › Microsoft.App/ContainerApps

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [app › Microsoft.App/ContainerApps](../specs/app__resource-manager__Microsoft.App__ContainerApps.md)

## Fixes a Bicep issue (3)

- [PORO-5D96E223DE3F1036](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/app/resource-manager/Microsoft.App/ContainerApps/PrivateEndpointConnection.tsp#L202) `unregistered-resource` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/containerApps/{containerAppName}/privateLinkResources` — `list`
  - Resolving it fixes `Microsoft.App/containerApps/privateLinkResources`.
  - Bicep issue: [specification/app/resource-manager/Microsoft.App/ContainerApps|register-resource|resource.not-recognized|Microsoft.App/containerApps/privateLinkResources|TypeSpec declares GET `get` for `Microsoft.App/containerApps/privateLinkResources`, but as not attached to any resource; resolveArmResources returns no resource of this type.](../specs/app__resource-manager__Microsoft.App__ContainerApps.md#register-resource-1)
- [PORO-3002819522234398](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/app/resource-manager/Microsoft.App/ContainerApps/PrivateEndpointConnection.tsp#L211) `unregistered-resource` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/containerApps/{containerAppName}/privateLinkResources/{privateLinkResourceName}` — `get`
  - Resolving it fixes `Microsoft.App/containerApps/privateLinkResources`.
  - Bicep issue: [specification/app/resource-manager/Microsoft.App/ContainerApps|register-resource|resource.not-recognized|Microsoft.App/containerApps/privateLinkResources|TypeSpec declares GET `get` for `Microsoft.App/containerApps/privateLinkResources`, but as not attached to any resource; resolveArmResources returns no resource of this type.](../specs/app__resource-manager__Microsoft.App__ContainerApps.md#register-resource-1)
- [PORO-79AE6A9ACD8544A3](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/app/resource-manager/Microsoft.App/ContainerApps/PrivateEndpointConnection.tsp#L223) `unregistered-resource` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/managedEnvironments/{environmentName}/privateLinkResources/{privateLinkResourceName}` — `get`
  - Resolving it fixes `Microsoft.App/managedEnvironments/privateLinkResources`.
  - Bicep issue: [specification/app/resource-manager/Microsoft.App/ContainerApps|register-resource|resource.not-recognized|Microsoft.App/managedEnvironments/privateLinkResources|TypeSpec declares GET `get` for `Microsoft.App/managedEnvironments/privateLinkResources`, but as not attached to any resource; resolveArmResources returns no resource of this type.](../specs/app__resource-manager__Microsoft.App__ContainerApps.md#register-resource-2)

## No change to Bicep types (2)

- [AUDIT-984503310150B6F1](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/app/resource-manager/Microsoft.App/ContainerApps/ContainerAppsAuthConfig.tsp#L51) `wrong-resource` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/containerApps/{containerAppName}/authConfigs` — `listByContainerApp`
  - GET on a collection path; Bicep types do not use collection operations.
- [AUDIT-984503310150B6F1](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/app/resource-manager/Microsoft.App/ContainerApps/ContainerAppsAuthConfig.tsp#L51) `wrong-operation-decorator` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/containerApps/{containerAppName}/authConfigs` — `listByContainerApp`
  - GET on a collection path; Bicep types do not use collection operations.
