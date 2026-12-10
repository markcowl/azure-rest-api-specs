# PORO violations: advisor › Microsoft.Advisor/Advisor

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [advisor › Microsoft.Advisor/Advisor](../specs/advisor__resource-manager__Microsoft.Advisor__Advisor.md)

## Fixes a Bicep issue (3)

- [PORO-F8C092E2C4C645E6](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/advisor/resource-manager/Microsoft.Advisor/Advisor/routes.tsp#L39) `unregistered-resource` PUT `/subscriptions/{subscriptionId}/providers/Microsoft.Advisor/configurations/{configurationName}` — `createInSubscription`
  - Resolving it fixes `Microsoft.Advisor/configurations`.
  - Bicep issue: [specification/advisor/resource-manager/Microsoft.Advisor/Advisor|register-resource|resource.not-recognized|Microsoft.Advisor/configurations|TypeSpec declares PUT `createInSubscription`, PUT `createInResourceGroup` for `Microsoft.Advisor/configurations`, but as provider operations; resolveArmResources returns no resource of this type.](../specs/advisor__resource-manager__Microsoft.Advisor__Advisor.md#register-resource-1)
- [PORO-CF5002511E6514C9](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/advisor/resource-manager/Microsoft.Advisor/Advisor/routes.tsp#L64) `unregistered-resource` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Advisor/configurations` — `listByResourceGroup`
  - Resolving it fixes `Microsoft.Advisor/configurations`.
  - Bicep issue: [specification/advisor/resource-manager/Microsoft.Advisor/Advisor|register-resource|resource.not-recognized|Microsoft.Advisor/configurations|TypeSpec declares PUT `createInSubscription`, PUT `createInResourceGroup` for `Microsoft.Advisor/configurations`, but as provider operations; resolveArmResources returns no resource of this type.](../specs/advisor__resource-manager__Microsoft.Advisor__Advisor.md#register-resource-1)
- [PORO-6541D71D331958F2](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/advisor/resource-manager/Microsoft.Advisor/Advisor/routes.tsp#L82) `unregistered-resource` PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Advisor/configurations/{configurationName}` — `createInResourceGroup`
  - Resolving it fixes `Microsoft.Advisor/configurations`.
  - Bicep issue: [specification/advisor/resource-manager/Microsoft.Advisor/Advisor|register-resource|resource.not-recognized|Microsoft.Advisor/configurations|TypeSpec declares PUT `createInSubscription`, PUT `createInResourceGroup` for `Microsoft.Advisor/configurations`, but as provider operations; resolveArmResources returns no resource of this type.](../specs/advisor__resource-manager__Microsoft.Advisor__Advisor.md#register-resource-1)

## Type/function not in Bicep (1)

- [PORO-92030DA610C346EE](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/advisor/resource-manager/Microsoft.Advisor/Advisor/routes.tsp#L135) `provider-operation` GET `/subscriptions/{subscriptionId}/providers/Microsoft.Advisor/generateRecommendations/{operationId}` — `getGenerateStatus`
  - Bicep has no resource type `Microsoft.Advisor/generateRecommendations` in `advisor`.
