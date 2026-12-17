# PORO violations: resources › Microsoft.Authorization/policy

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [resources › Microsoft.Authorization/policy](../specs/resources__resource-manager__Microsoft.Authorization__policy.md)

## No change to Bicep types (2)

- [PORO-AFB55B5CD9C2AD31](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/resources/resource-manager/Microsoft.Authorization/policy/routes.tsp#L140) `needs-review` POST `/providers/Microsoft.Management/managementGroups/{managementGroupName}/providers/Microsoft.Authorization/acquirePolicyToken` — `acquireAtManagementGroup`
  - POST `acquirePolicyToken` is not a list* action; Bicep only exposes list* actions as functions.
- [PORO-2AF2B5419BD76C3E](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/resources/resource-manager/Microsoft.Authorization/policy/routes.tsp#L164) `needs-review` POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Authorization/acquirePolicyToken` — `acquireAtResourceGroup`
  - POST `acquirePolicyToken` is not a list* action; Bicep only exposes list* actions as functions.

## Type/function not in Bicep (4)

- [PORO-045D830283173E9F](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/resources/resource-manager/Microsoft.Authorization/policy/client.tsp#L32) `needs-review` GET `/{policyAssignmentId}` — `getById`
  - Bicep has no resource type `?` in `resources_1`.
- [PORO-562E3B4C80D88FE7](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/resources/resource-manager/Microsoft.Authorization/policy/client.tsp#L49) `needs-review` PUT `/{policyAssignmentId}` — `createById`
  - Bicep has no resource type `?` in `resources_1`.
- [PORO-B9E6AFC724340070](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/resources/resource-manager/Microsoft.Authorization/policy/client.tsp#L72) `needs-review` PATCH `/{policyAssignmentId}` — `updateById`
  - Bicep has no resource type `?` in `resources_1`.
- [PORO-6F43DEF2207F44FD](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/resources/resource-manager/Microsoft.Authorization/policy/client.tsp#L95) `needs-review` DELETE `/{policyAssignmentId}` — `deleteById`
  - Bicep has no resource type `?` in `resources_1`.
