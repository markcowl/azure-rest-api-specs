# PORO violations: netapp › Microsoft.NetApp/NetApp

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [netapp › Microsoft.NetApp/NetApp](../specs/netapp__resource-manager__Microsoft.NetApp__NetApp.md)

## No change to Bicep types (2)

- [AUDIT-768C4174A45C0AB0](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/netapp/resource-manager/Microsoft.NetApp/NetApp/NetAppAccount.tsp#L1158) `wrong-resource` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/netAppAccounts/{accountName}/volumeGroups` — `listByNetAppAccount`
  - GET on a collection path; Bicep types do not use collection operations.
- [AUDIT-768C4174A45C0AB0](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/netapp/resource-manager/Microsoft.NetApp/NetApp/NetAppAccount.tsp#L1158) `wrong-operation-decorator` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/netAppAccounts/{accountName}/volumeGroups` — `listByNetAppAccount`
  - GET on a collection path; Bicep types do not use collection operations.

## Type/function not in Bicep (1)

- [PORO-C018C99FAEA68890](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/netapp/resource-manager/Microsoft.NetApp/NetApp/routes.tsp#L108) `provider-operation` GET `/subscriptions/{subscriptionId}/providers/Microsoft.NetApp/locations/{location}/usages/{usageType}` — `get`
  - Bicep has no resource type `Microsoft.NetApp/locations/usages` in `netapp`.
