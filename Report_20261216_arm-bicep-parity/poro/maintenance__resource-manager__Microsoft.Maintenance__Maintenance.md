# PORO violations: maintenance › Microsoft.Maintenance/Maintenance

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [maintenance › Microsoft.Maintenance/Maintenance](../specs/maintenance__resource-manager__Microsoft.Maintenance__Maintenance.md)

## No change to Bicep types (6)

- [PORO-3F30FC2240ECE5D7](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/routes.tsp#L104) `needs-review` PUT `/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/{providerName}/{resourceParentType}/{resourceParentName}/{resourceType}/{resourceName}/providers/Microsoft.Maintenance/applyUpdates/default` — `createOrUpdateParent`
  - Bicep's `Microsoft.Maintenance/applyUpdates` already matches TypeSpec for the compared versions (this PUT is not needed to derive it, or the versions differ).
- [PORO-092DB2DAE0610F0F](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/routes.tsp#L151) `needs-review` PUT `/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/{providerName}/{resourceType}/{resourceName}/providers/Microsoft.Maintenance/applyUpdates/default` — `createOrUpdate`
  - Bicep's `Microsoft.Maintenance/applyUpdates` already matches TypeSpec for the compared versions (this PUT is not needed to derive it, or the versions differ).
- [PORO-DCFC19658E6843A1](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/routes.tsp#L213) `no-operation-decorator` GET `/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/{providerName}/{resourceType}/{resourceName}/providers/Microsoft.Maintenance/configurationAssignments` — `list`
  - GET on a collection path; Bicep types do not use collection operations.
- [PORO-EB612526DD9BA772](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/routes.tsp#L66) `needs-review` POST `/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Compute/{resourceType}/{resourceName}/providers/Microsoft.Maintenance/scheduledevents` — `acknowledgeList`
  - POST `scheduledevents` is not a list* action; Bicep only exposes list* actions as functions.
- [PORO-7A482D1AF58A7D94](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/routes.tsp#L30) `needs-review` POST `/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Compute/{resourceType}/{resourceName}/providers/Microsoft.Maintenance/scheduledevents/{scheduledEventId}/acknowledge` — `acknowledge`
  - POST `acknowledge` is not a list* action; Bicep only exposes list* actions as functions.
- [PORO-E542B2973A2696C1](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/routes.tsp#L192) `needs-review` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Maintenance/applyUpdates` — `list`
  - GET on a collection path; Bicep types do not use collection operations.

## Type/function not in Bicep (2)

- [PORO-086FB5C198A6566C](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/routes.tsp#L252) `needs-review` GET `/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/{providerName}/{resourceParentType}/{resourceParentName}/{resourceType}/{resourceName}/providers/Microsoft.Maintenance/updates` — `listParent`
  - Bicep has no resource type `Microsoft.Maintenance/updates` in `maintenance`.
- [PORO-5D865F3CD21E622A](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/maintenance/resource-manager/Microsoft.Maintenance/Maintenance/routes.tsp#L297) `needs-review` GET `/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/{providerName}/{resourceType}/{resourceName}/providers/Microsoft.Maintenance/updates` — `list`
  - Bicep has no resource type `Microsoft.Maintenance/updates` in `maintenance`.
