# Categorized ARM operation findings

- Spec: `specification/netapp/resource-manager/Microsoft.NetApp/NetApp`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Wrong resource (1)

### AUDIT-E9AA2020F5E21364 — Wrong resource

**Operation:** [`Microsoft.NetApp.NetAppAccounts.listByNetAppAccount`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/netapp/resource-manager/Microsoft.NetApp/NetApp/NetAppAccount.tsp#L1146)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/netAppAccounts/{accountName}/volumeGroups`  
**Origin:** Supplementary potential finding; not emitted by the rule  
**Recommended fix:** Review whether the operation should be associated with child resource `VolumeGroupDetails` instead of parent `NetAppAccount`; if so, use the child resource in the appropriate ARM operation decorator or template.

**Evidence:**

- Currently associated resource: `NetAppAccount` (`Microsoft.NetApp/netAppAccounts`).
- Matching registered resource: `VolumeGroupDetails` (`Microsoft.NetApp/netAppAccounts/volumeGroups`); https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/netapp/resource-manager/Microsoft.NetApp/NetApp/VolumeGroupDetails.tsp#L16
- Current operation category: `action`; route suggests `list`.
- Successful response 200 body: `Microsoft.NetApp.VolumeGroupList` (resource-list).

## Wrong operation decorator (1)

### AUDIT-E9AA2020F5E21364 — Wrong operation decorator

**Operation:** [`Microsoft.NetApp.NetAppAccounts.listByNetAppAccount`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/netapp/resource-manager/Microsoft.NetApp/NetApp/NetAppAccount.tsp#L1146)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/netAppAccounts/{accountName}/volumeGroups`  
**Origin:** Supplementary potential finding; not emitted by the rule  
**Recommended fix:** Review the intended semantics and use `@armResourceList` or the corresponding template for `VolumeGroupDetails` rather than the current `action` classification.

**Evidence:**

- Currently associated resource: `NetAppAccount` (`Microsoft.NetApp/netAppAccounts`).
- Matching registered resource: `VolumeGroupDetails` (`Microsoft.NetApp/netAppAccounts/volumeGroups`); https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/netapp/resource-manager/Microsoft.NetApp/NetApp/VolumeGroupDetails.tsp#L16
- Current operation category: `action`; route suggests `list`.
- Successful response 200 body: `Microsoft.NetApp.VolumeGroupList` (resource-list).

## Provider operation (1)

### PORO-C018C99FAEA68890 — Provider operation

**Operation:** [`Microsoft.NetApp.NetAppResourceUsagesOperationGroup.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/netapp/resource-manager/Microsoft.NetApp/NetApp/routes.tsp#L108)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.NetApp/locations/{location}/usages/{usageType}`  
**Origin:** [Rule diagnostic](README.md#poro-c018c99faea68890)  
**Diagnostic:** This read operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** If this operation is genuinely provider-scoped, add `@providerOperation` or use a provider operation template.

**Evidence:**

- Subscription, location-qualified provider route; no registered resource instance matched.
- Successful response 200 body: `Microsoft.NetApp.UsageResult` (other).
