# PORO violations: management › Microsoft.Management/ManagementGroups

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [management › Microsoft.Management/ManagementGroups](../specs/management__resource-manager__Microsoft.Management__ManagementGroups.md)

## No change to Bicep types (2)

- [AUDIT-DF71E5903AB37E0B](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/management/resource-manager/Microsoft.Management/ManagementGroups/ManagementGroup.tsp#L163) `wrong-resource` GET `/providers/Microsoft.Management/managementGroups/{groupId}/settings` — `list`
  - GET on a collection path; Bicep types do not use collection operations.
- [AUDIT-DF71E5903AB37E0B](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/management/resource-manager/Microsoft.Management/ManagementGroups/ManagementGroup.tsp#L163) `wrong-operation-decorator` GET `/providers/Microsoft.Management/managementGroups/{groupId}/settings` — `list`
  - GET on a collection path; Bicep types do not use collection operations.
