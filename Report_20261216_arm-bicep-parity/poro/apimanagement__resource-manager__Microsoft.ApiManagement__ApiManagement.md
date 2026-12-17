# PORO violations: apimanagement › Microsoft.ApiManagement/ApiManagement

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [apimanagement › Microsoft.ApiManagement/ApiManagement](../specs/apimanagement__resource-manager__Microsoft.ApiManagement__ApiManagement.md)

## No change to Bicep types (6)

- [PORO-06F075AE4B6D9A28](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/routes.tsp#L23) `no-operation-decorator` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/apis/{apiId}?export=true` — `get`
  - Bicep's `Microsoft.ApiManagement/service/apis` already matches TypeSpec for the compared versions (this GET is not needed to derive it, or the versions differ).
- [PORO-4B02BF43DCA2C062](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/routes.tsp#L122) `needs-review` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/workspaces/{workspaceId}/apis/{apiId}?export=true` — `get`
  - Bicep's `Microsoft.ApiManagement/service/workspaces/apis` already matches TypeSpec for the compared versions (this GET is not needed to derive it, or the versions differ).
- [PORO-58105E8125416652](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp#L535) `needs-review` HEAD `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/workspaces/{workspaceId}/notifications/{notificationName}/recipientEmails/{email}` — `workspaceNotificationRecipientEmailCheckEntityExists`
  - Bicep's `Microsoft.ApiManagement/service/workspaces/notifications/recipientEmails` already matches TypeSpec for the compared versions (this HEAD is not needed to derive it, or the versions differ).
- [PORO-80F52EBEC09050D1](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp#L567) `needs-review` DELETE `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/workspaces/{workspaceId}/notifications/{notificationName}/recipientEmails/{email}` — `workspaceNotificationRecipientEmailDelete`
  - Bicep's `Microsoft.ApiManagement/service/workspaces/notifications/recipientEmails` already matches TypeSpec for the compared versions (this DELETE is not needed to derive it, or the versions differ).
- [PORO-6F103BBFC0BE0034](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp#L479) `needs-review` HEAD `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/workspaces/{workspaceId}/notifications/{notificationName}/recipientUsers/{userId}` — `checkEntityExists`
  - Bicep's `Microsoft.ApiManagement/service/workspaces/notifications/recipientUsers` already matches TypeSpec for the compared versions (this HEAD is not needed to derive it, or the versions differ).
- [PORO-438B242DA1AE1ED7](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/NotificationContract.tsp#L514) `needs-review` DELETE `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/workspaces/{workspaceId}/notifications/{notificationName}/recipientUsers/{userId}` — `delete`
  - Bicep's `Microsoft.ApiManagement/service/workspaces/notifications/recipientUsers` already matches TypeSpec for the compared versions (this DELETE is not needed to derive it, or the versions differ).

## Type/function not in Bicep (2)

- [PORO-609ABE761D304B7A](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/routes.tsp#L198) `provider-operation` GET `/subscriptions/{subscriptionId}/providers/Microsoft.ApiManagement/locations/{location}/operationResults/{operationId}` — `get`
  - Bicep has no resource type `Microsoft.ApiManagement/locations/operationResults` in `apimanagement_1`.
- [PORO-7818FFF59430C269](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/routes.tsp#L175) `provider-operation` GET `/subscriptions/{subscriptionId}/providers/Microsoft.ApiManagement/locations/{location}/operationStatuses/{operationId}` — `get`
  - Bicep has no resource type `Microsoft.ApiManagement/locations/operationStatuses` in `apimanagement_1`.
