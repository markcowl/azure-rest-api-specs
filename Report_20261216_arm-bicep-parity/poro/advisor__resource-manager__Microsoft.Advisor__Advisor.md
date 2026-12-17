# PORO violations: advisor › Microsoft.Advisor/Advisor

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [advisor › Microsoft.Advisor/Advisor](../specs/advisor__resource-manager__Microsoft.Advisor__Advisor.md)

## Fixes a Bicep issue (3)

- [PORO-1BFE402C7F9C8038](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/advisor/resource-manager/Microsoft.Advisor/Advisor/routes.tsp#L41) `unregistered-resource` PUT `/subscriptions/{subscriptionId}/providers/Microsoft.Advisor/configurations/{configurationName}` — `createInSubscription`
  - Resolving it fixes `Microsoft.Advisor/configurations`.
  - Bicep issue: [specification/advisor/resource-manager/Microsoft.Advisor/Advisor|register-resource|resource.not-recognized|Microsoft.Advisor/configurations|TypeSpec declares PUT `createInSubscription`, PUT `createInResourceGroup` for `Microsoft.Advisor/configurations`, but as provider operations; resolveArmResources returns no resource of this type.](../specs/advisor__resource-manager__Microsoft.Advisor__Advisor.md#register-resource-1)
- [PORO-B3FCEFF11ABFF646](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/advisor/resource-manager/Microsoft.Advisor/Advisor/routes.tsp#L68) `unregistered-resource` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Advisor/configurations` — `listByResourceGroup`
  - Resolving it fixes `Microsoft.Advisor/configurations`.
  - Bicep issue: [specification/advisor/resource-manager/Microsoft.Advisor/Advisor|register-resource|resource.not-recognized|Microsoft.Advisor/configurations|TypeSpec declares PUT `createInSubscription`, PUT `createInResourceGroup` for `Microsoft.Advisor/configurations`, but as provider operations; resolveArmResources returns no resource of this type.](../specs/advisor__resource-manager__Microsoft.Advisor__Advisor.md#register-resource-1)
- [PORO-1533762641C68F0E](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/advisor/resource-manager/Microsoft.Advisor/Advisor/routes.tsp#L88) `unregistered-resource` PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Advisor/configurations/{configurationName}` — `createInResourceGroup`
  - Resolving it fixes `Microsoft.Advisor/configurations`.
  - Bicep issue: [specification/advisor/resource-manager/Microsoft.Advisor/Advisor|register-resource|resource.not-recognized|Microsoft.Advisor/configurations|TypeSpec declares PUT `createInSubscription`, PUT `createInResourceGroup` for `Microsoft.Advisor/configurations`, but as provider operations; resolveArmResources returns no resource of this type.](../specs/advisor__resource-manager__Microsoft.Advisor__Advisor.md#register-resource-1)

## Type/function not in Bicep (1)

- [PORO-6FEDC0E7ADDE5605](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/advisor/resource-manager/Microsoft.Advisor/Advisor/routes.tsp#L144) `provider-operation` GET `/subscriptions/{subscriptionId}/providers/Microsoft.Advisor/generateRecommendations/{operationId}` — `getGenerateStatus`
  - Bicep has no resource type `Microsoft.Advisor/generateRecommendations` in `advisor`.
