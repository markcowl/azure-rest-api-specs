# PORO violations: desktopvirtualization › Microsoft.DesktopVirtualization/DesktopVirtualization

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [desktopvirtualization › Microsoft.DesktopVirtualization/DesktopVirtualization](../specs/desktopvirtualization__resource-manager__Microsoft.DesktopVirtualization__DesktopVirtualization.md)

## No change to Bicep types (2)

- [AUDIT-936EB33135CF60E3](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/ActiveSessionHostConfiguration.tsp#L44) `wrong-resource` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/hostPools/{hostPoolName}/activeSessionHostConfigurations` — `listByHostPool`
  - GET on a collection path; Bicep types do not use collection operations.
- [AUDIT-936EB33135CF60E3](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/ActiveSessionHostConfiguration.tsp#L44) `wrong-operation-decorator` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/hostPools/{hostPoolName}/activeSessionHostConfigurations` — `listByHostPool`
  - GET on a collection path; Bicep types do not use collection operations.

## Type/function not in Bicep (3)

- [PORO-5FB2B9AAF424F28F](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/main.tsp#L62) `provider-operation` GET `/providers/Microsoft.DesktopVirtualization/operations` — `list`
  - Bicep has no resource type `Microsoft.DesktopVirtualization/operations` in `desktopvirtualization`.
- [PORO-5822AE3FDAA036C0](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/SessionHostProvisioningStatus.tsp#L64) `unregistered-resource` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/hostPools/{hostPoolName}/sessionHostManagements/default/sessionHostProvisioningStatuses/default` — `get`
  - Bicep has no resource type `Microsoft.DesktopVirtualization/hostPools/sessionHostManagements/sessionHostProvisioningStatuses` in `desktopvirtualization`.
- [PORO-B35E11B40D5EC92A](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/desktopvirtualization/resource-manager/Microsoft.DesktopVirtualization/DesktopVirtualization/SessionHostUpdateStatus.tsp#L61) `unregistered-resource` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/hostPools/{hostPoolName}/sessionHostManagements/default/sessionHostUpdateStatuses/default` — `get`
  - Bicep has no resource type `Microsoft.DesktopVirtualization/hostPools/sessionHostManagements/sessionHostUpdateStatuses` in `desktopvirtualization`.
