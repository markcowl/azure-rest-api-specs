# PORO violations: management › Microsoft.Management/ManagementGroups

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [management › Microsoft.Management/ManagementGroups](../specs/management__resource-manager__Microsoft.Management__ManagementGroups.md)

## No change to Bicep types (2)

- [AUDIT-65B8D5C01A2DF625](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/management/resource-manager/Microsoft.Management/ManagementGroups/ManagementGroup.tsp#L159) `wrong-resource` GET `/providers/Microsoft.Management/managementGroups/{groupId}/settings` — `list`
  - GET on a collection path; Bicep types do not use collection operations.
- [AUDIT-65B8D5C01A2DF625](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/management/resource-manager/Microsoft.Management/ManagementGroups/ManagementGroup.tsp#L159) `wrong-operation-decorator` GET `/providers/Microsoft.Management/managementGroups/{groupId}/settings` — `list`
  - GET on a collection path; Bicep types do not use collection operations.
