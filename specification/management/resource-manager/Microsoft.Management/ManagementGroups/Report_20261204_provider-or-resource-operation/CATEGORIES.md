# Categorized ARM operation findings

- Spec: `specification/management/resource-manager/Microsoft.Management/ManagementGroups`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Wrong resource (1)

### AUDIT-86C613A055C7346A — Wrong resource

**Operation:** [`Microsoft.Management.ManagementGroups.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/management/resource-manager/Microsoft.Management/ManagementGroups/ManagementGroup.tsp#L159)  
**HTTP:** `GET /providers/Microsoft.Management/managementGroups/{groupId}/settings`  
**Origin:** Supplementary potential finding; not emitted by the rule  
**Recommended fix:** Review whether the operation should be associated with child resource `TenantHierarchySettings` instead of parent `TenantManagementGroup`; if so, use the child resource in the appropriate ARM operation decorator or template.

**Evidence:**

- Currently associated resource: `TenantManagementGroup` (`Microsoft.Management/managementGroups`).
- Matching registered resource: `TenantHierarchySettings` (`Microsoft.Management/managementGroups/settings`); https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/management/resource-manager/Microsoft.Management/ManagementGroups/HierarchySettings.tsp#L12
- Current operation category: `action`; route suggests `list`.
- Successful response 200 body: `Microsoft.Management.HierarchySettingsList` (resource-list).

## Wrong operation decorator (1)

### AUDIT-86C613A055C7346A — Wrong operation decorator

**Operation:** [`Microsoft.Management.ManagementGroups.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/management/resource-manager/Microsoft.Management/ManagementGroups/ManagementGroup.tsp#L159)  
**HTTP:** `GET /providers/Microsoft.Management/managementGroups/{groupId}/settings`  
**Origin:** Supplementary potential finding; not emitted by the rule  
**Recommended fix:** Review the intended semantics and use `@armResourceList` or the corresponding template for `TenantHierarchySettings` rather than the current `action` classification.

**Evidence:**

- Currently associated resource: `TenantManagementGroup` (`Microsoft.Management/managementGroups`).
- Matching registered resource: `TenantHierarchySettings` (`Microsoft.Management/managementGroups/settings`); https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/management/resource-manager/Microsoft.Management/ManagementGroups/HierarchySettings.tsp#L12
- Current operation category: `action`; route suggests `list`.
- Successful response 200 body: `Microsoft.Management.HierarchySettingsList` (resource-list).
