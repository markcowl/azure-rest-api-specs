# Categorized ARM operation findings

- Spec: `specification/web/resource-manager/Microsoft.Web/AppService`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Unregistered resource (1)

### PORO-747BEEDBBA6BCF29 — Unregistered resource

**Operation:** [`Microsoft.Web.StaticSitesAsyncOperations.getOperationResult`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSitesAsyncOperations.tsp#L46)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Web/locations/{location}/staticSitesOperationResults/{operationId}`  
**Origin:** [Rule diagnostic](README.md#poro-747beedbba6bcf29)  
**Diagnostic:** This read operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** If `Azure.ResourceManager.CommonTypes.Resource` is the resource for this route, register it with the appropriate ARM resource registration decorator or resource template, and associate this operation with it using the appropriate resource operation decorator or template.

**Evidence:**

- The successful response uses ARM resource model `Azure.ResourceManager.CommonTypes.Resource`, which is not registered.
- Successful response 200 body: `Azure.ResourceManager.CommonTypes.Resource` (resource).
- Successful response 202 has no body.

## Wrong resource (2)

### AUDIT-0FEA74F931487B69 — Wrong resource

**Operation:** [`Microsoft.Web.AppServiceEnvironmentRecommendations.listRecommendedRulesForHostingEnvironment`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L424)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}/recommendations`  
**Origin:** Supplementary potential finding; not emitted by the rule  
**Recommended fix:** Review whether the operation should be associated with child resource `HostingEnvironmentRecommendation` instead of parent `AppServiceEnvironmentResource`; if so, use the child resource in the appropriate ARM operation decorator or template.

**Evidence:**

- Currently associated resource: `AppServiceEnvironmentResource` (`Microsoft.Web/hostingEnvironments`).
- Matching registered resource: `HostingEnvironmentRecommendation` (`Microsoft.Web/hostingEnvironments/recommendations`); https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/web/resource-manager/Microsoft.Web/AppService/RecommendationRule.tsp#L13
- Current operation category: `action`; route suggests `list`.
- Successful response 200 body: `Microsoft.Web.RecommendationCollection` (resource-list).

### AUDIT-B6FCB20EBF0453E8 — Wrong resource

**Operation:** [`Microsoft.Web.SiteRecommendations.listRecommendedRulesForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1405)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/recommendations`  
**Origin:** Supplementary potential finding; not emitted by the rule  
**Recommended fix:** Review whether the operation should be associated with child resource `SiteRecommendation` instead of parent `WebSite`; if so, use the child resource in the appropriate ARM operation decorator or template.

**Evidence:**

- Currently associated resource: `WebSite` (`Microsoft.Web/sites`).
- Matching registered resource: `SiteRecommendation` (`Microsoft.Web/sites/recommendations`); https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/web/resource-manager/Microsoft.Web/AppService/RecommendationRule.tsp#L13
- Current operation category: `action`; route suggests `list`.
- Successful response 200 body: `Microsoft.Web.RecommendationCollection` (resource-list).

## Wrong operation decorator (2)

### AUDIT-0FEA74F931487B69 — Wrong operation decorator

**Operation:** [`Microsoft.Web.AppServiceEnvironmentRecommendations.listRecommendedRulesForHostingEnvironment`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L424)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}/recommendations`  
**Origin:** Supplementary potential finding; not emitted by the rule  
**Recommended fix:** Review the intended semantics and use `@armResourceList` or the corresponding template for `HostingEnvironmentRecommendation` rather than the current `action` classification.

**Evidence:**

- Currently associated resource: `AppServiceEnvironmentResource` (`Microsoft.Web/hostingEnvironments`).
- Matching registered resource: `HostingEnvironmentRecommendation` (`Microsoft.Web/hostingEnvironments/recommendations`); https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/web/resource-manager/Microsoft.Web/AppService/RecommendationRule.tsp#L13
- Current operation category: `action`; route suggests `list`.
- Successful response 200 body: `Microsoft.Web.RecommendationCollection` (resource-list).

### AUDIT-B6FCB20EBF0453E8 — Wrong operation decorator

**Operation:** [`Microsoft.Web.SiteRecommendations.listRecommendedRulesForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1405)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/recommendations`  
**Origin:** Supplementary potential finding; not emitted by the rule  
**Recommended fix:** Review the intended semantics and use `@armResourceList` or the corresponding template for `SiteRecommendation` rather than the current `action` classification.

**Evidence:**

- Currently associated resource: `WebSite` (`Microsoft.Web/sites`).
- Matching registered resource: `SiteRecommendation` (`Microsoft.Web/sites/recommendations`); https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/web/resource-manager/Microsoft.Web/AppService/RecommendationRule.tsp#L13
- Current operation category: `action`; route suggests `list`.
- Successful response 200 body: `Microsoft.Web.RecommendationCollection` (resource-list).

## Provider operation (1)

### PORO-AAC8DB19153C79C9 — Provider operation

**Operation:** [`Microsoft.Web.GlobalOperationGroup.getSubscriptionOperationWithAsyncResponse`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L336)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Web/locations/{location}/operations/{operationId}`  
**Origin:** [Rule diagnostic](README.md#poro-aac8db19153c79c9)  
**Diagnostic:** This read operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** If this operation is genuinely provider-scoped, add `@providerOperation` or use a provider operation template.

**Evidence:**

- Subscription, location-qualified provider route; no registered resource instance matched.
- Successful response 204 has no body.

## Needs review (5)

### PORO-F663B45E3BAC6761 — Needs review

**Operation:** [`Microsoft.Web.validateMove`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L28)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/validateMoveResources`  
**Origin:** [Rule diagnostic](README.md#poro-f663b45e3bac6761)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.

### PORO-F8F76121407B03F4 — Needs review

**Operation:** [`Microsoft.Web.validate`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L49)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/validate`  
**Origin:** [Rule diagnostic](README.md#poro-f8f76121407b03f4)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.

### PORO-CBD5A82A8873480E — Needs review

**Operation:** [`Microsoft.Web.move`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L312)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/moveResources`  
**Origin:** [Rule diagnostic](README.md#poro-cbd5a82a8873480e)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.

### PORO-258B0DEAB04D1727 — Needs review

**Operation:** [`Microsoft.Web.ResourceHealthMetadataNonResourceOperationGroup.listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L566)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/resourceHealthMetadata`  
**Origin:** [Rule diagnostic](README.md#poro-258b0deab04d1727)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Microsoft.Web.ResourceHealthMetadataCollection` (resource-list).

### PORO-0B1991F9C1070DC5 — Needs review

**Operation:** [`Microsoft.Web.StaticSitesAsyncOperations.getOperationStatus`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSitesAsyncOperations.tsp#L26)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Web/locations/{location}/staticSitesOperationStatuses/{operationId}`  
**Origin:** [Rule diagnostic](README.md#poro-0b1991f9c1070dc5)  
**Diagnostic:** This read operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Microsoft.Web.StaticSitesOperationStatus` (resource).
