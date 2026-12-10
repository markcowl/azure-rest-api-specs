# PORO violations: resources › Microsoft.Resources/resources

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [resources › Microsoft.Resources/resources](../specs/resources__resource-manager__Microsoft.Resources__resources.md)

## No change to Bicep types (3)

- [PORO-A7E38C13925ACFF7](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L51) `needs-review` POST `/providers/Microsoft.Management/managementGroups/{groupId}/providers/{resourceProviderNamespace}/register` — `registerAtManagementGroupScope`
  - POST `register` is not a list* action; Bicep only exposes list* actions as functions.
- [PORO-3D627B1821B9A642](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L85) `provider-operation` POST `/subscriptions/{subscriptionId}/providers/{resourceProviderNamespace}/register` — `register`
  - POST `register` is not a list* action; Bicep only exposes list* actions as functions.
- [PORO-33B2C7D7CDA18ED1](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L37) `provider-operation` POST `/subscriptions/{subscriptionId}/providers/{resourceProviderNamespace}/unregister` — `unregister`
  - POST `unregister` is not a list* action; Bicep only exposes list* actions as functions.

## Type/function not in Bicep (13)

- [PORO-ED299D6CB44579BE](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L23) `needs-review` GET `/providers` — `listAtTenantScope`
  - Bicep has no resource type `?` in `resources_11`.
- [PORO-2AC36320BF3F2381](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L152) `needs-review` GET `/providers/{resourceProviderNamespace}` — `getAtTenantScope`
  - Bicep has no resource type `?` in `resources_11`.
- [PORO-1D14F24401EE0E75](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/resources/main.tsp#L60) `provider-operation` GET `/providers/Microsoft.Resources/operations` — `list`
  - Bicep has no resource type `Microsoft.Resources/operations` in `resources_11`.
- [PORO-A285E26C3C511BB3](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L107) `needs-review` GET `/subscriptions/{subscriptionId}/providers` — `list`
  - Bicep has no resource type `?` in `resources_11`.
- [PORO-BD2D56AD14549627](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L128) `needs-review` GET `/subscriptions/{subscriptionId}/providers/{resourceProviderNamespace}` — `get`
  - Bicep has no resource type `?` in `resources_11`.
- [PORO-EB878909E2A940ED](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L71) `provider-operation` GET `/subscriptions/{subscriptionId}/providers/{resourceProviderNamespace}/providerPermissions` — `providerPermissions`
  - Bicep has no resource type `?` in `resources_11`.
- [PORO-B0D6C01ED180E74D](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L177) `provider-operation` GET `/subscriptions/{subscriptionId}/providers/{resourceProviderNamespace}/resourceTypes` — `list`
  - Bicep has no resource type `?` in `resources_11`.
- [PORO-F81A743BC41B81B9](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L200) `needs-review` GET `/subscriptions/{subscriptionId}/resources` — `list`
  - Bicep has no resource type `?` in `resources_11`.
- [PORO-2D6086F0B1FF330A](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L337) `needs-review` GET `/subscriptions/{subscriptionId}/tagNames` — `list`
  - Bicep has no resource type `?` in `resources_11`.
- [PORO-5AA076A5737B5B4B](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L289) `needs-review` PUT `/subscriptions/{subscriptionId}/tagNames/{tagName}` — `createOrUpdate`
  - Bicep has no resource type `?` in `resources_11`.
- [PORO-8A02E4FBB6F7CF80](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L314) `needs-review` DELETE `/subscriptions/{subscriptionId}/tagNames/{tagName}` — `delete`
  - Bicep has no resource type `?` in `resources_11`.
- [PORO-9DFD0AFB6BB1BD5A](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L230) `needs-review` DELETE `/subscriptions/{subscriptionId}/tagNames/{tagName}/tagValues/{tagValue}` — `deleteValue`
  - Bicep has no resource type `?` in `resources_11`.
- [PORO-7A209B15E079ED7E](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/resources/resource-manager/Microsoft.Resources/resources/routes.tsp#L258) `needs-review` PUT `/subscriptions/{subscriptionId}/tagNames/{tagName}/tagValues/{tagValue}` — `createOrUpdateValue`
  - Bicep has no resource type `?` in `resources_11`.
