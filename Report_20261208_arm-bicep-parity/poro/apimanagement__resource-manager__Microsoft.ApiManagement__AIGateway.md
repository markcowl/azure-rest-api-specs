# PORO violations: apimanagement › Microsoft.ApiManagement/AIGateway

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [apimanagement › Microsoft.ApiManagement/AIGateway](../specs/apimanagement__resource-manager__Microsoft.ApiManagement__AIGateway.md)

## Fixes a Bicep issue (2)

- [PORO-061B5F12C142C92C](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/apimanagement/resource-manager/Microsoft.ApiManagement/AIGateway/AIGatewayOperations.tsp#L122) `no-operation-decorator` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/aigateways/{aiGatewayName}/privateLinkResources` — `listByAiGateway`
  - Resolving it fixes `Microsoft.ApiManagement/aigateways/privateLinkResources`.
  - Bicep issue: [specification/apimanagement/resource-manager/Microsoft.ApiManagement/AIGateway|register-resource|resource.not-recognized|Microsoft.ApiManagement/aigateways/privateLinkResources|TypeSpec declares GET `get` for `Microsoft.ApiManagement/aigateways/privateLinkResources`, but as provider operations; resolveArmResources returns no resource of this type.](../specs/apimanagement__resource-manager__Microsoft.ApiManagement__AIGateway.md#register-resource-1)
- [PORO-A6BEA7D3BF9BDD11](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/apimanagement/resource-manager/Microsoft.ApiManagement/AIGateway/AIGatewayOperations.tsp#L121) `needs-review` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/aigateways/{aiGatewayName}/privateLinkResources/{privateLinkResourceName}` — `get`
  - Resolving it fixes `Microsoft.ApiManagement/aigateways/privateLinkResources`.
  - Bicep issue: [specification/apimanagement/resource-manager/Microsoft.ApiManagement/AIGateway|register-resource|resource.not-recognized|Microsoft.ApiManagement/aigateways/privateLinkResources|TypeSpec declares GET `get` for `Microsoft.ApiManagement/aigateways/privateLinkResources`, but as provider operations; resolveArmResources returns no resource of this type.](../specs/apimanagement__resource-manager__Microsoft.ApiManagement__AIGateway.md#register-resource-1)

## Type/function not in Bicep (1)

- [PORO-4B2FAED64AAE14DB](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/apimanagement/resource-manager/Microsoft.ApiManagement/AIGateway/AIGatewayOperations.tsp#L304) `no-operation-decorator` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/aigateways/{aiGatewayName}/workspaces/{workspaceName}/models` — `listByWorkspace`
  - Bicep has no resource type `Microsoft.ApiManagement/aigateways/workspaces/models` in `apimanagement_0`.
