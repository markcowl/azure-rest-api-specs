# apimanagement › Microsoft.ApiManagement/ApiManagement

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement)
- **Bicep folders:** `apimanagement_1`
- **TypeSpec issues:** 4 (4 needing work) · **complexity:** 🟡 moderate · **via PORO:** 0 fixed, 0 related, 3 rule gap · **Bicep-specific:** 1

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Register an unregistered resource](#register-resource) | 3 | 🟢 simple |
| [Action attached to an ancestor resource (path has an unmodeled resource)](#generator-function-owner) | 1 | 🟡 moderate |

<a id="register-resource"></a>
## Register an unregistered resource (3)

<a id="register-resource-1"></a>
#### 1. `Microsoft.ApiManagement/service/gateways/apis`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · size 🟢 simple
- **Verdict:** TypeSpec encoding (API-neutral) — API-neutral resource registration / model association (see the fix). · cause: Resource registration (see the fix type) (PORO `unregistered-resource` (#5842))
- **PORO:** 🕳 PORO pattern, not flagged (rule gap)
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
- **provider-or-resource-operation:** **Not flagged** — Rule gap: provider-or-resource-operation reports nothing for these operations. They are declared with ARM action templates (resource action on `Microsoft.ApiManagement/service/gateways`) using a GET/PUT verb on a resource instance path, which the rule exempts. Registering the resource as described fixes the Bicep issue; extending the rule to flag non-POST action templates would catch this pattern.
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/gateways/{gatewayId}/apis` — `gatewayApiListByService` ([Microsoft.ApiManagement/ApiManagement/GatewayContract.tsp:267](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/GatewayContract.tsp#L267)), resolved as `Microsoft.ApiManagement/service/gateways`
  - HEAD `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/gateways/{gatewayId}/apis/{apiId}` — `gatewayApiGetEntityTag` ([Microsoft.ApiManagement/ApiManagement/GatewayContract.tsp:299](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/GatewayContract.tsp#L299)), resolved as `Microsoft.ApiManagement/service/gateways`
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/gateways/{gatewayId}/apis/{apiId}` — `gatewayApiCreateOrUpdate` ([Microsoft.ApiManagement/ApiManagement/GatewayContract.tsp:320](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/GatewayContract.tsp#L320)), resolved as `Microsoft.ApiManagement/service/gateways`
  - DELETE `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/gateways/{gatewayId}/apis/{apiId}` — `gatewayApiDelete` ([Microsoft.ApiManagement/ApiManagement/GatewayContract.tsp:337](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/GatewayContract.tsp#L337)), resolved as `Microsoft.ApiManagement/service/gateways`
- **Bicep:** [apimanagement_1/microsoft.apimanagement/2025-09-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/apimanagement_1/microsoft.apimanagement/2025-09-01-preview/types.md)

<a id="register-resource-2"></a>
#### 2. `Microsoft.ApiManagement/service/notifications/recipientEmails`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · size 🟢 simple
- **Verdict:** TypeSpec encoding (API-neutral) — API-neutral resource registration / model association (see the fix). · cause: Resource registration (see the fix type) (PORO `unregistered-resource` (#5842))
- **PORO:** 🕳 PORO pattern, not flagged (rule gap)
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
- **provider-or-resource-operation:** **Not flagged** — Rule gap: provider-or-resource-operation reports nothing for these operations. They are declared with ARM action templates (resource action on `Microsoft.ApiManagement/service/notifications`) using a GET/PUT verb on a resource instance path, which the rule exempts. Registering the resource as described fixes the Bicep issue; extending the rule to flag non-POST action templates would catch this pattern.
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/notifications/{notificationName}/recipientEmails` — `notificationRecipientEmailListByNotification` ([Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp:327](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp#L327)), resolved as `Microsoft.ApiManagement/service/notifications`
  - HEAD `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/notifications/{notificationName}/recipientEmails/{email}` — `notificationRecipientEmailCheckEntityExists` ([Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp:338](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp#L338)), resolved as `Microsoft.ApiManagement/service/notifications`
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/notifications/{notificationName}/recipientEmails/{email}` — `notificationRecipientEmailCreateOrUpdate` ([Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp:352](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp#L352)), resolved as `Microsoft.ApiManagement/service/notifications`
  - DELETE `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/notifications/{notificationName}/recipientEmails/{email}` — `notificationRecipientEmailDelete` ([Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp:368](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp#L368)), resolved as `Microsoft.ApiManagement/service/notifications`
- **Bicep:** [apimanagement_1/microsoft.apimanagement/2025-09-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/apimanagement_1/microsoft.apimanagement/2025-09-01-preview/types.md)

<a id="register-resource-3"></a>
#### 3. `Microsoft.ApiManagement/service/notifications/recipientUsers`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · size 🟢 simple
- **Verdict:** TypeSpec encoding (API-neutral) — API-neutral resource registration / model association (see the fix). · cause: Resource registration (see the fix type) (PORO `unregistered-resource` (#5842))
- **PORO:** 🕳 PORO pattern, not flagged (rule gap)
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
- **provider-or-resource-operation:** **Not flagged** — Rule gap: provider-or-resource-operation reports nothing for these operations. They are declared with ARM action templates (resource action on `Microsoft.ApiManagement/service/notifications`) using a GET/PUT verb on a resource instance path, which the rule exempts. Registering the resource as described fixes the Bicep issue; extending the rule to flag non-POST action templates would catch this pattern.
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/notifications/{notificationName}/recipientUsers` — `listByNotification` ([Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp:275](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp#L275)), resolved as `Microsoft.ApiManagement/service/notifications`
  - HEAD `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/notifications/{notificationName}/recipientUsers/{userId}` — `checkEntityExists` ([Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp:286](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp#L286)), resolved as `Microsoft.ApiManagement/service/notifications`
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/notifications/{notificationName}/recipientUsers/{userId}` — `notificationRecipientUserCreateOrUpdate` ([Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp:300](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp#L300)), resolved as `Microsoft.ApiManagement/service/notifications`
  - DELETE `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/notifications/{notificationName}/recipientUsers/{userId}` — `delete` ([Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp:316](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp#L316)), resolved as `Microsoft.ApiManagement/service/notifications`
- **Bicep:** [apimanagement_1/microsoft.apimanagement/2025-09-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/apimanagement_1/microsoft.apimanagement/2025-09-01-preview/types.md)

<a id="generator-function-owner"></a>
## Action attached to an ancestor resource (path has an unmodeled resource) (1)

<a id="generator-function-owner-4"></a>
#### 4. `Microsoft.ApiManagement/service/users/confirmations`

- **Fix type:** [Action attached to an ancestor resource (path has an unmodeled resource)](../fix-guide.md#generator-function-owner) · size 🟡 moderate
- **Verdict:** TypeSpec encoding (API-neutral) — The action is attached to an ancestor resource; Bicep attaches it to the type parsed from the action path, which TypeSpec does not model as a resource. · cause: Action path has resource segments between the decorated resource and the action (proposed: action-path-matches-resource)
  - POST `Microsoft.ApiManagement/service/{serviceName}/users/{userId}/confirmations/password/send` is an action on `UserContract` (`Microsoft.ApiManagement/service/{serviceName}/users/{userId}`), but the action path has extra segments `/confirmations/password` that are not modeled as a resource.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2025-09-01-preview
- **Problem:** Bicep function `send` on `Microsoft.ApiManagement/service/users/confirmations`: the POST exists in TypeSpec but is an action on `Microsoft.ApiManagement/service/users`.
- **Fix:** Generator mapping: attach Bicep functions to the type parsed from the action's path (`Microsoft.ApiManagement/service/users/confirmations`, not a Bicep resource), not to the resource whose interface declares the action (`Microsoft.ApiManagement/service/users`).
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/users/{userId}/confirmations/password/send` — `send` ([Microsoft.ApiManagement/ApiManagement/UserContract.tsp:258](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/UserContract.tsp#L258)), resolved as `Microsoft.ApiManagement/service/users`
- **Bicep:** [apimanagement_1/microsoft.apimanagement/2025-09-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/apimanagement_1/microsoft.apimanagement/2025-09-01-preview/types.md)
