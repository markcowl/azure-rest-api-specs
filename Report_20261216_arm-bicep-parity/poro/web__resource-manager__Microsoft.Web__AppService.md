# PORO violations: web › Microsoft.Web/AppService

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [web › Microsoft.Web/AppService](../specs/web__resource-manager__Microsoft.Web__AppService.md)

## No change to Bicep types (7)

- [PORO-6354BCDE0B54D9F3](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L326) `needs-review` POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/moveResources` — `move`
  - POST `moveResources` is not a list* action; Bicep only exposes list* actions as functions.
- [AUDIT-5A4CDD4682701368](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L450) `wrong-resource` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}/recommendations` — `listRecommendedRulesForHostingEnvironment`
  - GET on a collection path; Bicep types do not use collection operations.
- [AUDIT-5A4CDD4682701368](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L450) `wrong-operation-decorator` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}/recommendations` — `listRecommendedRulesForHostingEnvironment`
  - GET on a collection path; Bicep types do not use collection operations.
- [AUDIT-95767C89FF58AB03](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1506) `wrong-resource` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/recommendations` — `listRecommendedRulesForWebApp`
  - GET on a collection path; Bicep types do not use collection operations.
- [AUDIT-95767C89FF58AB03](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1506) `wrong-operation-decorator` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/recommendations` — `listRecommendedRulesForWebApp`
  - GET on a collection path; Bicep types do not use collection operations.
- [PORO-DBD87E847B4736EE](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L51) `needs-review` POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/validate` — `validate`
  - POST `validate` is not a list* action; Bicep only exposes list* actions as functions.
- [PORO-06DBFFAF93891967](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L29) `needs-review` POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/validateMoveResources` — `validateMove`
  - POST `validateMoveResources` is not a list* action; Bicep only exposes list* actions as functions.

## Type/function not in Bicep (4)

- [PORO-C5D8373B55FA3BC5](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L351) `provider-operation` GET `/subscriptions/{subscriptionId}/providers/Microsoft.Web/locations/{location}/operations/{operationId}` — `getSubscriptionOperationWithAsyncResponse`
  - Bicep has no resource type `Microsoft.Web/locations/operations` in `web`.
- [PORO-74B349C6A4653150](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/StaticSitesAsyncOperations.tsp#L48) `unregistered-resource` GET `/subscriptions/{subscriptionId}/providers/Microsoft.Web/locations/{location}/staticSitesOperationResults/{operationId}` — `getOperationResult`
  - Bicep has no resource type `Microsoft.Web/locations/staticSitesOperationResults` in `web`.
- [PORO-D5E13F967372959B](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/StaticSitesAsyncOperations.tsp#L27) `needs-review` GET `/subscriptions/{subscriptionId}/providers/Microsoft.Web/locations/{location}/staticSitesOperationStatuses/{operationId}` — `getOperationStatus`
  - Bicep has no resource type `Microsoft.Web/locations/staticSitesOperationStatuses` in `web`.
- [PORO-7646FB6260FE1A2B](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L593) `needs-review` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/resourceHealthMetadata` — `listByResourceGroup`
  - Bicep has no resource type `Microsoft.Web/resourceHealthMetadata` in `web`.
