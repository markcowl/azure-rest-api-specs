# PORO violations: web › Microsoft.Web/AppService

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [web › Microsoft.Web/AppService](../specs/web__resource-manager__Microsoft.Web__AppService.md)

## No change to Bicep types (7)

- [PORO-CBD5A82A8873480E](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L312) `needs-review` POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/moveResources` — `move`
  - POST `moveResources` is not a list* action; Bicep only exposes list* actions as functions.
- [AUDIT-B3F61C46C14E3E2C](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L424) `wrong-resource` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}/recommendations` — `listRecommendedRulesForHostingEnvironment`
  - GET on a collection path; Bicep types do not use collection operations.
- [AUDIT-B3F61C46C14E3E2C](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L424) `wrong-operation-decorator` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}/recommendations` — `listRecommendedRulesForHostingEnvironment`
  - GET on a collection path; Bicep types do not use collection operations.
- [AUDIT-36B487670297AC38](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1405) `wrong-resource` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/recommendations` — `listRecommendedRulesForWebApp`
  - GET on a collection path; Bicep types do not use collection operations.
- [AUDIT-36B487670297AC38](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1405) `wrong-operation-decorator` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/recommendations` — `listRecommendedRulesForWebApp`
  - GET on a collection path; Bicep types do not use collection operations.
- [PORO-F8F76121407B03F4](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L49) `needs-review` POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/validate` — `validate`
  - POST `validate` is not a list* action; Bicep only exposes list* actions as functions.
- [PORO-F663B45E3BAC6761](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L28) `needs-review` POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/validateMoveResources` — `validateMove`
  - POST `validateMoveResources` is not a list* action; Bicep only exposes list* actions as functions.

## Type/function not in Bicep (4)

- [PORO-AAC8DB19153C79C9](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L336) `provider-operation` GET `/subscriptions/{subscriptionId}/providers/Microsoft.Web/locations/{location}/operations/{operationId}` — `getSubscriptionOperationWithAsyncResponse`
  - Bicep has no resource type `Microsoft.Web/locations/operations` in `web`.
- [PORO-747BEEDBBA6BCF29](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/StaticSitesAsyncOperations.tsp#L46) `unregistered-resource` GET `/subscriptions/{subscriptionId}/providers/Microsoft.Web/locations/{location}/staticSitesOperationResults/{operationId}` — `getOperationResult`
  - Bicep has no resource type `Microsoft.Web/locations/staticSitesOperationResults` in `web`.
- [PORO-0B1991F9C1070DC5](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/StaticSitesAsyncOperations.tsp#L26) `needs-review` GET `/subscriptions/{subscriptionId}/providers/Microsoft.Web/locations/{location}/staticSitesOperationStatuses/{operationId}` — `getOperationStatus`
  - Bicep has no resource type `Microsoft.Web/locations/staticSitesOperationStatuses` in `web`.
- [PORO-258B0DEAB04D1727](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L566) `needs-review` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/resourceHealthMetadata` — `listByResourceGroup`
  - Bicep has no resource type `Microsoft.Web/resourceHealthMetadata` in `web`.
