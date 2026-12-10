# PORO violations: eventgrid › Microsoft.EventGrid/EventGrid

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [eventgrid › Microsoft.EventGrid/EventGrid](../specs/eventgrid__resource-manager__Microsoft.EventGrid__EventGrid.md)

## No change to Bicep types (2)

- [PORO-BD6ACB57CF0A630B](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/eventgrid/resource-manager/Microsoft.EventGrid/EventGrid/EventSubscription.tsp#L624) `unregistered-resource` POST `/{scope}/providers/Microsoft.EventGrid/eventSubscriptions/{eventSubscriptionName}/getDeliveryAttributes` — `getDeliveryAttributes`
  - POST `getDeliveryAttributes` is not a list* action; Bicep only exposes list* actions as functions.
- [PORO-28E034C3BD87F5FD](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/eventgrid/resource-manager/Microsoft.EventGrid/EventGrid/EventSubscription.tsp#L635) `unregistered-resource` POST `/{scope}/providers/Microsoft.EventGrid/eventSubscriptions/{eventSubscriptionName}/getFullUrl` — `getFullUrl`
  - POST `getFullUrl` is not a list* action; Bicep only exposes list* actions as functions.

## Type/function not in Bicep (3)

- [PORO-7A359298C7102583](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/eventgrid/resource-manager/Microsoft.EventGrid/EventGrid/routes.tsp#L236) `unregistered-resource` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{providerNamespace}/{resourceTypeName}/{resourceName}/providers/Microsoft.EventGrid/eventTypes` — `listEventTypes`
  - Bicep has no resource type `Microsoft.EventGrid/eventTypes` in `eventgrid`.
- [PORO-E8E127CB560B89FC](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/eventgrid/resource-manager/Microsoft.EventGrid/EventGrid/PrivateLinkResource.tsp#L93) `unregistered-resource` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/{parentType}/{parentName}/privateLinkResources` — `listByResource`
  - Bicep has no resource type `Microsoft.EventGrid/{parentType}/privateLinkResources` in `eventgrid`.
- [PORO-9BC7F436C1E8A3CB](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/eventgrid/resource-manager/Microsoft.EventGrid/EventGrid/PrivateLinkResource.tsp#L73) `unregistered-resource` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/{parentType}/{parentName}/privateLinkResources/{privateLinkResourceName}` — `get`
  - Bicep has no resource type `Microsoft.EventGrid/{parentType}/privateLinkResources` in `eventgrid`.
