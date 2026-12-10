# PORO violations: maintenance › Microsoft.Maintenance/Maintenance

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [maintenance › Microsoft.Maintenance/Maintenance](../specs/maintenance__resource-manager__Microsoft.Maintenance__Maintenance.md)

## No change to Bicep types (6)

- [PORO-EEE33DEC8380B5C8](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/routes.tsp#L98) `needs-review` PUT `/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/{providerName}/{resourceParentType}/{resourceParentName}/{resourceType}/{resourceName}/providers/Microsoft.Maintenance/applyUpdates/default` — `createOrUpdateParent`
  - Bicep's `Microsoft.Maintenance/applyUpdates` already matches TypeSpec for the compared versions (this PUT is not needed to derive it, or the versions differ).
- [PORO-7C1D1E8839310087](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/routes.tsp#L143) `needs-review` PUT `/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/{providerName}/{resourceType}/{resourceName}/providers/Microsoft.Maintenance/applyUpdates/default` — `createOrUpdate`
  - Bicep's `Microsoft.Maintenance/applyUpdates` already matches TypeSpec for the compared versions (this PUT is not needed to derive it, or the versions differ).
- [PORO-7B7FFFF239EC960F](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/routes.tsp#L202) `no-operation-decorator` GET `/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/{providerName}/{resourceType}/{resourceName}/providers/Microsoft.Maintenance/configurationAssignments` — `list`
  - GET on a collection path; Bicep types do not use collection operations.
- [PORO-EBC1DE873189E02F](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/routes.tsp#L62) `needs-review` POST `/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Compute/{resourceType}/{resourceName}/providers/Microsoft.Maintenance/scheduledevents` — `acknowledgeList`
  - POST `scheduledevents` is not a list* action; Bicep only exposes list* actions as functions.
- [PORO-5F346884DE1E5C0F](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/routes.tsp#L28) `needs-review` POST `/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Compute/{resourceType}/{resourceName}/providers/Microsoft.Maintenance/scheduledevents/{scheduledEventId}/acknowledge` — `acknowledge`
  - POST `acknowledge` is not a list* action; Bicep only exposes list* actions as functions.
- [PORO-33C191A88ABF7A8B](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/routes.tsp#L183) `needs-review` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Maintenance/applyUpdates` — `list`
  - GET on a collection path; Bicep types do not use collection operations.

## Type/function not in Bicep (2)

- [PORO-EE45C59E2F5EF2A6](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/routes.tsp#L239) `needs-review` GET `/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/{providerName}/{resourceParentType}/{resourceParentName}/{resourceType}/{resourceName}/providers/Microsoft.Maintenance/updates` — `listParent`
  - Bicep has no resource type `Microsoft.Maintenance/updates` in `maintenance`.
- [PORO-9DE54366BA4510A4](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/routes.tsp#L282) `needs-review` GET `/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/{providerName}/{resourceType}/{resourceName}/providers/Microsoft.Maintenance/updates` — `list`
  - Bicep has no resource type `Microsoft.Maintenance/updates` in `maintenance`.
