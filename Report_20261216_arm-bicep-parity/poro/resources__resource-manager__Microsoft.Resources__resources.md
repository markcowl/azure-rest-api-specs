# PORO violations: resources › Microsoft.Resources/resources

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [resources › Microsoft.Resources/resources](../specs/resources__resource-manager__Microsoft.Resources__resources.md)

## No change to Bicep types (3)

- [PORO-CF31F6152D7C35C4](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L54) `needs-review` POST `/providers/Microsoft.Management/managementGroups/{groupId}/providers/{resourceProviderNamespace}/register` — `registerAtManagementGroupScope`
  - POST `register` is not a list* action; Bicep only exposes list* actions as functions.
- [PORO-0D803D0362E39275](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L90) `provider-operation` POST `/subscriptions/{subscriptionId}/providers/{resourceProviderNamespace}/register` — `register`
  - POST `register` is not a list* action; Bicep only exposes list* actions as functions.
- [PORO-D5F79CE12B83B191](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L39) `provider-operation` POST `/subscriptions/{subscriptionId}/providers/{resourceProviderNamespace}/unregister` — `unregister`
  - POST `unregister` is not a list* action; Bicep only exposes list* actions as functions.

## Type/function not in Bicep (13)

- [PORO-5C99D5716CDAD8AB](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L24) `needs-review` GET `/providers` — `listAtTenantScope`
  - Bicep has no resource type `?` in `resources_11`.
- [PORO-2A69105B277B09F7](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L160) `needs-review` GET `/providers/{resourceProviderNamespace}` — `getAtTenantScope`
  - Bicep has no resource type `?` in `resources_11`.
- [PORO-F4FB6789A591192C](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/resources/resource-manager/Microsoft.Resources/resources/main.tsp#L61) `provider-operation` GET `/providers/Microsoft.Resources/operations` — `list`
  - Bicep has no resource type `Microsoft.Resources/operations` in `resources_11`.
- [PORO-CDB13CA42A1BE588](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L113) `needs-review` GET `/subscriptions/{subscriptionId}/providers` — `list`
  - Bicep has no resource type `?` in `resources_11`.
- [PORO-B38F93F145737614](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L135) `needs-review` GET `/subscriptions/{subscriptionId}/providers/{resourceProviderNamespace}` — `get`
  - Bicep has no resource type `?` in `resources_11`.
- [PORO-A59307738E75472C](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L75) `provider-operation` GET `/subscriptions/{subscriptionId}/providers/{resourceProviderNamespace}/providerPermissions` — `providerPermissions`
  - Bicep has no resource type `?` in `resources_11`.
- [PORO-070F8EC3E85A883F](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L186) `provider-operation` GET `/subscriptions/{subscriptionId}/providers/{resourceProviderNamespace}/resourceTypes` — `list`
  - Bicep has no resource type `?` in `resources_11`.
- [PORO-5768C7FD406F2FAF](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L210) `needs-review` GET `/subscriptions/{subscriptionId}/resources` — `list`
  - Bicep has no resource type `?` in `resources_11`.
- [PORO-24C34EC6A97A193C](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L356) `needs-review` GET `/subscriptions/{subscriptionId}/tagNames` — `list`
  - Bicep has no resource type `?` in `resources_11`.
- [PORO-F324096A2F59785B](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L306) `needs-review` PUT `/subscriptions/{subscriptionId}/tagNames/{tagName}` — `createOrUpdate`
  - Bicep has no resource type `?` in `resources_11`.
- [PORO-F3AC6B50F6F4EA5D](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L332) `needs-review` DELETE `/subscriptions/{subscriptionId}/tagNames/{tagName}` — `delete`
  - Bicep has no resource type `?` in `resources_11`.
- [PORO-CB244335FD96CC4F](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L241) `needs-review` DELETE `/subscriptions/{subscriptionId}/tagNames/{tagName}/tagValues/{tagValue}` — `deleteValue`
  - Bicep has no resource type `?` in `resources_11`.
- [PORO-BAAD98D2D1E71892](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L272) `needs-review` PUT `/subscriptions/{subscriptionId}/tagNames/{tagName}/tagValues/{tagValue}` — `createOrUpdateValue`
  - Bicep has no resource type `?` in `resources_11`.
