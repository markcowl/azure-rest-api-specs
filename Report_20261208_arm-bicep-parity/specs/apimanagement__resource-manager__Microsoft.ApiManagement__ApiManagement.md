# apimanagement › Microsoft.ApiManagement/ApiManagement

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement)
- **Bicep folders:** `apimanagement_1`
- **Issues:** 3 · **estimated effort:** 9 h

| Fix type | Issues | Effort |
| --- | --- | --- |
| [Register an unregistered resource](#register-resource) | 3 | 9 h |

<a id="register-resource"></a>
## Register an unregistered resource (3)

<a id="register-resource-1"></a>
#### 1. `Microsoft.ApiManagement/service/gateways/apis`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · effort ≈ 3 h
- **Bicep api-versions:** 2025-09-01-preview
- **Problem:** TypeSpec declares PUT `gatewayApiCreateOrUpdate` for `Microsoft.ApiManagement/service/gateways/apis`, but as extra operations on the parent resource `Microsoft.ApiManagement/service/gateways`; resolveArmResources returns no resource of this type.
- **Fix:** The response model is already registered as `microsoft.apimanagement/service/apis`. Create a separate resource model for `Microsoft.ApiManagement/service/gateways/apis` (e.g. `model … is <existing model>` with `@segment("apis")`) and declare these operations with ARM resource operation templates on its own `@armResourceOperations` interface.
- **Registration details:**
  - Resource model: `Microsoft.ApiManagement.ApiContract` ([Microsoft.ApiManagement/ApiManagement/ApiContract.tsp:20](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/ApiContract.tsp#L20))
  - Base: ProxyResource; resource-group scoped
  - ⚠️ The model is already the registered model of `microsoft.apimanagement/service/apis` — a separate resource model is needed for this type
  - New model: `@segment("apis")`, key `"apiId"`
  - Parent: model already declares `@parentResource(ApiManagementServiceResource)` (`Microsoft.ApiManagement/service/gateways`) ✓
  - Bicep scopes: readable None; writable ResourceGroup
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/gateways/{gatewayId}/apis` — `gatewayApiListByService` ([Microsoft.ApiManagement/ApiManagement/GatewayContract.tsp:267](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/GatewayContract.tsp#L267)), resolved as `Microsoft.ApiManagement/service/gateways`
  - HEAD `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/gateways/{gatewayId}/apis/{apiId}` — `gatewayApiGetEntityTag` ([Microsoft.ApiManagement/ApiManagement/GatewayContract.tsp:299](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/GatewayContract.tsp#L299)), resolved as `Microsoft.ApiManagement/service/gateways`
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/gateways/{gatewayId}/apis/{apiId}` — `gatewayApiCreateOrUpdate` ([Microsoft.ApiManagement/ApiManagement/GatewayContract.tsp:320](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/GatewayContract.tsp#L320)), resolved as `Microsoft.ApiManagement/service/gateways`
  - DELETE `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/gateways/{gatewayId}/apis/{apiId}` — `gatewayApiDelete` ([Microsoft.ApiManagement/ApiManagement/GatewayContract.tsp:337](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/GatewayContract.tsp#L337)), resolved as `Microsoft.ApiManagement/service/gateways`
- **Bicep:** [apimanagement_1/microsoft.apimanagement/2025-09-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/apimanagement_1/microsoft.apimanagement/2025-09-01-preview/types.md)

<a id="register-resource-2"></a>
#### 2. `Microsoft.ApiManagement/service/notifications/recipientEmails`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · effort ≈ 3 h
- **Bicep api-versions:** 2025-09-01-preview
- **Problem:** TypeSpec declares PUT `notificationRecipientEmailCreateOrUpdate` for `Microsoft.ApiManagement/service/notifications/recipientEmails`, but as extra operations on the parent resource `Microsoft.ApiManagement/service/notifications`; resolveArmResources returns no resource of this type.
- **Fix:** Model the child as its own ARM resource (`@parentResource` of the current owner) and move these operations from the parent's interface to the child's `@armResourceOperations` interface (see registration details).
- **Registration details:**
  - Resource model: `Microsoft.ApiManagement.RecipientEmailContract` ([Microsoft.ApiManagement/ApiManagement/models.tsp:8058](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/models.tsp#L8058))
  - Base: ProxyResource; resource-group scoped
  - Type segment: Bicep needs `recipientEmails`; the default from the model name is `recipientEmailContracts` → set `SegmentName = "recipientEmails"`
  - Key: set `KeyName = "email"` to keep the path parameter (default would be `recipientEmailContractName`)
  - Parent: add `@parentResource(NotificationContract)` (`Microsoft.ApiManagement/service/notifications`, already registered)
  - Bicep scopes: readable None; writable ResourceGroup
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/notifications/{notificationName}/recipientEmails` — `notificationRecipientEmailListByNotification` ([Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp:327](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp#L327)), resolved as `Microsoft.ApiManagement/service/notifications`
  - HEAD `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/notifications/{notificationName}/recipientEmails/{email}` — `notificationRecipientEmailCheckEntityExists` ([Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp:338](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp#L338)), resolved as `Microsoft.ApiManagement/service/notifications`
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/notifications/{notificationName}/recipientEmails/{email}` — `notificationRecipientEmailCreateOrUpdate` ([Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp:352](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp#L352)), resolved as `Microsoft.ApiManagement/service/notifications`
  - DELETE `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/notifications/{notificationName}/recipientEmails/{email}` — `notificationRecipientEmailDelete` ([Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp:368](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp#L368)), resolved as `Microsoft.ApiManagement/service/notifications`
- **Bicep:** [apimanagement_1/microsoft.apimanagement/2025-09-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/apimanagement_1/microsoft.apimanagement/2025-09-01-preview/types.md)

<a id="register-resource-3"></a>
#### 3. `Microsoft.ApiManagement/service/notifications/recipientUsers`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · effort ≈ 3 h
- **Bicep api-versions:** 2025-09-01-preview
- **Problem:** TypeSpec declares PUT `notificationRecipientUserCreateOrUpdate` for `Microsoft.ApiManagement/service/notifications/recipientUsers`, but as extra operations on the parent resource `Microsoft.ApiManagement/service/notifications`; resolveArmResources returns no resource of this type.
- **Fix:** Model the child as its own ARM resource (`@parentResource` of the current owner) and move these operations from the parent's interface to the child's `@armResourceOperations` interface (see registration details).
- **Registration details:**
  - Resource model: `Microsoft.ApiManagement.RecipientUserContract` ([Microsoft.ApiManagement/ApiManagement/models.tsp:8016](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/models.tsp#L8016))
  - Base: ProxyResource; resource-group scoped
  - Type segment: Bicep needs `recipientUsers`; the default from the model name is `recipientUserContracts` → set `SegmentName = "recipientUsers"`
  - Key: set `KeyName = "userId"` to keep the path parameter (default would be `recipientUserContractName`)
  - Parent: add `@parentResource(NotificationContract)` (`Microsoft.ApiManagement/service/notifications`, already registered)
  - Bicep scopes: readable None; writable ResourceGroup
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/notifications/{notificationName}/recipientUsers` — `listByNotification` ([Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp:275](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp#L275)), resolved as `Microsoft.ApiManagement/service/notifications`
  - HEAD `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/notifications/{notificationName}/recipientUsers/{userId}` — `checkEntityExists` ([Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp:286](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp#L286)), resolved as `Microsoft.ApiManagement/service/notifications`
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/notifications/{notificationName}/recipientUsers/{userId}` — `notificationRecipientUserCreateOrUpdate` ([Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp:300](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp#L300)), resolved as `Microsoft.ApiManagement/service/notifications`
  - DELETE `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/notifications/{notificationName}/recipientUsers/{userId}` — `delete` ([Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp:316](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp#L316)), resolved as `Microsoft.ApiManagement/service/notifications`
- **Bicep:** [apimanagement_1/microsoft.apimanagement/2025-09-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/apimanagement_1/microsoft.apimanagement/2025-09-01-preview/types.md)
