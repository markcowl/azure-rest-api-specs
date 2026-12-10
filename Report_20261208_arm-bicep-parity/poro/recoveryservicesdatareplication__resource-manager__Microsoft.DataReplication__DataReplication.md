# PORO violations: recoveryservicesdatareplication › Microsoft.DataReplication/DataReplication

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [recoveryservicesdatareplication › Microsoft.DataReplication/DataReplication](../specs/recoveryservicesdatareplication__resource-manager__Microsoft.DataReplication__DataReplication.md)

## Related to a Bicep issue (effect unknown) (1)

- [PORO-96C7F5664C470914](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/recoveryservicesdatareplication/resource-manager/Microsoft.DataReplication/DataReplication/routes.tsp#L47) `unregistered-resource` POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataReplication/deployments/{deploymentId}/preflight` — `post`
  - Linked to a Bicep issue on the same resource type; effect of resolving it is unknown.
  - Bicep issue: [specification/recoveryservicesdatareplication/resource-manager/Microsoft.DataReplication/DataReplication|list-function|function.missing|Microsoft.DataReplication/deployments|Bicep function `preflight` on `Microsoft.DataReplication/deployments`: the POST exists in TypeSpec but is dropped by resolveArmResources.](../specs/recoveryservicesdatareplication__resource-manager__Microsoft.DataReplication__DataReplication.md#list-function-1)

## No change to Bicep types (1)

- [PORO-1B1BAF88CF7BED7A](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/recoveryservicesdatareplication/resource-manager/Microsoft.DataReplication/DataReplication/routes.tsp#L25) `provider-operation` POST `/subscriptions/{subscriptionId}/providers/Microsoft.DataReplication/locations/{location}/checkNameAvailability` — `post`
  - POST `checkNameAvailability` is not a list* action; Bicep only exposes list* actions as functions.

## Type/function not in Bicep (2)

- [PORO-1B8BDCBA9B18D7CA](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/recoveryservicesdatareplication/resource-manager/Microsoft.DataReplication/DataReplication/routes.tsp#L92) `unregistered-resource` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataReplication/locations/{location}/operationResults/{operationId}` — `get`
  - Bicep has no resource type `Microsoft.DataReplication/locations/operationResults` in `recoveryservicesdatareplication`.
- [PORO-FE9BA84677C754E4](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/recoveryservicesdatareplication/resource-manager/Microsoft.DataReplication/DataReplication/routes.tsp#L75) `unregistered-resource` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataReplication/operationResults/{operationId}/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/{operationId}` — `get`
  - Bicep has no resource type `Microsoft.DataReplication/operationResults/subscriptions/resourceGroups/{operationId}` in `recoveryservicesdatareplication`.
