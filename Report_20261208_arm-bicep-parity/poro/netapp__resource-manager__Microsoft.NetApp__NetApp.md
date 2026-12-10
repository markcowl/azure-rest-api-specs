# PORO violations: netapp › Microsoft.NetApp/NetApp

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [netapp › Microsoft.NetApp/NetApp](../specs/netapp__resource-manager__Microsoft.NetApp__NetApp.md)

## No change to Bicep types (2)

- [AUDIT-E12E42EC82112CF3](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/netapp/resource-manager/Microsoft.NetApp/NetApp/NetAppAccount.tsp#L1146) `wrong-resource` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/netAppAccounts/{accountName}/volumeGroups` — `listByNetAppAccount`
  - GET on a collection path; Bicep types do not use collection operations.
- [AUDIT-E12E42EC82112CF3](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/netapp/resource-manager/Microsoft.NetApp/NetApp/NetAppAccount.tsp#L1146) `wrong-operation-decorator` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/netAppAccounts/{accountName}/volumeGroups` — `listByNetAppAccount`
  - GET on a collection path; Bicep types do not use collection operations.

## Type/function not in Bicep (1)

- [PORO-C018C99FAEA68890](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/netapp/resource-manager/Microsoft.NetApp/NetApp/routes.tsp#L108) `provider-operation` GET `/subscriptions/{subscriptionId}/providers/Microsoft.NetApp/locations/{location}/usages/{usageType}` — `get`
  - Bicep has no resource type `Microsoft.NetApp/locations/usages` in `netapp`.
